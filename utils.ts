export function getDigit(num: number, place: number): number {
    return Math.floor(Math.abs(num) / Math.pow(10, place)) % 10;
}

export function getDigitPlace(d: number): string {
    if (d === 0) return "ones";
    if (d === 1) return "tens";
    if (d === 2) return "hundreds";
    if (d === 3) return "thousands";
    return `10^${d}`;
}

export function formatNumber(num: number, pass: number, maxDigitsInArray: number): string {
    const s = num.toString();
    if (pass < 0) {
        return s;
    }

    const paddedStr = s.padStart(maxDigitsInArray, '0');
    const digitIndex = paddedStr.length - 1 - pass;

    if (digitIndex < 0 || digitIndex >= paddedStr.length) {
        return paddedStr;
    }

    return (
        paddedStr.substring(0, digitIndex) +
        `<span class="digit-highlight">${paddedStr[digitIndex]}</span>` +
        paddedStr.substring(digitIndex + 1)
    );
}
