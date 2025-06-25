import { MapContainer, TileLayer, Circle } from "react-leaflet";

const data = [
  { lat: 37.7749, lng: -122.4194, intensity: 80, tool: "GPT" }, // SF
  { lat: 40.7128, lng: -74.006, intensity: 60, tool: "Claude" }, // NYC
  { lat: 51.5074, lng: -0.1278, intensity: 50, tool: "Copilot" }, // London
];

export default function HeatMap() {
  return (
    <div className="w-3/4 mx-auto">
      <MapContainer center={[20, 0]} zoom={2} style={{ height: "500px", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {data.map((point, idx) => (
          <Circle
            key={idx}
            center={[point.lat, point.lng]}
            radius={point.intensity * 10000}
            pathOptions={{ fillColor: "red", color: "red", fillOpacity: 0.5 }}
          />
        ))}
      </MapContainer>
    </div>
  );
}