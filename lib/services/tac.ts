/**
 * Service to identify devices by their Type Allocation Code (TAC) - First 8 digits of IMEI.
 * This acts as our "Open Database" layer to save costs on paid API calls.
 */
export class TacLookup {
    // A small local database of popular TAC codes for demonstration
    // in a production app, this would be a larger JSON file or database query
    private static tacDatabase: Record<string, { brand: string; model: string }> = {
        // Apple iPhone 15 Pro
        '35489256': { brand: 'Apple', model: 'iPhone 15 Pro' },
        '35489849': { brand: 'Apple', model: 'iPhone 15 Pro Max' },
        // Apple iPhone 14
        '35928198': { brand: 'Apple', model: 'iPhone 14' },
        '35418198': { brand: 'Apple', model: 'iPhone 14 Pro' },
        // Samsung S24 Ultra
        '35192849': { brand: 'Samsung', model: 'Galaxy S24 Ultra' },
        // Samsung S23
        '35982189': { brand: 'Samsung', model: 'Galaxy S23' },
        // Google Pixel 8
        '35821905': { brand: 'Google', model: 'Pixel 8' },
        // OnePlus 12
        '86921006': { brand: 'OnePlus', model: 'OnePlus 12' }
    };

    /**
     * Attempts to identify a device by its TAC (Type Allocation Code).
     * @param imei The full IMEI string.
     * @returns The device details if found, or null.
     */
    public static getDeviceFromTAC(imei: string): { brand: string; model: string; source: 'open-db' } | null {
        if (!imei || imei.length < 8) return null;

        const tac = imei.substring(0, 8);
        const match = this.tacDatabase[tac];

        if (match) {
            console.log(`[TacLookup] Match found for TAC ${tac}: ${match.brand} ${match.model}`);
            return {
                ...match,
                source: 'open-db'
            };
        }

        return null;
    }
}
