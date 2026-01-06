"use client";

import { useEffect, useRef } from "react";
import Map from "ol/Map";
import Overlay from "ol/Overlay";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";

const center: [number, number] = [3.36111, 6.58944];

export default function ContactMap() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const markerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) {
      return;
    }

    const map = new Map({
      target: mapContainerRef.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
      ],
      view: new View({
        center: fromLonLat(center),
        zoom: 14,
      }),
    });

    if (markerRef.current) {
      const markerOverlay = new Overlay({
        element: markerRef.current,
        position: fromLonLat(center),
        positioning: "center-center",
        stopEvent: false,
      });
      map.addOverlay(markerOverlay);
    }

    const refresh = () => map.updateSize();
    const resizeObserver = new ResizeObserver(refresh);
    resizeObserver.observe(mapContainerRef.current);
    mapRef.current = map;

    return () => {
      resizeObserver.disconnect();
      map.setTarget(undefined);
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={mapContainerRef}
      className="relative h-[380px] w-full md:h-[460px]"
      aria-label="Map showing Hostlag location in Ikeja, Lagos"
    >
      <div className="absolute left-4 top-4 z-10 rounded-lg bg-white/95 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0b0b2e] shadow-lg">
        Address
        <span className="mt-2 block text-[11px] font-normal normal-case tracking-normal text-slate-600">
          56, Opebi Road, Salvation Busstop, Ikeja.
        </span>
      </div>
      <div ref={markerRef} className="ol-marker-hostlag" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
