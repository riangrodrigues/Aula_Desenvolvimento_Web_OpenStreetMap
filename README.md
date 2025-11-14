# Mapa da UniRV (Bloco 1)

> Aplicação React criada com Create React App + React Leaflet para visualizar o Bloco 1 da Universidade de Rio Verde (UniRV) usando dados do OpenStreetMap.

## ✨ Funcionalidades

- Mapa interativo do Leaflet renderizado dentro do React (`react-leaflet`).
- Centro fixo nas coordenadas aproximadas do Bloco 1 (`[-17.78623672878761, -50.96216039023412]`).
- Marcador visual destacando o ponto de referência.
- Seletor de camadas com diferentes estilos (OSM France, OSM padrão, Carto Voyager, Esri Imagery) e overlay HOT para ruas secundárias.
- Layout minimalista em tela cheia, com controles de zoom e escala pensados para navegação rápida.

## 🗺️ Coordenadas utilizadas

| Local | Latitude | Longitude |
| --- | --- | --- |
| UniRV - Bloco 1 | `-17.78623672878761` | `-50.96216039023412` |

## 🚀 Como rodar

```bash
git clone https://github.com/riangrodrigues/Aula_Desenvolvimento_Web_OpenStreetMap.git
cd Aula_Desenvolvimento_Web_OpenStreetMap/meu-mapa-unirv
npm install
npm start
```

Abra [http://localhost:3000](http://localhost:3000) para visualizar o mapa.

### Scripts disponíveis

- `npm start` – modo desenvolvimento com recarregamento automático.
- `npm test` – executa a suíte de testes (utilize `-- --watchAll=false` para rodar uma vez).
- `npm run build` – gera os arquivos otimizados para produção.

## 🧱 Stack

- [React](https://react.dev/) com Create React App.
- [Leaflet](https://leafletjs.com/) para renderização do mapa.
- [React Leaflet](https://react-leaflet.js.org/) para os componentes declarativos.
- Estilização em CSS puro.

> Dica: o CSS do Leaflet (`import 'leaflet/dist/leaflet.css'`) é importado diretamente em `src/index.js`, garantindo que o mapa seja renderizado corretamente.

## 📄 Licença

Projeto educacional. Utilize e adapte conforme necessário.
