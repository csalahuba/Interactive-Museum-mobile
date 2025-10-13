export class HeadingKalman {
    private R_measure: number;
    private Q_angle: number;
    private Q_bias: number;
    private angle: number = NaN;
    private bias: number = 0;
    private P = [
        [0, 0],
        [0, 0]
    ];


    constructor({ R_measure = 4, Q_angle = 0.005, Q_bias = 0.001 } = {}) {
        this.R_measure = R_measure;
        this.Q_angle = Q_angle;
        this.Q_bias = Q_bias;
    }

    private angleDiff(a: number, b: number) {
        let d = a - b;
        while (d < -180) d += 360;
        while (d > 180) d -= 360;
        return d;
    }

    public predict(gyroZ_rad: number, dt: number) {
        if (isNaN(this.angle)) {
            return;
        }

        const rate = (gyroZ_rad * 180) / Math.PI - this.bias;

        this.angle = (this.angle + rate * dt + 360) % 360;

        const P00 = this.P[0][0];
        const P01 = this.P[0][1];
        const P10 = this.P[1][0];
        const P11 = this.P[1][1];

        this.P[0][0] = P00 + dt * (dt * P11 - P01 - P10 + this.Q_angle);
        this.P[0][1] = P01 - dt * P11;
        this.P[1][0] = P10 - dt * P11;
        this.P[1][1] = P11 + this.Q_bias * dt;
    }

    public update(measuredAngle: number) {
        if (isNaN(this.angle)) {
            this.angle = measuredAngle;
            this.P = [
                [1, 0],
                [0, 1]
            ];
            return this.angle;
        }

        const y = this.angleDiff(measuredAngle, this.angle);
        const S = this.P[0][0] + this.R_measure;
        const K0 = this.P[0][0] / S;
        const K1 = this.P[1][0] / S;

        this.angle += K0 * y;
        this.bias += K1 * y;

        const P00 = this.P[0][0];
        const P01 = this.P[0][1];
        const P10 = this.P[1][0];
        const P11 = this.P[1][1];

        this.P[0][0] = (1 - K0) * P00;
        this.P[0][1] = (1 - K0) * P01;
        this.P[1][0] = P10 - K1 * P00;
        this.P[1][1] = P11 - K1 * P01;

        this.angle = (this.angle + 360) % 360;
        return this.angle;
    }

    public getHeading() {
        return this.angle;
    }

    public reset() {
        this.angle = NaN;
        this.bias = 0;
        this.P = [
            [0, 0],
            [0, 0],
        ];
    }
}
