import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { FlatList } from 'react-native';
import { View } from 'tamagui';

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
            <MyText>{item.title}</MyText>
            <MyButton title={t('default.More')} onPress={() => router.push('/tabs/Default/DefaultDetails')} />
          </View>
        )} />
      <MyButton title={t('default.Back')} onPress={() => router.push('/ChoseMode')} />
    </View>
  );
}
