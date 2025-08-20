import artifactListStyle from '@/src/design/styles/artifactListStyle';
import themes from '@/src/design/themes/themes';
import spacing from '@/src/design/tokens/spacing';
import { SearchProvider, useSearch } from '@/src/provider/SearchProvider';
import { Ionicons } from '@expo/vector-icons';
import { router, Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native';
import { Input } from 'tamagui';

function DefaultHeader() {
  const { search, setSearch } = useSearch();

  return (
    <>
      <TouchableOpacity style={artifactListStyle.header} onPress={() => router.push('/ChoseMode')}>
        <Ionicons name='arrow-back' size={24} color={themes.light.text} />
      </TouchableOpacity>
      <Input
        value={search}
        onChangeText={setSearch}
        placeholder='Search'
        placeholderTextColor={themes.light.text}
        backgroundColor={themes.light.primary}
        borderRadius={spacing.radius.m}
        width={320}
        height={39}
        color={themes.light.text}
      />
    </>
  );
}

export default function DefaultLayout() {
  const { t } = useTranslation();

  return (
    <SearchProvider>
      <Stack screenOptions={{ headerStyle: { backgroundColor: themes.light.secondary }, contentStyle: { backgroundColor: themes.light.primary } }}>
        <Stack.Screen name='ArtifactList' options={{
          headerTitle: () => (
            <DefaultHeader></DefaultHeader>
          ),
          headerTitleAlign: 'center',
          headerShown: true,
        }} />
        <Stack.Screen name='DefaultDetails' options={{ title: t('defaultDetails.DefaultDetails'), headerBackTitle: t('default.Back') }} />
      </Stack>
    </SearchProvider>
  );
}