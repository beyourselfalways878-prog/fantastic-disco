'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Phone, Globe, AlertCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { MNPCheckResult } from '@/types';

export default function MNPChecker() {
    const [mobile, setMobile] = useState('');
    const [result, setResult] = useState<MNPCheckResult | null>(null);

    const mnpMutation = useMutation({
        mutationFn: async (mobile: string) => {
            const { data } = await axios.post('/api/check/mnp', { mobile });
            return data;
        },
        onSuccess: (data) => {
            setResult(data);
            toast.success('Mobile Details Fetched');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.error || 'Check failed');
        }
    });

    const handleCheck = () => {
        if (!mobile.match(/^[6-9]\d{9}$/)) {
            toast.error('Please enter a valid 10-digit Indian mobile number');
            return;
        }
        mnpMutation.mutate(mobile);
    };

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            <Card className="border-2 border-green-100 shadow-xl bg-white/60 backdrop-blur-sm dark:bg-slate-900/60 dark:border-green-900">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 p-6">
                    <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400">
                        <Phone className="h-6 w-6" />
                        Mobile Number Portability Check
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-300">
                        Check current service provider, telecom circle, and porting status.
                    </CardDescription>
                </CardHeader>

                <CardContent className="pt-6 space-y-6">
                    <div className="space-y-4">
                        <div className="flex">
                            <div className="flex items-center px-4 bg-gray-100 border border-r-0 rounded-l-xl dark:bg-slate-800 dark:border-slate-700">
                                <Globe className="h-5 w-5 text-gray-500 mr-2" />
                                <span className="font-medium text-gray-700 dark:text-gray-300 text-lg">+91</span>
                            </div>
                            <Input
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                placeholder="Enter 10-digit number"
                                className="flex-1 rounded-l-none rounded-r-none text-lg py-7 focus-visible:ring-0 focus-visible:border-green-500 border-gray-200 dark:bg-slate-800 dark:border-slate-700"
                                maxLength={10}
                            />
                            <Button
                                onClick={handleCheck}
                                disabled={mnpMutation.isPending || mobile.length !== 10}
                                className="rounded-l-none rounded-r-xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 py-7 px-8 text-lg font-medium shadow-md transition-all"
                            >
                                {mnpMutation.isPending ? <Loader2 className="animate-spin" /> : 'Check'}
                            </Button>
                        </div>

                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-900/50">
                            <div className="flex items-start gap-3">
                                <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5 shrink-0" />
                                <div className="text-sm">
                                    <p className="font-semibold text-blue-700 dark:text-blue-300">Porting Guide</p>
                                    <p className="text-blue-600 dark:text-blue-400 mt-1 leading-relaxed">
                                        To port your number, send SMS <code className="bg-blue-100 dark:bg-blue-800 px-1.5 py-0.5 rounded font-bold">PORT &lt;Mobile Number&gt;</code> to <strong>1900</strong>. You will receive a Unique Porting Code (UPC).
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {result && (
                <Card className="border-2 border-green-200 shadow-xl animate-in fade-in zoom-in-95 bg-white dark:bg-slate-900 dark:border-green-800">
                    <CardContent className="p-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <ResultItem label="Mobile" value={'+91 ' + result.mobile} />
                            <ResultItem label="Current Operator" value={result.current_provider} highlight />
                            <ResultItem label="Circle" value={result.telecom_circle} />
                            <ResultItem label="Status" value={result.ported ? 'Ported' : 'Original Network'} />
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 text-center">
                            <p className="text-xs text-gray-400">
                                {result.note}
                            </p>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}

function ResultItem({ label, value, highlight = false }: { label: string, value: string, highlight?: boolean }) {
    return (
        <div className="flex flex-col">
            <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">{label}</span>
            <span className={`font-semibold text-lg ${highlight ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
                {value}
            </span>
        </div>
    )
}
