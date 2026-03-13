/**
 * Calculates the Luhn check digit for a given string of digits.
 * @param partialImei The first 14 digits of the IMEI.
 * @returns The calculated check digit (0-9).
 */
export function calculateLuhnCheckDigit(partialImei: string): number {
    const digits = partialImei.split('').map(Number);
    let sum = 0;
    let isSecond = true;

    // Iterate valid digits from right to left
    for (let i = digits.length - 1; i >= 0; i--) {
        let d = digits[i];
        if (isSecond) {
            d = d * 2;
            if (d > 9) d -= 9;
        }
        sum += d;
        isSecond = !isSecond;
    }

    return (sum * 9) % 10;
}

/**
 * Validates a full 15-digit IMEI using the Luhn algorithm.
 * @param imei The full 15-digit IMEI string.
 * @returns True if valid, false otherwise.
 */
export function isValidIMEI(imei: string): boolean {
    if (!/^\d{15}$/.test(imei)) return false;

    const checkDigit = Number(imei.slice(-1));
    const calculated = calculateLuhnCheckDigit(imei.slice(0, 14));

    return checkDigit === calculated;
}
