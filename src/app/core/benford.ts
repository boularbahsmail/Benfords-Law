/**
 * Core mathematical engine for Benford's Law analysis in TypeScript.
 */

// Theoretical Benford distribution percentages for first digits (1 to 9)
// P(d) = log10(1 + 1/d)
export const BENFORD_DISTRIBUTION: Record<number, number> = {
    1: Math.log10(1 + 1/1), // ~0.3010
    2: Math.log10(1 + 1/2), // ~0.1761
    3: Math.log10(1 + 1/3), // ~0.1249
    4: Math.log10(1 + 1/4), // ~0.0969
    5: Math.log10(1 + 1/5), // ~0.0792
    6: Math.log10(1 + 1/6), // ~0.0669
    7: Math.log10(1 + 1/7), // ~0.0580
    8: Math.log10(1 + 1/8), // ~0.0512
    9: Math.log10(1 + 1/9)  // ~0.0458
};

export interface DigitAnalysis {
    digit: number;
    observedCount: number;
    observedPct: number;
    expectedCount: number;
    expectedPct: number;
    deviationPct: number;
    absoluteDev: number;
}

export interface DatasetAnalysisResults {
    validCount: number;
    invalidCount: number;
    digitsBreakdown: Record<number, DigitAnalysis>;
    aad: number;
    conformityScore: number;
    conformityLevel: string;
    statusClass: string;
    chiSquare: number;
    chiSquareCritical: number;
    isSignificant: boolean;
}

/**
 * Extracts the first significant digit (1-9) of a number or numeric string.
 * Ignores minus signs, leading zeros, decimals, and non-digit prefix characters.
 * Returns null if no valid digit 1-9 is found.
 */
export function getFirstSignificantDigit(value: any): number | null {
    if (value === null || value === undefined) return null;
    const str = String(value).trim();
    // Regex finds the first character between '1' and '9'
    const match = str.match(/[1-9]/);
    return match ? parseInt(match[0], 10) : null;
}

/**
 * Analyzes a dataset against Benford's Law.
 * Calculates frequencies, expected distributions, absolute deviations, AAD, and Chi-Square.
 */
export function analyzeDataset(dataset: Array<number | string>): DatasetAnalysisResults {
    const defaultResults: DatasetAnalysisResults = {
        validCount: 0,
        invalidCount: 0,
        digitsBreakdown: {},
        aad: 0,
        conformityScore: 0,
        conformityLevel: 'No Data',
        statusClass: 'status-danger',
        chiSquare: 0,
        chiSquareCritical: 15.51,
        isSignificant: false
    };

    if (!Array.isArray(dataset) || dataset.length === 0) {
        return defaultResults;
    }

    // Extract first digits
    let validCount = 0;
    let invalidCount = 0;
    const digitCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };

    for (let i = 0; i < dataset.length; i++) {
        const digit = getFirstSignificantDigit(dataset[i]);
        if (digit !== null) {
            digitCounts[digit]++;
            validCount++;
        } else {
            invalidCount++;
        }
    }

    if (validCount === 0) {
        return {
            ...defaultResults,
            invalidCount
        };
    }

    const digitsBreakdown: Record<number, DigitAnalysis> = {};
    let sumAbsoluteDeviations = 0;
    let chiSquareSum = 0;

    for (let d = 1; d <= 9; d++) {
        const observedCount = digitCounts[d] || 0;
        const observedPct = observedCount / validCount;
        const expectedPct = BENFORD_DISTRIBUTION[d];
        const expectedCount = validCount * expectedPct;

        const absoluteDev = Math.abs(observedPct - expectedPct);
        sumAbsoluteDeviations += absoluteDev;

        // Chi-Square term: (ObservedCount - ExpectedCount)^2 / ExpectedCount
        const chiSquareTerm = expectedCount > 0 
            ? Math.pow(observedCount - expectedCount, 2) / expectedCount
            : 0;
        chiSquareSum += chiSquareTerm;

        digitsBreakdown[d] = {
            digit: d,
            observedCount,
            observedPct,
            expectedCount,
            expectedPct,
            deviationPct: observedPct - expectedPct,
            absoluteDev
        };
    }

    // Average Absolute Deviation (AAD)
    const aad = sumAbsoluteDeviations / 9;

    // Conformance Level determination based on AAD thresholds (Drake and Nigrini guidelines)
    let conformityLevel = 'Non-conforming';
    let statusClass = 'status-danger';
    
    if (aad < 0.006) {
        conformityLevel = 'Excellent Conformance';
        statusClass = 'status-success';
    } else if (aad < 0.012) {
        conformityLevel = 'Good Conformance';
        statusClass = 'status-success';
    } else if (aad < 0.015) {
        conformityLevel = 'Marginal Conformance';
        statusClass = 'status-warning';
    }

    // Conformity Score out of 100
    // Maps AAD [0, 0.025] -> Score [100, 0]
    const conformityScore = Math.max(0, Math.min(100, Math.round(100 * (1 - (aad / 0.025)))));

    // Chi-Square analysis for 8 degrees of freedom at alpha = 0.05
    const chiSquareCritical = 15.51;
    const isSignificant = chiSquareSum >= chiSquareCritical;

    return {
        validCount,
        invalidCount,
        digitsBreakdown,
        aad,
        conformityScore,
        conformityLevel,
        statusClass,
        chiSquare: chiSquareSum,
        chiSquareCritical,
        isSignificant
    };
}
