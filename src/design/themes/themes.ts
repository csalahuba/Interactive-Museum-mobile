import color from "../tokens/color";

const themes = {
    light: {
        primary: color.primary,
        secondary: color.secondary,
        button: color.button,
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
        tab_active: '#8E825A',
        tab_inactive: '#2B2A20',
        text: '#FFFFE7',
        border: '#FFFFE7',
    },
};

export default themes;