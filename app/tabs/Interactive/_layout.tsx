/* eslint-disable react-native/no-inline-styles */
import MyText from '@/src/components/MyText';
import typography from '@/src/designs/tokens/typography';
import { useTheme } from '@/src/providers/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { Stack, router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';

export default function InteractiveLayout() {
  const { t } = useTranslation();
  const { theme } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.secondary.val },
        contentStyle: { backgroundColor: theme.primary.val },
        headerTitleStyle: { color: theme.text.val },
        headerTintColor: theme.text.val,
      }}
    >
      <Stack.Screen
        name="Questionnaire"
        options={{
          headerShown: true,
          headerTitle: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity
                style={{ marginRight: 10 }}
                onPress={() => router.push('/ChoseMode')}
              >
                <Ionicons name="arrow-back" size={24} color={theme.text.val} />
              </TouchableOpacity>
              <MyText
                title={true}
                style={{ fontSize: typography.size.l + 4, color: theme.text.val, marginBottom: 6 }}
              >
                {t('questionnaire.Questionnaire')}
              </MyText>
            </View>
          ),
        }}
      />
      <Stack.Screen
        name="IndoorMap/index"
        options={{
          headerShown: true,
          headerBackVisible: false,
          headerTitle: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity
                style={{ marginRight: 10 }}
                onPress={() => router.back()}
              >
                <Ionicons name="arrow-back" size={24} color={theme.text.val} />
              </TouchableOpacity>
              <MyText
                title={true}
                style={{ fontSize: typography.size.l + 4, color: theme.text.val }}
              >
                {t('indoorMap.IndoorMap')}
              </MyText>
            </View>
          ),
        }}
      />
    </Stack>
  );
}
