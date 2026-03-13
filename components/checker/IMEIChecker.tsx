'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Smartphone, QrCode, Shield, Loader2, Search, Cpu, Battery } from 'lucide-react';
import { toast } from 'sonner';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { IMEICheckResult } from '@/types';
import PremiumReport from '@/components/results/PremiumReport';
import { ScannerEffect } from '@/components/ui/scanner-effect';

export default function IMEIChecker() {
    const [imei, setImei] = useState('');
    const [result, setResult] = useState<IMEICheckResult | null>(null);
    const [isScanning, setIsScanning] = useState(false);

    const checkMutation = useMutation({
        mutationFn: async (imei: string) => {
            // Simulator delay for "Scanning" effect
            await new Promise(resolve => setTimeout(resolve, 2000));
            const { data } = await axios.post('/api/check/imei', { imei });
            return data;
        },
        onMutate: () => {
            setIsScanning(true);
            setResult(null);
        },
        onSuccess: (data) => {
            setIsScanning(false);
            setResult(data);
            if (data.valid) {
                toast.success('Device Analysis Complete');
            } else {
                toast.error('Invalid IMEI Checksum');
            }
        },
        onError: (error: any) => {
            setIsScanning(false);
            console.error(error);
            toast.error(error.response?.data?.error || 'Failed to check IMEI');
            setResult(null);
        }
    });

    const handleCheck = () => {
        if (!imei.match(/^\d{15}$/)) {
            toast.error('Please enter a valid 15-digit IMEI number');
            return;
        }
        checkMutation.mutate(imei);
    };

    return (
        <div className='w-full max-w-4xl mx-auto space-y-8'>
            <Card className="border-0 shadow-2xl overflow-hidden bg-white/80 backdrop-blur-xl dark:bg-slate-900/80 ring-1 ring-slate-900/5 dark:ring-white/10 relative">

                {/* Scanner Overlay */}
                <ScannerEffect isScanning={isScanning} />

                <CardHeader className="text-center pb-2 pt-8 relative z-10">
                    <CardTitle className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 animate-gradient-x">
                        Device Intelligence
                    </CardTitle>
                    <CardDescription className="text-lg text-slate-600 dark:text-slate-400 max-w-lg mx-auto mt-2">
                        Enter any IMEI to unlock detailed specifications, blacklist status, and market value.
                    </CardDescription>
                </CardHeader>

                <CardContent className="p-8 relative z-10">
                    <div className="max-w-xl mx-auto space-y-6">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity" />
                            <div className="relative bg-white dark:bg-slate-800 rounded-2xl p-2 flex items-center shadow-lg ring-1 ring-slate-200 dark:ring-slate-700">
                                <QrCode className="ml-4 text-slate-400 w-6 h-6" />
                                <Input
                                    value={imei}
                                    onChange={(e) => setImei(e.target.value.replace(/\D/g, '').slice(0, 15))}
                                    placeholder="Enter 15-digit IMEI or SN"
                                    className="border-0 bg-transparent text-lg py-6 focus-visible:ring-0 placeholder:text-slate-400 font-mono tracking-widest"
                                    maxLength={15}
                                />
                                <Button
                                    onClick={handleCheck}
                                    disabled={checkMutation.isPending || imei.length !== 15}
                                    className="rounded-xl h-12 px-8 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-indigo-600 dark:hover:bg-indigo-100 font-semibold transition-all shadow-xl hover:shadow-indigo-500/20 active:scale-95"
                                >
                                    {checkMutation.isPending ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        "Analyze"
                                    )}
                                </Button>
                            </div>
                        </div>

                        <div className="text-center">
                            <button
                                className="text-sm text-slate-500 hover:text-indigo-600 transition-colors font-medium flex items-center justify-center gap-1 mx-auto"
                                onClick={() => toast.info('Dial *#06# on your phone to find IMEI')}
                            >
                                <Smartphone className="w-3 h-3" />
                                Where to find my IMEI?
                            </button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Results Section */}
            {result ? (
                <PremiumReport data={result} />
            ) : (
                <div className="grid md:grid-cols-3 gap-6 text-center opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                        <Shield className="w-8 h-8 mx-auto mb-3 text-emerald-500" />
                        <h3 className="font-semibold">Blacklist Check</h3>
                    </div>
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                        <Cpu className="w-8 h-8 mx-auto mb-3 text-blue-500" />
                        <h3 className="font-semibold">Hardware Specs</h3>
                    </div>
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                        <Battery className="w-8 h-8 mx-auto mb-3 text-orange-500" />
                        <h3 className="font-semibold">Warranty Info</h3>
                    </div>
                </div>
            )}
        </div>
    );
}
