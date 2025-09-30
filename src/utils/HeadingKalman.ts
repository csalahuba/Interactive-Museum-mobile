export class HeadingKalman {
    private R: number;
    private Q: number;
    private cov: number = NaN;
    private x: number = NaN;

    constructor({ R = 5, Q = 0.01 } = {}) {
        this.R = R;
        this.Q = Q;
    }

    public predict(gyroZ: number, dt: number) {
        if (isNaN(this.x)) {
            return;
        }

        const deltaDeg = (gyroZ * dt * 180) / Math.PI;

        this.x = (this.x + deltaDeg + 360) % 360;

        this.cov = this.cov + this.Q;
    }

    public update(measuredAngle: number) {
        if (isNaN(this.x)) {
            this.x = measuredAngle;
            this.cov = 1;
            return this.x;
        }

        const K = this.cov / (this.cov + this.R);
        this.x = this.x + K * (measuredAngle - this.x);
        this.cov = (1 - K) * this.cov;

        this.x = (this.x + 360) % 360;
        return this.x;
    }

    public getHeading() {
        return this.x;
    }

    public reset() {
        this.x = NaN;
        this.cov = NaN;
    }
}
