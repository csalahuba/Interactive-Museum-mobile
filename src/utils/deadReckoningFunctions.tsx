export function createBandPassFilter(sampleRate: number, lowCut: number, highCut: number) {
    let lowPass = 0;
    let highPass = 0;
    let prevLow = 0;

    const dt = 1 / sampleRate;
    const RC_low = 1 / (2 * Math.PI * highCut);
    const RC_high = 1 / (2 * Math.PI * lowCut);

    const alphaLow = dt / (RC_low + dt);
    const alphaHigh = RC_high / (RC_high + dt);

    return function filter(x: number) {
        lowPass = lowPass + alphaLow * (x - lowPass);
        highPass = alphaHigh * (highPass + lowPass - prevLow);
        prevLow = lowPass;
        return highPass;
    };
}

export function toMag(acc: { x: number, y: number, z: number }) {
    return Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);
}

export default { toMag, createBandPassFilter };