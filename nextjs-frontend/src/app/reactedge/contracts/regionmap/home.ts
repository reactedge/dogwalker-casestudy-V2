import { area } from "../../../site";

export const coverage = `${area || "I walk along the coast and nearby paths."} Send your postcode and I’ll confirm if I can reach you.`;
const boundary = process.env.WALKING_MAP_JSON;

// The package validates geometry even for its heading-only server preview.
// Never mount the live map unless the business supplied its own boundary.
export const hasBoundary = Boolean(boundary);
const geometry = boundary ? JSON.parse(boundary) : {
  center: { lat: 0, lng: 0 },
  zoom: 10,
  region: Array(3).fill({ lat: 0, lng: 0 }),
};

export const contract = {
  data: { ...geometry, title: "Areas I cover" },
  integration: { requires: ["googleMaps"] },
};
