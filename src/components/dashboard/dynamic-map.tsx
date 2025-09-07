
"use client";

import { Coordinates } from "@/lib/data";

type DynamicMapProps = {
  coordinates?: Coordinates;
  zoom?: number;
  markerLabel?: string;
};

export function DynamicMap({
  coordinates = { lat: 10.9390304, lng: 76.9360875 }, // Default to college center
  zoom = 15,
  markerLabel = "Campus Location",
}: DynamicMapProps) {

  // Construct the Google Maps embed URL with the dynamic parameters
  const googleMapsEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31332.69532185262!2d${coordinates.lng}!3d${coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85bb22369d571%3A0x72cc0bed93b5b2b6!2sSri%20Krishna%20College%20of%20Engineering%20and%20Technology%20-%20SKCET!5e0!3m2!1sen!2sin!4v1716383635338!5m2!1sen!2sin&q=${coordinates.lat},${coordinates.lng}(${encodeURIComponent(markerLabel)})&z=${zoom}`;

  return (
    <div className="rounded-lg overflow-hidden border w-full h-full">
      <iframe
        src={googleMapsEmbedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`Google Map of ${markerLabel}`}
      ></iframe>
    </div>
  );
}
