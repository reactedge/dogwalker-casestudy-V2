"use client";

import { WidgetComponent } from "@reactedge/usp/ssr";
import { Sunrise, Dog, Waves } from "lucide-react";
import contract from "../contracts/usp/home.json";

const icons = [Sunrise, Dog, Waves];

// One slide per instance keeps all three benefits visible without rotation.
export default function Usp() {
  return (
    <ul className="wrap benefits">
      {contract.data.slides.map((slide, index) => {
        const Icon = icons[index];
        return (
          <li key={slide.heading}>
            <div className="badge"><Icon size={42} strokeWidth={1.7} /></div>
            <WidgetComponent contract={{ ...contract, data: { slides: [slide] } }} />
          </li>
        );
      })}
    </ul>
  );
}
