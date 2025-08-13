export class KalmanFilter {
    private R: number;
    private Q: number;
    private A: number;
    private B: number;
    private C: number;

    private cov: number = NaN;
    private x: number = NaN;

    constructor({ R = 1, Q = 1, A = 1, B = 0, C = 1 } = {}) {
        this.R = R;
        this.Q = Q;
        this.A = A;
        this.B = B;
        this.C = C;
    }

    public filter(z: number, u: number = 0): number {
        if (isNaN(this.x)) {
            this.x = (1 / this.C) * z;
            this.cov = (1 / this.C) * this.R * (1 / this.C);
        } else {
            const predX = this.A * this.x + this.B * u;
            const predCov = this.A * this.cov * this.A + this.Q;
            const K = predCov * this.C / (this.C * predCov * this.C + this.R);

            this.x = predX + K * (z - this.C * predX);
            this.cov = (1 - K * this.C) * predCov;
        }

        return this.x;
    }

    public lastMeasurement(): number {
        return this.x;
    }

    public reset() {
        this.x = NaN;
        this.cov = NaN;
    }
}
