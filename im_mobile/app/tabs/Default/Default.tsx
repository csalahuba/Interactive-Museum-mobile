import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Button, FlatList, Text, View } from "react-native";

const objects = [
  { id: '1', title: 'kard', detail: 'asdfghjkl' },
  { id: '2', title: 'csontváz', detail: 'qwertyuiop' },
  { id: '3', title: 'váza', detail: 'zxcvbnm' },
  { id: '4', title: 'pergamen tekercs', detail: 'mnbvcxz' },
]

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
            <Button title={t('default.More')} onPress={() => router.push('/tabs/Default/DefaultDetails/DefaultDetails')}></Button>
          </View>
        )} />
      <View>
        <Button title={t('default.Back')} onPress={() => router.push('/')} />
      </View>
    </View>
  );
}
