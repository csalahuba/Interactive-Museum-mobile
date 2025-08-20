import color from '../tokens/color';

type Theme = {
    primary: string;
    secondary: string;
    button: string;
    button_inactive: string,
    tab_active: string;
    tab_inactive: string;
    text: string;
    border: string;
    map_components: string;
    video_background: string;
};

const themes: Record<'light' | 'dark', Theme> = {
    light: {
        primary: color.primary,
        secondary: color.secondary,
        button: color.button,
        button_inactive: color.button_inactive,
        tab_active: color.tab_active,
        tab_inactive: color.tab_inactive,
        text: color.text,
        border: color.border,
        map_components: color.map_components,
        video_background: color.video_background
    },
    dark: {
        primary: '#1A1A14',
        secondary: '#2B2A20',
        button: '#8E825A',
        button_inactive: '#8E825AAA',
        tab_active: '#8E825A',
        tab_inactive: '#2B2A20',
        text: '#FFFFE7',
        border: '#FFFFE7',
        map_components: '#8E825ADD',
        video_background: '#000000'
    },
};

export default themes;