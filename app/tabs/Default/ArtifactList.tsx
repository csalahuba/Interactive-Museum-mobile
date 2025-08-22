import { getArtifacts } from '@/src/api/services/artifactService';
import { ArtifactDtoOut } from '@/src/api/types';
import MyCard from '@/src/components/MyCard';
import MyText from '@/src/components/MyText';
import artifactListStyle from '@/src/designs/styles/artifactListStyle';
import { SearchProvider, useSearch } from '@/src/providers/SearchProvider';
import { useTheme } from '@/src/providers/ThemeProvider';
import { getArtifactNameText } from '@/src/utils/artifactFunctions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Toast from 'react-native-simple-toast';
import { ScrollView, View } from 'tamagui';

const MUSEUM_KEY = 'chosen-museum';
const ARTIFACT_KEY = 'artifact';

export default function ArtifactList() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const [museum, setMuseum] = useState<{ id: number, roomNumbers: Array<number> } | null>(null);
  const [artifacts, setArtifacts] = useState<ArtifactDtoOut[]>([]);
  const [isLoading, setLoad] = useState(true);
  const [selectedFloor, setSelectedFloor] = useState<number>();
  const { search } = useSearch();
  const { theme } = useTheme();

  const lang = i18n.language.toUpperCase();

  useEffect(() => {
    AsyncStorage.getItem(MUSEUM_KEY)
      .then((mus) => {
        if (mus)
          setMuseum(JSON.parse(mus));
        setLoad(false);
      })
      .catch((e) => {
        console.error('Can\'t load museum:', e);
      });
  }, []);

  useEffect(() => {
    if (museum != null) {
      getArtifacts(museum.id, undefined, undefined, search, selectedFloor)
        .then((response) => {
          if (search !== '') {
            const filteredArtifacts = response.data.filter((artifact: any) => {
              const text = getArtifactNameText(artifact, lang)
              return text.toLowerCase().includes(search.toLowerCase().trim());
            });
            setArtifacts(filteredArtifacts);
            console.log(artifacts)
          }
          else {
            setArtifacts(response.data);
          }
        })
        .catch(() => {
          setArtifacts([]);
          Toast.show('Can\'t load artifacts!', Toast.LONG);
        });
    }
  }, [isLoading, search, selectedFloor]);

  const options = useMemo(() => {
    if (!museum) return [];
    return Array.from({ length: museum?.roomNumbers.length }, (_, i) => i + 1);
  }, [museum]);

  return (
    <SearchProvider>
      <ScrollView>
        <View style={artifactListStyle(theme).pickerContainerBig}>
          <MyText>{t('artifactList.Floor')}</MyText>
          <View style={artifactListStyle(theme).pickerContainerSmall}>
            <Picker
              selectedValue={selectedFloor}
              onValueChange={(itemValue) => setSelectedFloor(itemValue)}
              style={artifactListStyle(theme).picker}
            >
              <Picker.Item label={t('artifactList.AllFloors')} value="" />
              {options.map((floor) => (
                <Picker.Item key={floor} label={t('artifactList.Floors') + ` ${floor}`} value={floor.toString()} />
              ))}
            </Picker>
          </View>
        </View>
        <View style={artifactListStyle(theme).container}>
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
