"use client";

import React from 'react';
import { DigitAnalysis } from '../core/benford';
import { TranslationDict } from '../core/translations';

interface TableProps {
    digitsBreakdown: Record<number, DigitAnalysis>;
    t: TranslationDict;
}

export const Table: React.FC<TableProps> = ({ digitsBreakdown, t }) => {
    return (
        <table className="w-full border-collapse text-sm text-start">
            <thead>
                <tr>
                    <th className="font-semibold text-[#8e9cae] px-4 py-2.5 border-b border-white/5 uppercase text-[10px] tracking-wider text-start">{t.tableDigit}</th>
                    <th colSpan={2} className="font-semibold text-[#8e9cae] px-4 py-2.5 border-b border-white/5 uppercase text-[10px] tracking-wider text-center border-e border-white/5">{t.tableObserved}</th>
                    <th colSpan={2} className="font-semibold text-[#8e9cae] px-4 py-2.5 border-b border-white/5 uppercase text-[10px] tracking-wider text-center border-e border-white/5">{t.tableExpected}</th>
                    <th colSpan={2} className="font-semibold text-[#8e9cae] px-4 py-2.5 border-b border-white/5 uppercase text-[10px] tracking-wider text-center">{t.tableDeviation}</th>
                </tr>
                <tr className="bg-white/1">
                    <th className="px-4 py-1.5 border-b border-white/5 text-[9px] text-[#8e9cae]"></th>
                    <th className="px-4 py-1.5 border-b border-white/5 text-[9px] text-[#8e9cae] text-end">{t.tableCount}</th>
                    <th className="px-4 py-1.5 border-b border-white/5 text-[9px] text-[#8e9cae] text-end border-e border-white/5">{t.tablePct}</th>
                    <th className="px-4 py-1.5 border-b border-white/5 text-[9px] text-[#8e9cae] text-end">{t.tableCount}</th>
                    <th className="px-4 py-1.5 border-b border-white/5 text-[9px] text-[#8e9cae] text-end border-e border-white/5">{t.tablePct}</th>
                    <th className="px-4 py-1.5 border-b border-white/5 text-[9px] text-[#8e9cae] text-end">{t.tableAbs}</th>
                    <th className="px-4 py-1.5 border-b border-white/5 text-[9px] text-[#8e9cae] text-center">{t.tableStatus}</th>
                </tr>
            </thead>
            <tbody>
                {Array.from({ length: 9 }, (_, i) => i + 1).map(d => {
                    const data = digitsBreakdown[d];

                    if (!data) {
                        return (
                            <tr key={d}>
                                <td colSpan={7} className="px-4 py-3 text-center text-[#8e9cae] border-b border-white/5 italic">
                                    {t.tableNoData(d)}
                                </td>
                            </tr>
                        );
                    }

                    const actualPct = data.observedPct * 100;
                    const expectedPct = data.expectedPct * 100;
                    const deviationPct = data.deviationPct * 100;
                    const absDevPct = Math.abs(deviationPct);

                    // Determine badge text and class based on absolute deviation percent
                    let statusText = t.tableStatusNormal;
                    let badgeStyles = 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';

                    if (absDevPct < 1.0) {
                        statusText = t.tableStatusExcellent;
                        badgeStyles = 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
                    } else if (absDevPct < 2.5) {
                        statusText = t.tableStatusNormal;
                        badgeStyles = 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';
                    } else if (absDevPct < 5.0) {
                        statusText = t.tableStatusModerate;
                        badgeStyles = 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
                    } else {
                        statusText = t.tableStatusHigh;
                        badgeStyles = 'bg-red-500/10 text-red-400 border border-red-500/20';
                    }

                    const devSign = deviationPct >= 0 ? '+' : '';
                    const devValueClass = deviationPct >= 0 ? 'text-emerald-400' : 'text-rose-400';

                    return (
                        <tr key={d} className="hover:bg-white/1 transition-colors duration-150">
                            <td className="px-4 py-3 border-b border-white/5 font-extrabold text-white text-base text-start">{d}</td>
                            <td className="px-4 py-3 border-b border-white/5 text-end font-mono">{data.observedCount.toLocaleString()}</td>
                            <td className="px-4 py-3 border-b border-white/5 text-end font-mono border-e border-white/5">{actualPct.toFixed(2)}%</td>
                            <td className="px-4 py-3 border-b border-white/5 text-end font-mono text-white/70">{data.expectedCount.toFixed(1)}</td>
                            <td className="px-4 py-3 border-b border-white/5 text-end font-mono border-e border-white/5 text-white/70">{expectedPct.toFixed(2)}%</td>
                            <td className={`px-4 py-3 border-b border-white/5 text-end font-mono font-semibold ${devValueClass}`}>
                                {devSign}{deviationPct.toFixed(2)}%
                            </td>
                            <td className="px-4 py-3 border-b border-white/5 text-center">
                                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${badgeStyles}`}>
                                    {statusText}
                                </span>
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
};
