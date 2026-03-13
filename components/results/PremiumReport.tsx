'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Smartphone, Battery, Cpu, Wifi, ShieldCheck, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface PremiumReportProps {
    data: any; // Using any for flexibility during transistion
}

export default function PremiumReport({ data }: PremiumReportProps) {
    // Mock score calculation (replace with real logic later)
    const deviceScore = data.valid ? (data.blacklistStatus === 'CLEAN' ? 98 : 45) : 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            {/* Top Summary Card */}
            <div className="grid md:grid-cols-3 gap-6">
                <Card className="md:col-span-2 border-indigo-100 dark:border-indigo-900 bg-white dark:bg-slate-900 shadow-lg overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16" />
                    <CardHeader>
                        <CardTitle className="flex justify-between items-center">
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                                {data.brand || 'Unknown'} {data.model || 'Device'}
                            </span>
                            <Badge variant={data.valid ? "default" : "destructive"}>
                                {data.valid ? "Verified Authentic" : "Invalid IMEI"}
                            </Badge>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center gap-6">
                            <div className="w-24 h-32 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center relative overflow-hidden group">
                                <Smartphone className="w-10 h-10 text-slate-400" />
                                {/* Placeholder for real device image */}
                                <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-xs font-semibold">Preview</span>
                                </div>
                            </div>
                            <div className="space-y-2 flex-1">
                                <div className="grid grid-cols-2 gap-4">
                                    <SpecItem icon={<Cpu />} label="Processor" value={data.cpu || 'N/A'} />
                                    <SpecItem icon={<Battery />} label="Battery" value={data.battery || 'N/A'} />
                                    <SpecItem icon={<Wifi />} label="5G Ready" value={data.is5G ? 'Yes' : 'No'} highlight={data.is5G} />
                                    <SpecItem icon={<Smartphone />} label="Display" value={data.display || 'N/A'} />
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Score Card */}
                <Card className="border-indigo-100 dark:border-indigo-900 bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-lg flex flex-col items-center justify-center p-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                    <div className="relative z-10 text-center space-y-2">
                        <span className="text-indigo-100 text-sm font-medium uppercase tracking-wider">Trust Score</span>
                        <div className="text-6xl font-black tracking-tighter">
                            {deviceScore}
                            <span className="text-2xl opacity-60">/100</span>
                        </div>
                        <div className="flex items-center gap-2 text-indigo-100 text-sm mt-2">
                            {deviceScore > 80 ? (
                                <CheckCircle2 className="w-4 h-4 text-green-400" />
                            ) : (
                                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                            )}
                            {deviceScore > 80 ? "Excellent Condition" : "Attention Required"}
                        </div>
                    </div>
                </Card>
            </div>

            {/* Blacklist & Security Status */}
            <div className="grid md:grid-cols-2 gap-6">
                <StatusCard
                    title="Blacklist Status"
                    status="CLEAN"
                    description="This device has not been reported lost or stolen in global registries."
                    icon={<ShieldCheck className="w-6 h-6" />}
                    isSafe={true}
                />
                <StatusCard
                    title="Warranty Status"
                    status="Unknown"
                    description="Warranty information unavailable."
                    icon={<CheckCircle2 className="w-6 h-6" />}
                    isSafe={false} // Gray
                />
            </div>
        </motion.div>
    );
}

function SpecItem({ icon, label, value, highlight }: any) {
    return (
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <div className={cn("p-2 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400", highlight && "bg-green-100 text-green-600")}>
                {/* Clone icon with distinct size */}
                <div className="w-4 h-4 [&>svg]:w-full [&>svg]:h-full">{icon}</div>
            </div>
            <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                <p className="font-semibold text-sm text-slate-900 dark:text-slate-100">{value}</p>
            </div>
        </div>
    )
}

function StatusCard({ title, status, description, icon, isSafe }: any) {
    return (
        <Card className="border-slate-100 dark:border-slate-800 shadow-sm">
            <CardContent className="p-6 flex items-start gap-4">
                <div className={cn("p-3 rounded-full shrink-0", isSafe ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-500")}>
                    {icon}
                </div>
                <div>
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1">{title}</h3>
                    <Badge variant={isSafe ? "outline" : "secondary"} className={cn("mb-2", isSafe && "border-green-200 text-green-700 bg-green-50")}>
                        {status}
                    </Badge>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        {description}
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}
