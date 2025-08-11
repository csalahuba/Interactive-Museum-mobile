import { createFont } from "tamagui";

const typography = createFont({
    family: 'Spartan, sans-serif',
    size: {
        s: 12,
        m: 16,
        l: 20,
        xl: 24,
        xxl: 44,
        true: 16,
    },
    weight: {
        regular: '400',
        bold: '700',
    },
    lineHeight: {
        s: 16,
        m: 24,
        l: 28,
        xl: 32,
        xxl: 44,
        true: 16,
    },
});

export default typography;