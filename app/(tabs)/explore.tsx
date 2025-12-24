import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';
import { getWeekWeather } from '@/services/weatherservice';
import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

interface ForecastItem {
  dt: number;
  main: {
    temp_min: number;
    temp_max: number;
  };
  weather: {
    main: string;
    description: string;
  }[];
}

export default function Tabdos() {
  const [data, setData] = useState<{ list: ForecastItem[] } | null>(null);

  useEffect(() => {
    getWeekWeather().then(setData);
  }, []);

  if (!data || !data.list) {
    return <ActivityIndicator style={{ marginTop: 50 }} />;
  }


  const dailyData = data.list.filter((_, index) => index % 8 === 0);

  return (
    <ParallaxScrollView
        headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
        headerImage={
            <Image
                source={require('@/assets/images/fondo2clima1.jpg')}
                style={styles.headerImage}
            />
        }
    >

      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={{ fontFamily: Fonts.rounded }}>
          Pronóstico semanal
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.container}>
        <FlatList
          data={dailyData}
          keyExtractor={(item) => item.dt.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.date}>
                {new Date(item.dt * 1000).toLocaleDateString('es-ES', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'short',
                })}
              </Text>
              <Text style={styles.temp}>
                {item.main.temp_max}° / {item.main.temp_min}°
              </Text>
              <Text style={styles.description}>{item.weather[0].description}</Text>
            </View>
          )}
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#a9e6fafb',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#1d827afb',
    borderRadius: 12,
  },
  card: {
    backgroundColor: 'rgba(136, 134, 212, 1)',
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    alignItems: 'center',
  },
  date: {
    fontSize: 35,
    fontWeight: '600',
    color: '#321bc9ff',
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  temp: {
    fontSize: 20,
    fontWeight: '500',
    color: '#f9a455ff',
  },
  description: {
    fontSize: 22,
    color: '#140505ff',
    marginTop: 5,
    textTransform: 'capitalize',
    
    },
});