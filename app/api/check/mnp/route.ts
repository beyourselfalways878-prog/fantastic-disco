import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabase } from '@/lib/supabase';
import { MNPCheckResult } from '@/types';

// Indian Mobile Prefixes (Mock Data for MVP)
const PROVIDER_PREFIXES: Record<string, string[]> = {
    'Airtel': ['99', '98', '97', '96'],
    'Jio': ['70', '60', '50'], // Simplified
    'Vi': ['95', '94', '93'],
    'BSNL': ['94', '80']
};

export async function POST(request: NextRequest) {
    try {
        const { mobile } = await request.json();

        if (!mobile || !/^[6-9]\d{9}$/.test(mobile)) {
            return NextResponse.json({ error: 'Invalid Indian mobile number' }, { status: 400 });
        }

        const prefix = mobile.substring(0, 2);
        let originalProvider = 'Unknown';

        for (const [provider, prefixes] of Object.entries(PROVIDER_PREFIXES)) {
            if (prefixes.includes(prefix)) {
                originalProvider = provider;
                break;
            }
        }

        const result: MNPCheckResult = {
            mobile,
            original_provider: originalProvider,
            current_provider: originalProvider, // Assume not ported for MVP
            ported: false,
            telecom_circle: 'Delhi / NCR', // Mock default
            note: 'Actual porting status requires HLR lookup.'
        };

        return NextResponse.json(result);

    } catch (error) {
        console.error('MNP Check Error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
