import { getArtifacts } from '@/src/api/services/artifactService';
import { ArtifactDtoOut } from '@/src/api/types';
import MyCard from '@/src/components/MyCard';
import artifactListStyle from '@/src/design/styles/ArtifactListStyle';
import { SearchProvider, useSearch } from '@/src/provider/SearchProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import Toast from 'react-native-simple-toast';
import { ScrollView, View } from 'tamagui';

const MUSEUM_KEY = 'chosen-museum';
const ARTIFACT_KEY = 'artifact';

export default function ArtifactList() {
  const router = useRouter();
  const [museum, setMuseum] = useState<any>(null);
  const [artifacts, setArtifacts] = useState<ArtifactDtoOut[]>([]);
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
    if (museum != '') {
      getArtifacts(museum, undefined, undefined, search)
        .then((response) => {
          setArtifacts(response.data);
        })
        .catch(() => {
          setArtifacts([]);
          Toast.show('Can\'t load artifacts!', Toast.LONG);
        });
    }
  }, [search]);

  return (
    <SearchProvider>
      <ScrollView>
        <View style={artifactListStyle.container}>
          {artifacts ? artifacts.map((artifact: any, index: number) => (
            <MyCard
              key={index}
              artifact={artifact}
              onPress={async () => {
                router.push('/tabs/Default/DefaultDetails');
                await AsyncStorage.setItem(ARTIFACT_KEY, JSON.stringify(artifact.id));
              }} />
          )) : null}
        </View>
      </ScrollView>
    </SearchProvider>
  );
}
