"use client";

import { Widget } from "@reactedge/regionmap";
import { WidgetComponent } from "@reactedge/regionmap/ssr";
import WidgetHost from "../WidgetHost";
import { mapRuntime as runtime } from "../runtime";
import type { contract as home } from "../contracts/regionmap/home";

export default function RegionMap({ contract, enabled }: { contract: typeof home; enabled: boolean }) {
  const preview = <WidgetComponent contract={contract} />;
  return runtime && enabled ? (
    <WidgetHost widget={Widget} options={{ contract, runtime }} readySelector="[data-regionmap-title]">
      {preview}
    </WidgetHost>
  ) : preview;
}
