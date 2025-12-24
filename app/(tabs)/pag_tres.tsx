import { getWeatherByCity } from '@/services/weatherservice';
import React, { useState } from 'react';
import { ActivityIndicator, Button, ImageBackground, StyleSheet, Text, TextInput, View } from 'react-native';

export default function SearchWeatherScreen() {
  const [city, setCity] = useState('');
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
  if (!city) return;
  setLoading(true);
  const result = await getWeatherByCity(city);

  if (result.cod !== 200) {
    setData(null);
    alert("No se encontró la ciudad. Verifica el nombre.");
  } else {
    setData(result);
  }

  setLoading(false);
};

  return (
    <ImageBackground
      source={require('@/assets/images/fondo2clima2.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Buscar clima por ciudad</Text>
        <TextInput
          style={styles.input}
          placeholder="Escribe el nombre de la ciudad"
          value={city}
          onChangeText={setCity}
        />
        <Button title="Buscar" onPress={handleSearch} />

        {loading && <ActivityIndicator style={{ marginTop: 20 }} />}

        {data && data.main && (
          <View style={styles.result}>
            <Text style={styles.temp}>{data.main.temp}°C</Text>
            <Text style={styles.description}>{data.weather[0].description}</Text>
            <Text>Sensación térmica: {data.main.feels_like}°C</Text>
            <Text>Humedad: {data.main.humidity}%</Text>
          </View>
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,          
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 10,
  },
  result: {
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  temp: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 20,
    textTransform: 'capitalize',
    marginVertical: 10,
  },
});