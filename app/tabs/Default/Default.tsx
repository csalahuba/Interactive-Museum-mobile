import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { FlatList } from 'react-native';
import { Button, Text, View } from 'tamagui';
import color from '../../../src/design/tokens/color';

const objects = [
  { id: '1', title: 'kard', detail: 'asdfghjkl' },
  { id: '2', title: 'csontváz', detail: 'qwertyuiop' },
  { id: '3', title: 'váza', detail: 'zxcvbnm' },
  { id: '4', title: 'pergamen tekercs', detail: 'mnbvcxz' },
];

export default function Default() {
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <View>
      <FlatList
        data={objects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <Text>{item.title}</Text>
            <Button backgroundColor={color.light.buttonPrimary} onPress={() => router.push('/tabs/Default/DefaultDetails/DefaultDetails')}>{t('default.More')}</Button>
          </View>
        )} />
      <Button backgroundColor={color.light.buttonPrimary} onPress={() => router.push('/')} >{t('default.Back')}</Button>
    </View>
  );
}
