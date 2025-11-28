import React, { useState } from 'react';

const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

export default function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const getWeatherDescription = (code) => {
    const wmoCodes = {
      0: { description: 'Céu Limpo', icon: '☀️' },
      1: { description: 'Principalmente Limpo', icon: '🌤️' },
      2: { description: 'Parcialmente Nublado', icon: '⛅' },
      3: { description: 'Encoberto', icon: '☁️' },
      45: { description: 'Nevoeiro', icon: '🌫️' },
      48: { description: 'Nevoeiro com Geada', icon: '🌫️' },
      51: { description: 'Garoa Leve', icon: '🌧️' },
      53: { description: 'Garoa Moderada', icon: '🌧️' },
      55: { description: 'Garoa Densa', icon: '🌧️' },
      61: { description: 'Chuva Fraca', icon: '🌦️' },
      63: { description: 'Chuva Moderada', icon: '🌧️' },
      65: { description: 'Chuva Forte', icon: '⛈️' },
      80: { description: 'Pancadas de Chuva', icon: '🌦️' },
      95: { description: 'Tempestade', icon: '⛈️' },
    };
    return wmoCodes[code] || { description: 'Clima Desconhecido', icon: '❓' };
  };

  const fetchWeather = async () => {
    if (city.trim() === '') {
      alert('Por favor, digite o nome de uma cidade.');
      return;
    }

    setLoading(true);
    setWeatherData(null);

    try {
      const geoResponse = await fetch(
        `${GEOCODING_API_URL}?name=${city}&count=1&language=pt&format=json`
      );
      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        alert('Cidade não encontrada.');
        setLoading(false);
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      const weatherResponse = await fetch(
        `${WEATHER_API_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherJson = await weatherResponse.json();

      if (weatherJson.current_weather) {
        setWeatherData({
          name: name,
          country: country,
          temp: weatherJson.current_weather.temperature,
          windSpeed: weatherJson.current_weather.windspeed,
          wmoCode: weatherJson.current_weather.weathercode
        });
      } else {
        alert('Erro ao buscar dados do clima.');
      }

    } catch (error) {
      alert('Erro de conexão. Verifique sua internet.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      fontFamily: 'Arial, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      backgroundColor: '#ecf0f1',
      minHeight: '100vh',
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '20px',
      color: '#333',
    },
    inputContainer: {
      width: '100%',
      maxWidth: '400px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      marginBottom: '20px',
    },
    input: {
      padding: '15px',
      borderRadius: '10px',
      border: '1px solid #ddd',
      fontSize: '16px',
      outline: 'none',
    },
    button: {
      backgroundColor: '#27ae60',
      color: '#fff',
      padding: '15px',
      borderRadius: '10px',
      border: 'none',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'background 0.2s',
    },
    resultContainer: {
      marginTop: '20px',
      backgroundColor: '#fff',
      padding: '30px',
      borderRadius: '15px',
      width: '100%',
      maxWidth: '400px',
      textAlign: 'center',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    },
    cityName: {
      fontSize: '22px',
      fontWeight: '600',
      color: '#333',
      margin: 0,
    },
    temperature: {
      fontSize: '48px',
      fontWeight: 'bold',
      color: '#2c3e50',
      margin: '15px 0',
    },
    weatherIcon: {
      fontSize: '60px',
      margin: '10px 0',
    },
    description: {
      fontSize: '18px',
      color: '#7f8c8d',
      marginBottom: '20px',
      textTransform: 'uppercase',
    },
    detailsContainer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '20px',
      width: '100%',
      paddingTop: '15px',
      borderTop: '1px solid #eee',
    },
    detailText: {
      fontSize: '14px',
      color: '#555',
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Previsão do Tempo</h1>
      
      <div style={styles.inputContainer}>
        <input
          style={styles.input}
          placeholder="Digite a cidade (ex: Lisboa)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && fetchWeather()}
        />
        
        <button 
          style={styles.button} 
          onClick={fetchWeather}
          onMouseOver={(e) => e.target.style.backgroundColor = '#2ecc71'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#27ae60'}
        >
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>

      {weatherData && !loading && (
        <div style={styles.resultContainer}>
          <p style={styles.cityName}>
            {weatherData.name}, {weatherData.country}
          </p>
          
          <p style={styles.temperature}>
            {Math.round(weatherData.temp)}°C
          </p>
          
          <div style={styles.weatherIcon}>
            {getWeatherDescription(weatherData.wmoCode).icon}
          </div>
          
          <p style={styles.description}>
            {getWeatherDescription(weatherData.wmoCode).description}
          </p>

          <div style={styles.detailsContainer}>
            <span style={styles.detailText}>Vento: {weatherData.windSpeed} km/h</span>
          </div>
        </div>
      )}
    </div>
  );
}