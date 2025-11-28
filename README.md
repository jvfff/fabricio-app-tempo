🌦️ App de Previsão do Tempo Simples

Um aplicativo web simples e eficiente para consultar a previsão do tempo de qualquer cidade do mundo. Este projeto foi desenvolvido com React e utiliza a API gratuita da Open-Meteo, eliminando a necessidade de cadastro ou chaves de API (API Keys).

📋 Sobre o Projeto

O objetivo deste aplicativo é fornecer uma interface limpa e direta onde o usuário pode digitar o nome de uma cidade e obter instantaneamente as condições climáticas atuais. O app resolve automaticamente a localização geográfica (latitude/longitude) e busca os dados meteorológicos.

✨ Funcionalidades Principais (Core Features)

Busca de Cidades: Campo de texto para inserção do nome da cidade com suporte à tecla "Enter".

Geocodificação Automática: Converte o nome da cidade em coordenadas geográficas automaticamente.

Dados em Tempo Real: Exibe temperatura atual, velocidade do vento e condição climática.

Feedback Visual: Ícones representativos (emojis) baseados nos códigos WMO (World Meteorological Organization).

Interface Responsiva: Layout centralizado e adaptável.

🚀 Tecnologias Utilizadas

React.js: Biblioteca JavaScript para construção da interface.

Fetch API: Para consumo de dados assíncronos.

CSS-in-JS: Estilização via objetos JavaScript para manter o componente autocontido.

Open-Meteo API: Fonte de dados meteorológicos (Gratuita e Open Source).

🔌 APIs Utilizadas

Este projeto consome dois endpoints da Open-Meteo:

Geocoding API: https://geocoding-api.open-meteo.com/v1/search

Função: Encontrar a latitude e longitude baseada no nome da cidade digitado.

Weather Forecast API: https://api.open-meteo.com/v1/forecast

Função: Buscar os dados climáticos (temperatura, vento, código do tempo) usando as coordenadas obtidas.

Nota: Nenhuma chave de API é necessária para executar este projeto.

🛠️ Como Executar o Projeto

Como este projeto é um componente React autocontido, você pode executá-lo de diversas formas:

Opção 1: Ambiente Local (Create React App / Vite)

Crie um novo projeto React:

npx create-react-app weather-app
# ou
npm create vite@latest weather-app -- --template react


Substitua o conteúdo do arquivo src/App.js (ou src/App.jsx) pelo código deste projeto.

Inicie o servidor de desenvolvimento:

npm start
# ou
npm run dev


Opção 2: CodeSandbox / StackBlitz

Basta criar um novo "React Sandbox", colar o código no App.js e o projeto rodará imediatamente, pois não há dependências externas complexas (como react-router ou axios) além do próprio React.

📦 Estrutura do Código

O código está contido em um único arquivo para facilitar a portabilidade e o estudo:

Estado (useState): Gerencia o input da cidade, os dados do clima e o status de carregamento (loading).

Lógica (fetchWeather): Realiza o encadeamento das requisições (Nome -> Coordenadas -> Clima).

Helper (getWeatherDescription): Traduz os códigos numéricos da API (WMO codes) para texto legível e ícones.

Desenvolvido como atividade prática de consumo de APIs e React.
