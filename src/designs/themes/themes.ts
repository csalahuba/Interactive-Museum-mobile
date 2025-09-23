import { colorDark, colorLight } from '../tokens/color';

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
        ...colorLight
    },
    dark: {
        ...colorDark
    },
};

export default themes;