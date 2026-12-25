"use client";

import { Widget } from "@reactedge/googlereviews";
import { WidgetComponent } from "@reactedge/googlereviews/ssr";
import WidgetHost from "../WidgetHost";
import contract from "../contracts/googlereviews/home.json";
import { reviewsRuntime as runtime } from "../runtime";

export default function GoogleReviews({ url }: { url?: string }) {
  const placeId = runtime && runtime.integrations.googleMaps.placeId;
  const href = url || (placeId && `https://search.google.com/local/reviews?placeid=${encodeURIComponent(placeId)}`);

  return (
    <div className="reviews">
      {runtime ? (
        <WidgetHost widget={Widget} options={{ contract, runtime }} readySelector=".re-widget-reviews">
          <WidgetComponent contract={contract} />
        </WidgetHost>
      ) : null}
      {href && <a className="link" href={href}>Read my Google reviews ↗</a>}
    </div>
  );
}
