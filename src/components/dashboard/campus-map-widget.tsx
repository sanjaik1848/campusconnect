"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Globe } from "lucide-react";
import Image from "next/image";

export function CampusMapWidget() {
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
        <div className="rounded-lg overflow-hidden border">
          <Image
            src="https://placehold.co/800x600.png"
            alt="Campus Map"
            width={800}
            height={600}
            className="w-full h-auto"
            data-ai-hint="college campus map"
          />
        </div>
      </CardContent>
    </Card>
  );
}
