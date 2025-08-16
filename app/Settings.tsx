import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import settingsScreenStyle from '@/src/designs/styles/settingsScreenStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import { useTranslation } from 'react-i18next';
import { View } from 'tamagui';
import i18n from '../src/i18n/Translation';


export default function Settings() {
    const { t } = useTranslation();
    const { mode, setMode } = useTheme();

    return (
        <View style={settingsScreenStyle().container}>
            <MyText>{t('settings.Settings')}</MyText>
            <MyButton title='HU' onPress={() => i18n.changeLanguage('hu')} />
            <MyButton title='RO' onPress={() => i18n.changeLanguage('ro')} />
            <MyButton title='EN' onPress={() => i18n.changeLanguage('en')} />

            <MyButton
                title={`Light ${mode === 'light' ? '(✓)' : ''}`}
                onPress={() => setMode('light')}
            />
            <MyButton
                title={`Dark ${mode === 'dark' ? '(✓)' : ''}`}
                onPress={() => setMode('dark')}
            />
            <MyButton
                title={`System ${mode === 'system' ? '(✓)' : ''}`}
                onPress={() => setMode('system')}
            />
        </View>
    );
}