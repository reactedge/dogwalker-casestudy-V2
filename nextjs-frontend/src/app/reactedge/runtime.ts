const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY?.trim();
const placeId = process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID?.trim();
const siteKey = process.env.NEXT_PUBLIC_CLOUDFLARE_KEY?.trim();
export const mapRuntime = apiKey && { integrations: { googleMaps: { apiKey } } };
export const reviewsRuntime = apiKey && placeId && { integrations: { googleMaps: { apiKey, placeId } } };
export const contactRuntime = { integrations: { cloudflare: { siteKey } } };

export const consentOptions = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim(),
  storageKey: process.env.NEXT_PUBLIC_GTM_COOKIE?.trim() || "shore-paws-consent",
  privacyPolicyUrl: process.env.NEXT_PUBLIC_PRIVACY_POLICY_URL?.trim() || "/privacy#cookies",
};
