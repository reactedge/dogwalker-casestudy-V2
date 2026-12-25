"use client";

import { Widget } from "@reactedge/contactus";
import { WidgetComponent } from "@reactedge/contactus/ssr";
import WidgetHost from "../WidgetHost";
import home from "../contracts/contactus/home.json";
import { contactRuntime as runtime } from "../runtime";

const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || home.data.endpoint;
const contract = { ...home, data: { ...home.data, endpoint } };
const { siteKey } = runtime.integrations.cloudflare;

export default function ContactUs() {
  return (
    <div>
      <WidgetHost widget={Widget} options={{ contract, runtime }} readySelector="[data-contact-form]">
        <WidgetComponent contract={contract} />
      </WidgetHost>
      {siteKey ? <div id="contactus-turnstile" /> : <p>Online enquiries are currently unavailable.</p>}
    </div>
  );
}
