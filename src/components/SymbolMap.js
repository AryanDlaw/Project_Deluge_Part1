import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const data = [
  { lat: 37.7749, lng: -122.4194, tool: "GPT", users: "1M+" },
  { lat: 40.7128, lng: -74.006, tool: "Claude", users: "800K" },
  { lat: 51.5074, lng: -0.1278, tool: "Copilot", users: "500K" },
];

export default function SymbolMap() {
  return (
    <MapContainer center={[20, 0]} zoom={2} style={{ height: "500px", width: "100%" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {data.map((point, idx) => (
        <Marker
          key={idx}
          position={[point.lat, point.lng]}
          icon={L.icon({
            iconUrl: "https://cdn-icons-png.flaticon.com/512/685/685022.png",
            iconSize: [25, 25],
          })}
        >
          <Popup>
            <strong>{point.tool}</strong>
            <br />
            Users: {point.users}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}