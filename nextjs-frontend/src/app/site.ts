const defaultUrl =  "http://localhost:3000";

export const siteUrl = new URL(process.env.SITE_URL || defaultUrl).origin;

export const area = process.env.WALKING_AREA;
export const reviews = process.env.GOOGLE_REVIEWS_URL;
export const email = process.env.CONTACT_EMAIL || "hello@shorepaws.example";
