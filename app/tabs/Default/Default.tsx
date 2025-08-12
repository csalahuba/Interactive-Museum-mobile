import { getArtifacts } from '@/src/api/services/artifactService';
import MyButton from '@/src/components/MyButton';
import themes from '@/src/design/themes/themes';
import { SearchProvider, useSearch } from '@/src/provider/SearchProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Toast from 'react-native-simple-toast';
import { Text, View } from 'tamagui';

const MUSEUM_KEY = 'chosen-museum';


export default function Default() {
  const router = useRouter();
  const { t } = useTranslation();
  const [museum, setMuseum] = useState<any>(null);
  const [artifacts, setArtifacts] = useState<any>(null);
  const { search } = useSearch();

  useEffect(() => {
    AsyncStorage.getItem(MUSEUM_KEY)
      .then((mus) => {
        if (mus)
          setMuseum(JSON.parse(mus));
      })
      .catch((e) => {
        console.error('Can\'t load museum:', e);
      });
  }, []);

  useEffect(() => {
    if (museum !== null) {
      getArtifacts(museum)
        .then((response) => {
          setArtifacts(response);
          console.log(JSON.stringify(response.data));
        })
        .catch(() => {
          setArtifacts([]);
          Toast.show("Can't load artifacts!", Toast.LONG);
        });
    }
  }, []);

  return (
    <SearchProvider>
      <View>
        <Text style={{ color: themes.light.text }}>{search}</Text>
        <MyButton title={t('default.Back')} onPress={() => router.push('/ChoseMode')} />
      </View>
    </SearchProvider>
  );
}
