import { shorthands } from '@tamagui/shorthands';
import { createTamagui, createTokens } from 'tamagui';
import themes from './themes/themes';
import color from './tokens/color';
import spacing from './tokens/spacing';
import typography from './tokens/typography';

const tokens = createTokens({
    ...spacing,
    color,
});

const config = createTamagui({
    tokens,
    themes,
    fonts: {
        heading: typography,
        body: typography,
    },
    shorthands,
    defaultFont: 'body',
    media: {
        xs: { maxWidth: 660 },
        sm: { maxWidth: 800 },
        md: { maxWidth: 1020 },
        lg: { maxWidth: 1280 },
        xl: { maxWidth: 1440 },
    },
});

export type AppConfig = typeof config;
declare module 'tamagui' {
    interface TamaguiCustomConfig extends AppConfig { }
};

export default config;