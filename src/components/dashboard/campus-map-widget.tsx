"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Globe } from "lucide-react";

export function CampusMapWidget() {
  // You can get the embed link for your college from Google Maps.
  // 1. Go to Google Maps and search for your college.
  // 2. Click "Share", then "Embed a map".
  // 3. Copy the src URL from the iframe code and paste it below.
  const googleMapsEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.733248324424!2d-118.285110684784!3d34.0224149806066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c7e0e713503b%3A0xb21a00715926a350!2sUniversity%20of%20Southern%20California!5e0!3m2!1sen!2sus!4v1684300494954!5m2!1sen!2sus";

  return (
    <Card id="campus-map">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Globe className="w-6 h-6" /> Campus Map
        </CardTitle>
        <CardDescription>
          An interactive map of the college campus.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg overflow-hidden border aspect-video">
          <iframe
            src={googleMapsEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map of the campus"
          ></iframe>
        </div>
      </CardContent>
    </Card>
  );
}
