"use client";

import React from 'react';
import { DigitAnalysis } from '../core/benford';
import { TranslationDict } from '../core/translations';

interface ChartProps {
    digitsBreakdown: Record<number, DigitAnalysis>;
    t: TranslationDict;
}

export const Chart: React.FC<ChartProps> = ({ digitsBreakdown, t }) => {
    const levels = [35, 30, 25, 20, 15, 10, 5, 0];

    return (
        <div className="absolute inset-0 flex flex-col">
            {/* Grid lines */}
            <div className="absolute top-0 start-9 end-0 bottom-[30px]">
                {levels.map(level => (
                    <div 
                        key={level} 
                        className="absolute start-0 end-0 border-b border-dashed border-white/5" 
                        style={{ bottom: `${(level / 35) * 100}%` }}
                    >
                        <span className="absolute start-[-38px] bottom-[-8px] text-[10px] font-mono text-[#8e9cae]">{level}%</span>
                    </div>
                ))}
            </div>

            {/* Columns */}
            <div className="absolute top-0 start-9 end-0 bottom-0 flex justify-around items-end">
                {Array.from({ length: 9 }, (_, i) => i + 1).map(d => {
                    const digitData = digitsBreakdown[d] || {
                        digit: d,
                        observedCount: 0,
                        observedPct: 0,
                        expectedCount: 0,
                        expectedPct: 0,
                        deviationPct: 0,
                        absoluteDev: 0
                    };
                    
                    const actualPct = digitData.observedPct * 100;
                    const expectedPct = digitData.expectedPct * 100;
                    const deviationPct = digitData.deviationPct * 100;

                    return (
                        <div key={d} className="flex-1 h-full flex flex-col justify-end items-center max-w-[60px]">
                            <div className="w-full h-[calc(100%-30px)] flex items-end justify-center gap-1.5 relative">
                                {/* Expected Bar (Theoretical Benford's Law) */}
                                <div 
                                    className="flex-1 h-0 rounded-t cursor-pointer relative group bg-gradient-to-t from-emerald-500 to-emerald-400 opacity-80 hover:opacity-100 hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all duration-300 animate-grow-bar" 
                                    style={{ 
                                        ['--bar-height' as any]: `${(expectedPct / 35) * 100}%`,
                                        animationDelay: `${(d - 1) * 0.05}s`
                                    }}
                                >
                                    {/* Tooltip */}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 -translate-y-2 scale-95 bg-[#0d1222]/95 border border-white/10 px-3 py-2 rounded-lg text-[10px] text-white whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-200 z-10 shadow-[0_8px_16px_rgba(0,0,0,0.4)] backdrop-blur-md">
                                        <strong>{t.tooltipExpected(d)}</strong><br />
                                        {t.chartTheoretical}: {expectedPct.toFixed(2)}%
                                    </div>
                                </div>

                                {/* Actual Bar (Observed Dataset) */}
                                <div 
                                    className="flex-1 h-0 rounded-t cursor-pointer relative group bg-gradient-to-t from-violet-600 to-fuchsia-400 opacity-80 hover:opacity-100 hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all duration-300 animate-grow-bar" 
                                    style={{ 
                                        ['--bar-height' as any]: `${(actualPct / 35) * 100}%`,
                                        animationDelay: `${(d - 1) * 0.05}s`
                                    }}
                                >
                                    {/* Tooltip */}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 -translate-y-2 scale-95 bg-[#0d1222]/95 border border-white/10 px-3 py-2 rounded-lg text-[10px] text-white whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-200 z-10 shadow-[0_8px_16px_rgba(0,0,0,0.4)] backdrop-blur-md">
                                        <strong>{t.tooltipObserved(d)}</strong><br />
                                        {t.tooltipCount}: {digitData.observedCount.toLocaleString()}<br />
                                        {t.chartObserved}: {actualPct.toFixed(2)}%<br />
                                        {t.tooltipDev}: {deviationPct >= 0 ? '+' : ''}{deviationPct.toFixed(2)}%
                                    </div>
                                </div>
                            </div>
                            <div className="h-[30px] leading-[30px] text-xs font-bold text-[#8e9cae]">{d}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
