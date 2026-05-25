"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { analyzeDataset } from './core/benford';
import { generateUniformData, generateBenfordData } from './core/generator';
import { translations } from './core/translations';
import { Chart } from './components/Chart';
import { Table } from './components/Table';
import { Uploader } from './components/Uploader';

export default function Home() {
    // --- Application Hooks & State ---
    const [sampleSize, setSampleSize] = useState(2000);
    const [sizeInputText, setSizeInputText] = useState('2000');
    const [activeMode, setActiveMode] = useState<'benford' | 'uniform' | 'custom'>('benford');
    const [currentNumbers, setCurrentNumbers] = useState<number[]>([]);
    const [sourceKey, setSourceKey] = useState<{ type: 'benford' | 'uniform' | 'custom'; label: string; size?: number }>({ type: 'benford', label: '' });
    const [mounted, setMounted] = useState(false);
    const [lang, setLang] = useState<'en' | 'fr' | 'es' | 'ar'>('en');

    /**
     * Keep the typed input text box in sync with range slider movements
     */
    useEffect(() => {
        setSizeInputText(String(sampleSize));
    }, [sampleSize]);

    /**
     * Set mounted to true and load saved language on client-side loading to prevent SSR hydration mismatch
     */
    useEffect(() => {
        setMounted(true);
        const savedLang = localStorage.getItem('benford_lang') as 'en' | 'fr' | 'es' | 'ar';
        if (savedLang && ['en', 'fr', 'es', 'ar'].includes(savedLang)) {
            setLang(savedLang);
        }
    }, []);

    /**
     * Auto-generates synthetic data on mode or size change
     */
    useEffect(() => {
        if (!mounted) return;
        
        if (activeMode === 'benford') {
            const data = generateBenfordData(sampleSize);
            setCurrentNumbers(data);
            setSourceKey({ type: 'benford', label: '', size: sampleSize });
        } else if (activeMode === 'uniform') {
            const data = generateUniformData(sampleSize);
            setCurrentNumbers(data);
            setSourceKey({ type: 'uniform', label: '', size: sampleSize });
        }
    }, [activeMode, sampleSize, mounted]);

    /**
     * Get the active language dictionary
     */
    const t = useMemo(() => {
        return translations[lang];
    }, [lang]);

    /**
     * Computes the translated dataset source display text
     */
    const renderedSource = useMemo(() => {
        if (sourceKey.type === 'benford') {
            return t.genBenfordSource((sourceKey.size || sampleSize).toLocaleString());
        } else if (sourceKey.type === 'uniform') {
            return t.genUniformSource((sourceKey.size || sampleSize).toLocaleString());
        } else {
            return sourceKey.label;
        }
    }, [sourceKey, sampleSize, t]);

    /**
     * Runs core mathematical analysis memoized to optimize React rendering performance
     */
    const results = useMemo(() => {
        return analyzeDataset(currentNumbers);
    }, [currentNumbers]);

    /**
     * Translates the mathematical conformity level results dynamically
     */
    const translatedConformityLevel = useMemo(() => {
        if (results.conformityLevel === 'Excellent Conformance') return t.kpiLevelExcellent;
        if (results.conformityLevel === 'Good Conformance') return t.kpiLevelGood;
        if (results.conformityLevel === 'Marginal Conformance') return t.kpiLevelMarginal;
        if (results.conformityLevel === 'Non-conforming') return t.kpiLevelNonconforming;
        if (results.conformityLevel === 'No Data') return t.kpiLevelNoData;
        return results.conformityLevel;
    }, [results.conformityLevel, t]);

    /**
     * Callback for file uploader and custom text pasting
     */
    const handleCustomDataExtracted = (numbers: number[], sourceName: string) => {
        setCurrentNumbers(numbers);
        setSourceKey({ type: 'custom', label: sourceName });
        setActiveMode('custom');
    };

    /**
     * Helper to change active language and persist in localStorage
     */
    const handleLanguageChange = (newLang: 'en' | 'fr' | 'es' | 'ar') => {
        setLang(newLang);
        localStorage.setItem('benford_lang', newLang);
    };

    /**
     * Handles live updates as the user types custom values
     */
    const handleSizeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawVal = e.target.value;
        setSizeInputText(rawVal);
        
        const parsed = parseInt(rawVal, 10);
        if (!isNaN(parsed) && parsed >= 10 && parsed <= 10000) {
            setSampleSize(parsed);
        }
    };

    /**
     * Enforces boundaries (10 to 10,000) when the typed input loses focus
     */
    const handleSizeInputBlur = () => {
        const parsed = parseInt(sizeInputText, 10);
        if (isNaN(parsed) || parsed < 10) {
            setSampleSize(10);
            setSizeInputText('10');
        } else if (parsed > 10000) {
            setSampleSize(10000);
            setSizeInputText('10000');
        } else {
            setSampleSize(parsed);
            setSizeInputText(String(parsed));
        }
    };

    // Calculate circumference for circular SVG (r=30 is 2 * PI * 30 ≈ 188.5)
    const circumference = 188.5;
    const strokeDashoffset = circumference - (results.conformityScore / 100) * circumference;

    // --- Loading State to completely eliminate Next.js Hydration Mismatches ---
    if (!mounted) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#060913] text-indigo-400 font-sans">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-11 h-11 border-[3px] border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin shadow-[0_0_15px_rgba(99,102,241,0.1)]"></div>
                    <div className="font-semibold text-xs tracking-widest uppercase animate-pulse">Initializing Dashboard...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-[1360px] mx-auto px-6 py-5" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            
            {/* Dashboard Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center py-5 border-b border-white/5 mb-8 gap-4">
                <div className="flex flex-col">
                    <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white to-indigo-300 bg-clip-text text-transparent">
                        {t.title}
                    </h1>
                    <p className="text-sm mt-1 text-[#8e9cae]">
                        {t.description}
                    </p>
                </div>
                
                {/* Language capsule flags selector & Author Row */}
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
                    <div className="flex items-center gap-1 bg-[#0d1222] border border-white/5 rounded-full p-1 shadow-md select-none">
                        {(['en', 'fr', 'es', 'ar'] as const).map(l => {
                            const flagMap = { en: '🇺🇸', fr: '🇫🇷', es: '🇪🇸', ar: '🇲🇦' };
                            const labelMap = { en: 'EN', fr: 'FR', es: 'ES', ar: 'AR' };
                            return (
                                <button
                                    key={l}
                                    onClick={() => handleLanguageChange(l)}
                                    className={`px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider transition-all duration-350 cursor-pointer ${
                                        lang === l
                                            ? 'bg-[#6366f1] text-white shadow-[0_2px_8px_rgba(99,102,241,0.3)]'
                                            : 'text-[#8e9cae] hover:text-white bg-transparent'
                                    }`}
                                >
                                    <span className="me-1">{flagMap[l]}</span> {labelMap[l]}
                                </button>
                            );
                        })}
                    </div>

                    <a 
                        href="https://www.ismailboularbah.site" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        title="Ismail Boularbah" 
                        className="text-xs md:text-sm text-[#8e9cae] bg-[#0d1222] px-4 py-2 rounded-full border border-white/5 hover:border-white/12 hover:text-white transition-all duration-300 shadow-md font-semibold"
                    >
                        {t.author}
                    </a>
                </div>
            </header>

            {/* Dynamic Data Generator & Control Panel */}
            <section className="bg-[#0d1222] border border-white/5 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:border-white/12 transition-colors duration-300 grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6" aria-label="Dataset Controls">
                <div className="flex flex-wrap items-center gap-4 lg:col-span-2">
                    <span className="text-[11px] font-extrabold text-[#8e9cae] uppercase tracking-wider">{t.presetsLabel}</span>
                    <div className="flex gap-3">
                        <button 
                            onClick={() => setActiveMode('benford')}
                            className={`px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-300 border ${
                                activeMode === 'benford' 
                                    ? 'bg-[#6366f1] border-[#6366f1] text-white shadow-[0_4px_20px_rgba(99,102,241,0.2)]' 
                                    : 'bg-white/3 border-white/5 text-white hover:bg-white/8 hover:border-white/12'
                            }`}
                        >
                            {t.presetBenford}
                        </button>
                        <button 
                            onClick={() => setActiveMode('uniform')}
                            className={`px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-300 border ${
                                activeMode === 'uniform' 
                                    ? 'bg-[#6366f1] border-[#6366f1] text-white shadow-[0_4px_20px_rgba(99,102,241,0.2)]' 
                                    : 'bg-white/3 border-white/5 text-white hover:bg-white/8 hover:border-white/12'
                            }`}
                        >
                            {t.presetUniform}
                        </button>
                    </div>
                    
                    <div className={`flex items-center gap-4 flex-grow transition-opacity duration-300 ${activeMode === 'custom' ? 'opacity-40 pointer-events-none' : ''}`}>
                        <span className="text-[11px] font-extrabold text-[#8e9cae] uppercase tracking-wider">{t.sampleSizeLabel}</span>
                        <input 
                            type="range" 
                            min="100" 
                            max="5000" 
                            step="100" 
                            value={sampleSize} 
                            onChange={(e) => setSampleSize(parseInt(e.target.value, 10))}
                            disabled={activeMode === 'custom'}
                            className="flex-grow h-1.5 rounded-lg bg-white/10 appearance-none cursor-pointer accent-[#6366f1] outline-none"
                            aria-label="Sample Size" 
                        />
                        <input 
                            type="number"
                            min={10}
                            max={10000}
                            value={sizeInputText}
                            onChange={handleSizeInputChange}
                            onBlur={handleSizeInputBlur}
                            disabled={activeMode === 'custom'}
                            className="bg-black/30 border border-white/10 focus:border-[#6366f1] rounded-lg px-2 py-0.5 text-xs font-extrabold font-mono text-white text-center w-[75px] outline-none transition-colors duration-250 disabled:opacity-40"
                            title="Enter size (10 - 10,000)"
                            aria-label="Preset Sample Size Input"
                        />
                    </div>
                </div>
                
                <div className="bg-gradient-to-r from-indigo-500/5 to-transparent border-l-[3px] border-[#6366f1] rtl:border-l-0 rtl:border-r-[3px] px-4 py-2.5 rounded-r-lg rtl:rounded-r-none rtl:rounded-l-lg text-xs md:text-sm font-medium flex items-center text-white/90">
                    {t.analyzingLabel} <span className="font-extrabold text-white ms-1.5">{renderedSource}</span>
                </div>
            </section>

            {/* Statistical KPI Indicators */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6" aria-label="Key Performance Indicators">
                {/* 1. Total Samples */}
                <div className="bg-[#0d1222] border border-white/5 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:border-white/12 transition-colors duration-300 flex flex-col justify-between">
                    <div>
                        <span className="text-[10px] font-extrabold text-[#8e9cae] uppercase tracking-wider">{t.kpiRecords}</span>
                        <div className="text-3xl font-extrabold text-white mt-2 font-mono">{results.validCount.toLocaleString()}</div>
                    </div>
                    <div className="text-[11px] text-[#8e9cae] mt-3">
                        {t.kpiIgnored} <span className="font-bold text-white font-mono">{results.invalidCount.toLocaleString()}</span>
                    </div>
                </div>

                {/* 2. Conformance Score & Level */}
                <div className="bg-[#0d1222] border border-white/5 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:border-white/12 transition-colors duration-300 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                        <div>
                            <span className="text-[10px] font-extrabold text-[#8e9cae] uppercase tracking-wider">{t.kpiScore}</span>
                            <div className="text-sm font-bold text-white mt-2">
                                {translatedConformityLevel}
                            </div>
                        </div>
                        <div className="relative w-[70px] h-[70px]">
                            <svg className="w-[70px] h-[70px] -rotate-90">
                                <circle className="fill-none stroke-white/5 stroke-[7]" cx="35" cy="35" r="30" />
                                <circle 
                                    className={`fill-none stroke-[7] transition-[stroke-dashoffset] duration-700 ease-out ${
                                        results.conformityScore >= 80 
                                            ? 'stroke-[#10b981] [filter:drop-shadow(0_0_4px_rgba(16,185,129,0.3))]' 
                                            : results.conformityScore >= 50 
                                                ? 'stroke-[#f59e0b] [filter:drop-shadow(0_0_4px_rgba(245,158,11,0.3))]' 
                                                : 'stroke-[#ef4444] [filter:drop-shadow(0_0_4px_rgba(239,68,68,0.3))]'
                                    }`} 
                                    cx="35" 
                                    cy="35" 
                                    r="30" 
                                    style={{
                                        strokeDasharray: circumference,
                                        strokeDashoffset: strokeDashoffset
                                    }}
                                />
                            </svg>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xs font-extrabold font-mono text-white">
                                {results.conformityScore}%
                            </div>
                        </div>
                    </div>
                    <div className="mt-3">
                        <span className={`inline-block px-3 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider border ${
                            results.conformityScore >= 80 
                                ? 'bg-emerald-500/10 text-[#10b981] border-emerald-500/20' 
                                : results.conformityScore >= 50 
                                    ? 'bg-amber-500/10 text-[#f59e0b] border-amber-500/20' 
                                    : 'bg-red-500/10 text-[#ef4444] border-red-500/20'
                        }`}>
                            {t.kpiTest}
                        </span>
                    </div>
                </div>

                {/* 3. Chi-Square Test */}
                <div className="bg-[#0d1222] border border-white/5 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:border-white/12 transition-colors duration-300 flex flex-col justify-between">
                    <div>
                        <span className="text-[10px] font-extrabold text-[#8e9cae] uppercase tracking-wider">{t.kpiChisq}</span>
                        {results.validCount === 0 ? (
                            <div className="text-lg font-bold text-[#8e9cae] mt-1 font-mono">{t.kpiChisqNoData}</div>
                        ) : results.isSignificant ? (
                            <div className="text-lg font-bold text-[#ef4444] mt-1">{t.kpiChisqDeviated}</div>
                        ) : (
                            <div className="text-lg font-bold text-[#10b981] mt-1">{t.kpiChisqConsistent}</div>
                        )}
                    </div>
                    <div className="mt-3 text-[10px]">
                        {results.validCount > 0 ? (
                            <div className="flex flex-col gap-1">
                                <div className="text-[#8e9cae]">{t.kpiChisqCalc} &chi;<sup>2</sup>: <strong className="text-white font-mono">{results.chiSquare.toFixed(2)}</strong></div>
                                <div className="text-[#8e9cae]">{t.kpiChisqCrit} &chi;<sup>2</sup><sub>0.05, 8</sub>: <strong className="text-white font-mono">{results.chiSquareCritical}</strong></div>
                                <p className="text-[#8e9cae] mt-1 text-[9px] leading-relaxed">
                                    {results.isSignificant 
                                        ? t.kpiChisqRejected
                                        : t.kpiChisqAccepted
                                    }
                                </p>
                            </div>
                        ) : (
                            <p className="text-[#8e9cae]">{t.kpiChisqEmpty}</p>
                        )}
                    </div>
                </div>
            </section>

            {/* Main Workspace Grid: Visualization & Upload */}
            <main className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Left: Interactive Comparison Chart */}
                <section className="bg-[#0d1222] border border-white/5 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:border-white/12 transition-colors duration-300 lg:col-span-2 flex flex-col">
                    <div className="flex justify-between items-center mb-5">
                        <span className="text-base font-bold text-white">{t.chartTitle}</span>
                        <div className="flex gap-4 text-[10px] font-semibold text-[#8e9cae]">
                            <div className="flex items-center gap-1.5">
                               <span className="w-2.5 h-2.5 rounded bg-gradient-to-t from-emerald-500 to-emerald-400"></span>
                                <span>{t.chartTheoretical}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded bg-gradient-to-t from-violet-600 to-fuchsia-400"></span>
                                <span>{t.chartObserved}</span>
                            </div>
                        </div>
                    </div>
                    
                    {/* Main comparison bar chart container */}
                    <div className="flex-grow min-h-[320px] relative mt-4">
                        <Chart digitsBreakdown={results.digitsBreakdown} t={t} />
                    </div>
                </section>

                {/* Right Column: Uploader & Active Dataset Explorer */}
                <div className="flex flex-col gap-6">
                    {/* Uploader Card */}
                    <section className="bg-[#0d1222] border border-white/5 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:border-white/12 transition-colors duration-300 flex flex-col">
                        <Uploader onDataExtracted={handleCustomDataExtracted} t={t} />
                    </section>

                    {/* Dataset Explorer Card */}
                    <section className="bg-[#0d1222] border border-white/5 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:border-white/12 transition-colors duration-300 flex flex-col">
                        <h3 className="text-base font-bold text-white mb-2 flex justify-between items-center">
                            <span>{t.explorerTitle}</span>
                            <span className="text-[10px] bg-[#6366f1]/10 text-indigo-400 border border-indigo-500/20 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                                {t.explorerBadge}
                            </span>
                        </h3>
                        <p className="text-[11px] text-[#8e9cae] mb-4">
                            {currentNumbers.length > 0 ? (
                                <>{t.explorerDesc(Math.min(120, currentNumbers.length), currentNumbers.length.toLocaleString())}</>
                            ) : (
                                t.explorerDescEmpty
                            )}
                        </p>
                        <div className="max-h-[160px] overflow-y-auto flex flex-wrap gap-1.5 p-3.5 bg-black/25 rounded-xl border border-white/5 font-mono text-xs text-[#8e9cae]">
                            {currentNumbers.length > 0 ? (
                                currentNumbers.slice(0, 120).map((num, idx) => {
                                    return (
                                        <span 
                                            key={idx} 
                                            className="px-2 py-0.5 bg-white/3 border border-white/5 rounded text-white text-[10px] font-mono hover:border-[#6366f1] hover:text-[#6366f1] transition-all duration-105 cursor-help"
                                            title={`${t.explorerHover} ${num}`}
                                        >
                                            {typeof num === 'number' && !Number.isInteger(num) ? num.toFixed(3) : num}
                                        </span>
                                    );
                                })
                            ) : (
                                <div className="text-center w-full py-4 text-[#8e9cae]/30 italic">
                                    {t.explorerEmpty}
                                </div>
                            )}
                        </div>
                    </section>
                </div>
            </main>

            {/* Secondary Grid: Raw Table & Mathematical Explanations */}
            <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Left: Table Analysis */}
                <div className="bg-[#0d1222] border border-white/5 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:border-white/12 transition-colors duration-300 lg:col-span-3 overflow-x-auto">
                    <h3 className="text-base font-bold text-white mb-5">{t.tableTitle}</h3>
                    <Table digitsBreakdown={results.digitsBreakdown} t={t} />
                </div>

                {/* Right: Benford's Law Educational Panel */}
                <div className="bg-[#0d1222] border border-white/5 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:border-white/12 transition-colors duration-300 lg:col-span-2">
                    <h3 className="text-base font-bold text-white mb-5">{t.infoTitle}</h3>
                    <div className="flex flex-col gap-4 text-xs leading-relaxed text-[#8e9cae]">
                        <p>{t.infoP1}</p>
                        <p>{t.infoP2}</p>
                        <div className="bg-black/20 border border-white/5 rounded-xl py-3 px-4 text-center font-mono text-[#f3f4f6] text-sm select-all">
                            P(d) = log<sub>10</sub>( 1 + 1/d )
                        </div>
                        <p>
                            <strong>{t.infoInterpretation}</strong><br />
                            {t.infoInterpretationBody}
                        </p>
                        <p className="font-bold text-white mt-1">{t.infoAppsTitle}</p>
                        <ul className="flex flex-col gap-2.5">
                            <li className="flex items-start gap-2">
                                <span className="text-[#6366f1] font-bold">✦</span>
                                <span>{t.infoApp1}</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-[#6366f1] font-bold">✦</span>
                                <span>{t.infoApp2}</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-[#6366f1] font-bold">✦</span>
                                <span>{t.infoApp3}</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
}
