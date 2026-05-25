/**
 * Data generators for testing Benford's Law in TypeScript.
 */

/**
 * Generates a dataset of a specified size following a Uniform distribution of first digits.
 * Every leading digit (1-9) will occur with approximately equal probability (~11.1%).
 * 
 * @param size - Number of data points to generate.
 * @returns Uniformly distributed numbers.
 */
export function generateUniformData(size: number): number[] {
    const data: number[] = [];
    for (let i = 0; i < size; i++) {
        // Generates integers between 1000 and 9999
        // The first digit is uniformly distributed from 1 to 9 (1000 each)
        const val = Math.floor(Math.random() * 9000) + 1000;
        data.push(val);
    }
    return data;
}

/**
 * Generates a dataset of a specified size following Benford's Law.
 * Uses a uniform distribution in the log-10 space, which naturally yields
 * numbers conforming perfectly to Benford's first-digit distribution.
 * 
 * @param size - Number of data points to generate.
 * @returns Benford-conforming numbers.
 */
export function generateBenfordData(size: number): number[] {
    const data: number[] = [];
    for (let i = 0; i < size; i++) {
        // Generate a random exponent uniformly between 0 and 5
        // This yields values ranging from 10^0 (1) to 10^5 (100,000)
        const exponent = Math.random() * 5;
        const val = Math.pow(10, exponent);
        data.push(val);
    }
    return data;
}
