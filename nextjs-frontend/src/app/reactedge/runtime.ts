const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY?.trim();
const placeId = process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID?.trim();
const siteKey = process.env.NEXT_PUBLIC_CLOUDFLARE_KEY?.trim();
export const mapRuntime = apiKey && { integrations: { googleMaps: { apiKey } } };
export const reviewsRuntime = apiKey && placeId && { integrations: { googleMaps: { apiKey, placeId } } };
export const contactRuntime = { integrations: { cloudflare: { siteKey } } };
