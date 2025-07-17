import { useRouter } from "expo-router";
import { useTranslation } from 'react-i18next';
import { Button, View } from "react-native";

export default function Home() {
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <View>
      <Button title={t('home_screen.Default')} onPress={() => router.push('/tabs/Default/Default')} />
      <Button title={t('home_screen.Interactive')} onPress={() => router.push('/tabs/Interactive/StreetMap')} />
      <Button title={t('home_screen.Settings')} onPress={() => router.push('/Settings')} />
    </View>
  );
}