import artifactListStyle from '@/src/designs/styles/artifactListStyle';
import spacing from '@/src/designs/tokens/spacing';
import { SearchProvider, useSearch } from '@/src/providers/SearchProvider';
import { useTheme } from '@/src/providers/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { router, Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native';
import { Input } from 'tamagui';

function DefaultHeader() {
  const { t } = useTranslation();
  const { search, setSearch } = useSearch();
  const { theme } = useTheme();

  return (
    <>
      <TouchableOpacity style={artifactListStyle(theme).header} onPress={() => router.push('/ChoseMode')}>
        <Ionicons name='arrow-back' size={24} color={theme.text.val} />
      </TouchableOpacity>
      <Input
        value={search}
        onChangeText={setSearch}
        placeholder={t('artifactList.Search')}
        placeholderTextColor={theme.text.val}
        backgroundColor={theme.primary.val}
        borderRadius={spacing.radius.m}
        width={280}
        height={39}
        color={theme.text.val}
        marginRight={40}
      />
    </>
  );
}

export default function DefaultLayout() {
  const { t } = useTranslation();
  const { theme } = useTheme();


  return (
    <SearchProvider>
      <Stack screenOptions={{ headerStyle: { backgroundColor: theme.secondary.val }, contentStyle: { backgroundColor: theme.primary.val } }}>
        <Stack.Screen name='ArtifactList' options={{
          headerTitle: () => (
            <DefaultHeader></DefaultHeader>
          ),
          headerTitleAlign: 'center',
          headerShown: true,
        }} />
        <Stack.Screen name='DefaultDetails' options={{ title: t('defaultDetails.DefaultDetails'), headerTintColor: theme.text.val }} />
      </Stack>
    </SearchProvider>
  );
}