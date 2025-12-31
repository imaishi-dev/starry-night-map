import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './App.css';

const HOKUSETSU_COORD: [number, number] = [34.8, 135.5];

function App() {
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

  return (
    <div className='map-wrapper'>
      <MapContainer
        center={HOKUSETSU_COORD}
        zoom={10}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url='https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        />
        {API_KEY && (
          <TileLayer
            url={`https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${API_KEY}`}
            opacity={0.6}
            zIndex={10}
          />
        )}
      </MapContainer>
    </div>
  );
}

export default App;
