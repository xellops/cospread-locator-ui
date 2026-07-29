"use client";
import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Circle, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Coordinates } from "@/app/lib/search/useGeolocation";

const markerIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export interface SearchMapInnerProps {
  center: Coordinates;
  radiusKm: number;
}

const Recenter = ({ center }: { center: Coordinates }) => {
  const map = useMap();

  useEffect(() => {
    map.setView([center.latitude, center.longitude]);
  }, [center, map]);

  return null;
};

export const SearchMapInner = ({ center, radiusKm }: SearchMapInnerProps) => {
  const position: [number, number] = [center.latitude, center.longitude];

  return (
    <MapContainer
      center={position}
      zoom={11}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position} icon={markerIcon} />
      <Circle
        center={position}
        radius={radiusKm * 1000}
        pathOptions={{ color: "#1d40ab", fillColor: "#1d40ab", fillOpacity: 0.08 }}
      />
      <Recenter center={center} />
    </MapContainer>
  );
};
