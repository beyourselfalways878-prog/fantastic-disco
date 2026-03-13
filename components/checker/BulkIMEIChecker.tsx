'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FileDown, Calculator, Play, Trash2, CheckCircle2, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { calculateLuhnCheckDigit } from '@/lib/luhn';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import axios from 'axios';

export default function BulkIMEIChecker() {
    const [input, setInput] = useState('');
    const [autoCalculate, setAutoCalculate] = useState(false);
    const [processed, setProcessed] = useState<any[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleProcess = async () => {
        const lines = input.split('\n').map(l => l.trim()).filter(l => l);
        if (lines.length === 0) {
            toast.error('Please enter distinct IMEIs');
            return;
        }

        setIsProcessing(true);
        setProcessed([]);
        setProgress(0);

        const results = [];
        let completed = 0;

        for (const line of lines) {
            let imei = line;
            let note = '';

            // Auto Calculate logic
            if (autoCalculate && imei.length === 14 && /^\d{14}$/.test(imei)) {
                const checkDigit = calculateLuhnCheckDigit(imei);
                imei = `${imei}${checkDigit}`;
                note = 'Auto-completed';
            }

            try {
                // Check if valid format before request
                if (!/^\d{15}$/.test(imei)) {
                    results.push({ imei, status: 'Invalid Format', valid: false });
                } else {
                    const { data } = await axios.post('/api/check/imei', { imei });
                    results.push({ ...data, note });
                }
            } catch (error) {
                results.push({ imei, status: 'Error', valid: false });
            }

            completed++;
            setProgress((completed / lines.length) * 100);
            // Small delay to prevent rate limiting if needed
            await new Promise(r => setTimeout(r, 200));
        }

        setProcessed(results);
        setIsProcessing(false);
        toast.success(`Processed ${lines.length} IMEIs`);
    };

    const exportPDF = () => {
        const doc = new jsPDF();
        doc.text('Bulk IMEI Check Report', 14, 20);

        autoTable(doc, {
            startY: 30,
            head: [['IMEI', 'Brand', 'Model', 'Status', 'Blacklist']],
            body: processed.map(r => [
                r.imei,
                r.brand || '-',
                r.model || '-',
                r.valid ? 'Valid' : 'Invalid',
                r.blacklistStatus || '-'
            ]),
        });

        doc.save('imei-report.pdf');
    };

    const exportExcel = () => {
        const ws = XLSX.utils.json_to_sheet(processed.map(r => ({
            IMEI: r.imei,
            Brand: r.brand,
            Model: r.model,
            Status: r.valid ? 'Valid' : 'Invalid',
            Blacklist: r.blacklistStatus,
            Note: r.note
        })));
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Report");
        XLSX.writeFile(wb, "imei-report.xlsx");
    };

    return (
        <Card className="w-full shadow-lg border-2 border-slate-100 dark:border-slate-800">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Calculator className="w-6 h-6 text-indigo-600" />
                    Bulk IMEI Processor
                </CardTitle>
                <CardDescription>
                    Process multiple IMEIs at once. Export reports in one click.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-medium">Input List (One per line)</label>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-slate-500">Auto-Calculate 15th Digit</span>
                            <Switch checked={autoCalculate} onCheckedChange={setAutoCalculate} />
                        </div>
                    </div>
                    <Textarea
                        className="w-full min-h-[150px] font-mono"
                        placeholder="358921058291038&#10;358921058291039..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                </div>

                {isProcessing && (
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs text-slate-500">
                            <span>Processing...</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                    </div>
                )}

                <div className="flex gap-4">
                    <Button onClick={handleProcess} disabled={isProcessing} className="flex-1 bg-indigo-600 hover:bg-indigo-700">
                        <Play className="w-4 h-4 mr-2" />
                        Start Processing
                    </Button>
                    <Button variant="outline" onClick={() => setInput('')} disabled={isProcessing}>
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>

                {processed.length > 0 && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                        <div className="flex justify-between items-center">
                            <h3 className="font-semibold">Results ({processed.length})</h3>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={exportPDF}>
                                    <FileDown className="w-4 h-4 mr-2 text-red-500" />
                                    PDF
                                </Button>
                                <Button variant="outline" size="sm" onClick={exportExcel}>
                                    <FileDown className="w-4 h-4 mr-2 text-green-500" />
                                    Excel
                                </Button>
                            </div>
                        </div>

                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>IMEI</TableHead>
                                        <TableHead>Device</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {processed.map((r, i) => (
                                        <TableRow key={i}>
                                            <TableCell className="font-mono text-xs">{r.imei}</TableCell>
                                            <TableCell>{r.brand} {r.model}</TableCell>
                                            <TableCell>
                                                {r.valid ? (
                                                    <span className="inline-flex items-center text-green-600 text-xs font-medium">
                                                        <CheckCircle2 className="w-3 h-3 mr-1" /> Valid
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center text-red-500 text-xs font-medium">
                                                        <XCircle className="w-3 h-3 mr-1" /> Invalid
                                                    </span>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
