"use client";

import React, { useRef, useState } from 'react';
import { TranslationDict } from '../core/translations';

interface UploaderProps {
    onDataExtracted: (numbers: number[], sourceName: string) => void;
    t: TranslationDict;
}

const NUMBER_EXTRACTION_REGEX = /[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/g;

export const Uploader: React.FC<UploaderProps> = ({ onDataExtracted, t }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragOver, setIsDragOver] = useState(false);
    const [pastedText, setPastedText] = useState('');
    const [showGuide, setShowGuide] = useState(false);

    /**
     * Extracts numbers from a raw string.
     */
    const extractNumbers = (text: string): number[] => {
        if (!text) return [];
        const matches = text.match(NUMBER_EXTRACTION_REGEX);
        if (!matches) return [];
        return matches
            .map(Number)
            .filter(num => !isNaN(num));
    };

    /**
     * Triggers file browser selection.
     */
    const handleDropzoneClick = () => {
        fileInputRef.current?.click();
    };

    /**
     * Handles file input change.
     */
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            processFile(file);
        }
    };

    /**
     * File Reading & Extracting Logic.
     */
    const processFile = (file: File) => {
        const reader = new FileReader();

        reader.onload = (event) => {
            const text = event.target?.result as string;
            if (!text) return;
            const numbers = extractNumbers(text);
            if (numbers.length > 0) {
                onDataExtracted(numbers, `${file.name} (${numbers.toLocaleString()} values)`);
            } else {
                alert(`No valid numeric values were extracted from "${file.name}". Please ensure it contains numbers.`);
            }
        };

        reader.onerror = () => {
            alert('An error occurred while reading the file.');
        };

        reader.readAsText(file);
    };

    // --- Drag and Drop Handlers ---
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);

        const file = e.dataTransfer.files?.[0];
        if (file) {
            processFile(file);
        }
    };

    // --- Text Paste Analysis Handler ---
    const handleAnalyzePaste = () => {
        const numbers = extractNumbers(pastedText);
        if (numbers.length > 0) {
            onDataExtracted(numbers, `Pasted Text (${numbers.length.toLocaleString()} values)`);
        } else {
            alert('No numeric values found in the input box. Please enter numbers or text containing numbers.');
        }
    };

    return (
        <div className="flex flex-col h-full justify-between">
            <div className="flex flex-col">
                <h3 className="text-lg font-bold text-white mb-5 flex justify-between items-center">
                    <span>{t.uploaderTitle}</span>
                    <button 
                        onClick={() => setShowGuide(!showGuide)}
                        className="text-[10px] text-indigo-400 font-extrabold hover:text-indigo-300 transition-all uppercase tracking-wider bg-[#6366f1]/5 hover:bg-[#6366f1]/10 border border-indigo-500/10 hover:border-indigo-500/20 px-3 py-1.5 rounded-full cursor-pointer select-none"
                    >
                        {showGuide ? t.guideButtonHide : t.guideButtonShow}
                    </button>
                </h3>

                {showGuide && (
                    <div className="mb-5 p-3.5 bg-[#6366f1]/5 border border-indigo-500/10 rounded-xl text-[11px] leading-relaxed text-[#8e9cae] flex flex-col gap-2 transition-all duration-300 shadow-inner text-start">
                        <p className="font-semibold text-white text-[11.5px] border-b border-white/5 pb-1">{t.guideHeader}</p>
                        <ul className="flex flex-col gap-2 pl-0 list-none">
                            <li className="flex items-start gap-1.5">
                                <span className="text-indigo-400 font-bold">📊</span>
                                <span>{t.guideCsv}</span>
                            </li>
                            <li className="flex items-start gap-1.5">
                                <span className="text-indigo-400 font-bold">📂</span>
                                <span>{t.guideTxt}</span>
                            </li>
                            <li className="flex items-start gap-1.5">
                                <span className="text-indigo-400 font-bold">💻</span>
                                <span>{t.guideJson}</span>
                            </li>
                            <li className="flex items-start gap-1.5">
                                <span className="text-indigo-400 font-bold">📰</span>
                                <span>{t.guideLedger}</span>
                            </li>
                        </ul>
                    </div>
                )}
                
                {/* File Drag Zone */}
                <div 
                    className={`border-2 border-dashed rounded-xl py-9 px-5 text-center cursor-pointer transition-all duration-300 flex flex-col items-center select-none group ${
                        isDragOver 
                            ? 'border-[#6366f1] bg-[#6366f1]/5 shadow-[0_0_20px_rgba(99,102,241,0.1)]' 
                            : 'border-white/10 hover:border-[#6366f1] hover:bg-[#6366f1]/3'
                    }`}
                    onClick={handleDropzoneClick}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    title="Click or Drag file here"
                >
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center mb-3 transition-colors duration-300 ${
                        isDragOver
                            ? 'bg-[#6366f1]/10 text-[#6366f1]'
                            : 'bg-white/3 text-[#8e9cae] group-hover:bg-[#6366f1]/10 group-hover:text-[#6366f1]'
                    }`}>
                        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>
                    <h4 className="text-sm font-semibold text-white mb-1">{t.uploaderDragH4}</h4>
                    <p className="text-[11px] text-[#8e9cae]">{t.uploaderDragP}</p>
                    
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        style={{ display: 'none' }} 
                        accept=".csv,.txt,.json" 
                    />
                </div>
                
                {/* Visual OR Separator */}
                <div className="flex items-center text-center text-[10px] font-extrabold tracking-widest text-[#8e9cae] my-5 uppercase before:content-[''] before:flex-1 before:border-b before:border-white/5 before:mr-3 after:content-[''] after:flex-1 after:border-b after:border-white/5 after:ml-3">
                    {t.uploaderOr}
                </div>
                
                {/* Text Area Paste Box */}
                <div className="flex flex-col gap-3">
                    <textarea 
                        value={pastedText}
                        onChange={(e) => setPastedText(e.target.value)}
                        className="bg-black/20 border border-white/5 focus:border-[#6366f1]/40 rounded-xl text-[#f3f4f6] p-3 text-xs w-full h-[110px] resize-none outline-none transition-colors duration-200 placeholder:text-[#8e9cae]/30 text-start"
                        placeholder={t.uploaderPlaceholder}
                    />
                    <button 
                        onClick={handleAnalyzePaste}
                        className="w-full bg-[#6366f1] text-white px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer flex items-center justify-center gap-2 hover:bg-[#6366f1]/90 shadow-[0_4px_20px_rgba(99,102,241,0.2)] hover:shadow-[0_4px_25px_rgba(99,102,241,0.35)] transition-all duration-300"
                    >
                        {t.uploaderButton}
                    </button>
                </div>
            </div>
        </div>
    );
};
