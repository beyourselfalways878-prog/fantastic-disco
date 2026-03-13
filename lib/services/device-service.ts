import { supabase } from '@/lib/supabase';
import { Device } from '@/types';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

// Cache for our loaded databases
let tacDatabase: Map<string, { brand: string, model: string }> | null = null;
let imeidbDatabase: Map<string, { brand: string, model: string }> | null = null;

export class DeviceService {

    /**
     * Initializes the in-memory databases if they haven't been loaded yet.
     * We load both `tacdb.csv` (Osmocom) and `imeidb.csv` (VTSTech) for max coverage.
     */
    private static initDatabases() {
        if (tacDatabase && imeidbDatabase) return;
        
        tacDatabase = new Map();
        imeidbDatabase = new Map();

        try {
            const imeidbPath = path.join(process.cwd(), 'data', 'imeidb.csv');
            if (fs.existsSync(imeidbPath)) {
                const content = fs.readFileSync(imeidbPath, 'utf8');
                const lines = content.split(/\r?\n/);
                for (const line of lines) {
                    const parts = line.split(',');
                    if (parts.length >= 3) {
                        const tac = parts[0].trim();
                        const brand = parts[1].trim();
                        const model = parts[2].trim();
                        if (tac && /^\d+$/.test(tac)) { // Ensure TAC is numeric
                            imeidbDatabase.set(tac, { brand, model });
                        }
                    }
                }
                console.log(`[DeviceService] Loaded ${imeidbDatabase.size} records from imeidb.csv`);
            }
        } catch (e) {
            console.error('[DeviceService] Error loading imeidb.csv:', e);
        }

        try {
            const tacdbPath = path.join(process.cwd(), 'data', 'tacdb.csv');
            if (fs.existsSync(tacdbPath)) {
                const content = fs.readFileSync(tacdbPath, 'utf8');
                const lines = content.split(/\r?\n/);
                const startIndex = lines.findIndex(l => l.toLowerCase().startsWith('tac,'));
                if (startIndex >= 0) {
                    const headers = lines[startIndex].toLowerCase().split(',');
                    const nameIdx = headers.indexOf('name');
                    const mfrIdx = headers.indexOf('manufacturer');
                    const modelIdx = headers.indexOf('model');
                    
                    const brandCol = nameIdx !== -1 ? nameIdx : mfrIdx;
                    // In osmocom DB, name is sometimes used multiple times. 
                    // Usually tac, name(brand), name(model). Let's just find the indices.
                    
                    for (let i = startIndex + 1; i < lines.length; i++) {
                        const parts = lines[i].split(',');
                        if (parts.length >= 3) {
                            const tac = parts[0].trim();
                            const brand = parts[brandCol >= 0 ? brandCol : 1]?.trim() || '';
                            const model = parts[modelIdx >= 0 ? modelIdx : 2]?.trim() || '';
                            if (tac && /^\d+$/.test(tac)) {
                                tacDatabase.set(tac, { brand, model });
                            }
                        }
                    }
                }
                console.log(`[DeviceService] Loaded ${tacDatabase.size} records from tacdb.csv`);
            }
        } catch (e) {
            console.error('[DeviceService] Error loading tacdb.csv:', e);
        }
    }

    /**
     * Get device details by TAC (Type Allocation Code - first 8 digits of IMEI)
     * Strategy: In-Memory CSV -> Supabase Cache (optional) -> Mock
     */
    static async getDeviceByTAC(tac: string): Promise<Partial<Device>> {
        // 1. Ensure DBs are loaded
        this.initDatabases();
        
        console.log(`[DeviceService Debug] TACDB Size: ${tacDatabase?.size}, IMEIDB Size: ${imeidbDatabase?.size}`);

        // 2. Lookup in our CSVs mapping (imeidb first as it usually has cleaner brand/model)
        const localMatch = imeidbDatabase?.get(tac) || tacDatabase?.get(tac);

        if (localMatch) {
            console.log(`[Local CSV Hit] TAC: ${tac} -> ${localMatch.brand} ${localMatch.model}`);
            return {
                brand: localMatch.brand,
                model: localMatch.model,
                specs: { ram: 'Unknown', storage: 'Unknown' }, // We could expand this with a specs DB later
                compatible_networks: []
            };
        }

        // 3. Fallback to Supabase Cache (if any was manually added)
        const { data: cachedDevice, error } = await supabase
            .from('devices')
            .select('*')
            .eq('tac', tac)
            .single();

        if (cachedDevice) {
            console.log(`[Supabase Hit] TAC: ${tac}`);
            return cachedDevice;
        }

        if (error && error.code !== 'PGRST116') { // PGRST116 is "not found"
            console.error('Supabase Error:', error);
        }

        // 4. Fallback (Unknown)
        console.log(`[No Data] TAC: ${tac}. Returning generic.`);
        return {
            brand: 'Unknown Device',
            model: `Device (TAC: ${tac})`,
            specs: { ram: 'Unknown', storage: 'Unknown' },
            compatible_networks: []
        };
    }
}
