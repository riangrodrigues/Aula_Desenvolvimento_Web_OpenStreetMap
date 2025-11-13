import {
  MapContainer,
  TileLayer,
  Marker,
  ZoomControl,
  LayersControl,
  ScaleControl,
} from 'react-leaflet';
import L from 'leaflet';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
import './App.css';

const unirvCoordinates = [-17.78623672878761, -50.96216039023412];
const defaultZoom = 18;
const minZoom = 15;
const maxZoom = 20;

const defaultIcon = L.icon({
  iconUrl,
  shadowUrl,
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
});

L.Marker.prototype.options.icon = defaultIcon;

function App() {
  return (
    <MapContainer
      center={unirvCoordinates}
      zoom={defaultZoom}
      minZoom={minZoom}
      maxZoom={maxZoom}
      zoomControl={false}
      style={{ height: '100vh', width: '100%' }}
      data-testid="unirv-map"
    >
      <ScaleControl position="bottomleft" imperial={false} />
      <ZoomControl position="topright" />

      <LayersControl position="topleft" collapsed={false}>
        <LayersControl.BaseLayer checked name="OSM France (detalhado)">
          <TileLayer
            attribution='
              &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors
              &middot; Tiles hospedados por <a href="https://www.openstreetmap.fr/">OpenStreetMap France</a>
            '
            url="https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png"
            maxZoom={maxZoom}
            minZoom={minZoom}
            maxNativeZoom={20}
          />
        </LayersControl.BaseLayer>

        <LayersControl.BaseLayer name="OpenStreetMap Padrão">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </LayersControl.BaseLayer>

        <LayersControl.BaseLayer name="Carto Voyager">
          <TileLayer
            attribution='
              &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors
              &middot; Tiles by <a href="https://carto.com/attributions">CARTO</a>
            '
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            maxZoom={19}
          />
        </LayersControl.BaseLayer>

        <LayersControl.BaseLayer name="Esri Imagery + Labels">
          <>
            <TileLayer
              attribution='
                Tiles &copy; <a href="https://www.esri.com/">Esri</a> &mdash; Source: Esri, Maxar, Earthstar Geographics,
                and the GIS User Community
              '
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              maxZoom={19}
            />
            <TileLayer
              attribution='Labels &copy; <a href="https://www.esri.com/">Esri</a>'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
              maxZoom={19}
              opacity={0.7}
            />
          </>
        </LayersControl.BaseLayer>

        <LayersControl.Overlay checked name="Camada HOT (ruas secundárias)">
          <TileLayer
            attribution='
              &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors
              &middot; Estilo HOT oferecido por <a href="https://www.hotosm.org/">Humanitarian OpenStreetMap Team</a>
            '
            url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
            opacity={0.55}
            maxZoom={20}
          />
        </LayersControl.Overlay>
      </LayersControl>

      <Marker position={unirvCoordinates} />
    </MapContainer>
  );
}

export default App;
