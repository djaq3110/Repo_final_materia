import { getTodayWeather } from '@/services/weatherservice';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ImageBackground, StyleSheet, Text, View } from 'react-native';

interface WeatherData {
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: { description: string }[];
}

const WeatherScreen: React.FC = () => {
  const [data, setData] = useState<WeatherData | null>(null);

  useEffect(() => {
    getTodayWeather().then(setData);
  }, []);

  if (!data || !data.main) {
    return <ActivityIndicator style={{ marginTop: 50 }} />;
  }

  return (
  <ImageBackground
    source={require('@/assets/images/fondo1clima4.jpg')}
    style={styles.background}
    resizeMode="cover"
  >
    <View style={styles.container}>
      <Text style={styles.title}>Clima de Hoy</Text>

      <View style={styles.dataContainer}>
        <Text style={styles.temperature}>{data.main.temp.toFixed(2)}°C</Text>
        <Text style={styles.description}>{data.weather[0].description}</Text>

        <View style={styles.details}>
          <Text style={styles.Text}>
            Sensación térmica: {data.main.feels_like.toFixed(2)}°C
          </Text>
          <Text style={styles.Text}> Humedad: {data.main.humidity}%</Text>
        </View>
      </View>
    </View>
  </ImageBackground>
);

};

export default WeatherScreen;
const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  container: {
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#4a4242ff',
    marginBottom: 15, 
    textShadowColor: 'rgba(83, 73, 73, 0.5)', 
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  dataContainer: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  temperature: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
  },
  description: {
    fontSize: 24,
    color: '#fff',
    marginVertical: 10,
    textTransform: 'capitalize',
  },
  details: {
    marginTop: 20,
  },
  Text: {
    fontSize: 18,
    color: '#fff',
    marginVertical: 5,
  },
});
