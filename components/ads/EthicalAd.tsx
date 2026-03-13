'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, ExternalLink, Star } from 'lucide-react';
import { useState } from 'react';

interface EthicalAdProps {
    type?: 'banner' | 'sidebar' | 'inline';
    category?: 'device' | 'service' | 'affiliate' | 'business';
    className?: string;
}

export default function EthicalAd({ type = 'inline', category = 'device', className = '' }: EthicalAdProps) {
    const [dismissed, setDismissed] = useState(false);

    const ads = {
        device: {
            title: "Looking to Buy This Device?",
            description: "Check best prices on Amazon India with warranty",
            cta: "View on Amazon",
            icon: "🛒",
            color: "from-orange-50 to-amber-50 dark:from-orange-950/40 dark:to-amber-950/40",
            border: "border-orange-200 dark:border-orange-800",
            url: "https://www.amazon.in/s?k=smartphones"
        },
        service: {
            title: "Mobile Repair Services",
            description: "Trusted repair partners in your city (Delhi, Mumbai, BLR)",
            cta: "Find Repair Center",
            icon: "🔧",
            color: "from-blue-50 to-cyan-50 dark:from-blue-950/40 dark:to-cyan-950/40",
            border: "border-blue-200 dark:border-blue-800",
            url: "#"
        },
        affiliate: {
            title: "Compare Mobile Plans",
            description: "Find best Airtel, Jio, VI plans for your usage",
            cta: "Compare Plans",
            icon: "📊",
            color: "from-green-50 to-emerald-50 dark:from-green-950/40 dark:to-emerald-950/40",
            border: "border-green-200 dark:border-green-800",
            url: "#"
        },
        business: {
            title: "Enterprise IMEI API",
            description: "Automate checks with high-performance API access",
            cta: "Get API Access",
            icon: "⚡",
            color: "from-purple-50 to-indigo-50 dark:from-purple-950/40 dark:to-indigo-950/40",
            border: "border-purple-200 dark:border-purple-800",
            url: "#"
        }
    };

    const ad = ads[category];

    if (dismissed) return null;

    return (
        <Card className={`border-2 ${ad.border} shadow-sm hover:shadow-md transition-all ${type === 'sidebar' ? 'sticky top-4' : ''} ${className}`}>
            <CardContent className={`p-4 bg-gradient-to-r ${ad.color}`}>
                <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                        <span className="text-2xl bg-white/50 dark:bg-black/20 rounded-full p-2">{ad.icon}</span>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-gray-100">{ad.title}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{ad.description}</p>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDismissed(true)}
                        className="h-6 w-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                    >
                        <X className="h-3 w-3" />
                        <span className="sr-only">Dismiss</span>
                    </Button>
                </div>

                <div className="flex justify-between items-center mt-3 pt-3 border-t border-black/5 dark:border-white/5">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 font-medium">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>Ethical Ad • Sponsored</span>
                    </div>
                    <Button size="sm" className="gap-2 h-8 text-xs font-semibold px-4" asChild>
                        <a href={ad.url} target="_blank" rel="noopener noreferrer">
                            {ad.cta}
                            <ExternalLink className="h-3 w-3" />
                        </a>
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
