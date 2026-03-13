import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabase } from '@/lib/supabase';
import { Device, IMEICheckResult } from '@/types';
import { DeviceService } from '@/lib/services/device-service';

function luhnCheck(imei: string) {
    let sum = 0;
    for (let i = 0; i < imei.length; i++) {
        let digit = parseInt(imei.charAt(i));
        if ((imei.length - i) % 2 === 0) {
            digit *= 2;
            if (digit > 9) digit -= 9;
        }
        sum += digit;
    }
    return sum % 10 === 0;
}

export async function POST(request: NextRequest) {
    try {
        const { imei } = await request.json();

        if (!imei || !/^\d{15}$/.test(imei)) {
            return NextResponse.json({ error: 'Invalid IMEI format' }, { status: 400 });
        }

        if (!luhnCheck(imei)) {
            return NextResponse.json({
                valid: false,
                imei: imei,
                blacklist_status: 'Unknown'
            });
        }

        const imeiHash = crypto.createHash('sha256').update(imei).digest('hex');
        const tac = imei.substring(0, 8);

        // 1. Get Device Details (Cache -> External -> Mock)
        // This uses our internal service and avoids paid APIs causing 402 errors
        const deviceData = await DeviceService.getDeviceByTAC(tac);

        // 2. Compatibility Logic (Mock for Indian Market)
        const compatibility = {
            airtel: true,
            jio: true,
            vi: true,
            bsnl: true
        };

        // 3. Blacklist Check (Mock)
        // In a real app, this would query a GSMA database | For now, we mock clean to avoid errors
        const isBlacklisted = imei === '352654080000000';

        // 4. Log the check asynchronously
        supabase.from('imei_checks').insert({
            imei_hash: imeiHash,
            device_id: (deviceData as any).id,
            blacklist_status: isBlacklisted ? 'Blacklisted' : 'Clean',
        }).then(({ error }) => {
            if (error) console.error('Failed to log check:', error);
        });

        const result: IMEICheckResult = {
            imei: imei,
            valid: true,
            blacklist_status: isBlacklisted ? 'Blacklisted' : 'Clean',
            device: {
                ...deviceData,
                tac,
                compatible_networks: Object.keys(compatibility).filter(k => compatibility[k as keyof typeof compatibility]),
            } as Device,
            compatibility
        };

        return NextResponse.json(result);

    } catch (error: any) {
        console.error('IMEI Check Error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
