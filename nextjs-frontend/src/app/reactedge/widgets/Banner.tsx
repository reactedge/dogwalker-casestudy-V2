"use client";

import { WidgetComponent } from "@reactedge/banner/ssr";
import contract from "../contracts/banner/home";

export default function Banner() {
  return <WidgetComponent contract={contract} />;
}
