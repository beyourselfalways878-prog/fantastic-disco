'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export const ScannerEffect = ({ isScanning }: { isScanning: boolean }) => {
    return (
        <div className={cn(
            "absolute inset-0 pointer-events-none overflow-hidden rounded-xl transition-opacity duration-300",
            isScanning ? "opacity-100" : "opacity-0"
        )}>
            {/* Scanning Laser Line */}
            <motion.div
                initial={{ top: "0%" }}
                animate={isScanning ? { top: "100%" } : { top: "0%" }}
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "reverse"
                }}
                className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent shadow-[0_0_15px_rgba(99,102,241,0.8)] z-20"
            />

            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0)_1px,transparent_1px)] bg-[size:20px_20px] [background-image:linear-gradient(to_right,#6366f12e_1px,transparent_1px),linear-gradient(to_bottom,#6366f12e_1px,transparent_1px)] opacity-20" />

            {/* Corner Markers */}
            <div className="absolute top-4 left-4 w-4 h-4 border-l-2 border-t-2 border-indigo-500" />
            <div className="absolute top-4 right-4 w-4 h-4 border-r-2 border-t-2 border-indigo-500" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-l-2 border-b-2 border-indigo-500" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-r-2 border-b-2 border-indigo-500" />
        </div>
    );
};
