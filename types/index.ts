export interface Device {
    id?: string;
    tac: string;
    brand: string;
    model: string;
    model_name?: string;
    specs?: {
        ram?: string;
        storage?: string;
        display?: string;
        battery?: string;
        [key: string]: any;
    };
    compatible_networks?: string[];
    source?: string;
    created_at?: string;
}

export interface IMEICheckResult {
    valid: boolean;
    imei: string;
    blacklist_status: 'Clean' | 'Blacklisted' | 'Unknown';
    device: Device;
    compatibility: {
        airtel: boolean;
        jio: boolean;
        vi: boolean;
        bsnl: boolean;
    };
}

export interface MNPCheckResult {
    mobile: string;
    original_provider?: string;
    current_provider: string;
    telecom_circle: string;
    ported: boolean;
    note?: string;
}
