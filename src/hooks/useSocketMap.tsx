import mapboxgl from "mapbox-gl";
import { useRef, useEffect } from "react";

mapboxgl.accessToken = "";

export const useSocketMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map>(null);

  useEffect(() => {
    if (!mapContainer.current) return;
    if (map.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current, // container ID
      center: [-122.467895, 37.800126], // starting position [lng, lat]. Note that lat must be set between -90 and 90
      zoom: 14.5, // starting zoom
      attributionControl: false,
    });
  }, []);

  return {
    mapContainer,
    map,
  };
};
