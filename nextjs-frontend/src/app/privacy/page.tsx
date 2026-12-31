import Link from "next/link";

export const metadata = {
  title: "Privacy and cookies | Shore Paws",
  description: "How Shore Paws handles walking enquiries, analytics choices and third-party services.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <main className="wrap privacy">
      <Link className="link" href="/">Back to Shore Paws</Link>
      <h1>Privacy and cookies</h1>
      <h2 id="cookies">Your analytics choice</h2>
      <p>We save your choice in this browser for up to 180 days. You can change it at any time using Cookie settings.</p>
      <p>When analytics is configured, we load Google Tag Manager only after you accept analytics.
        You can reject analytics and still browse walks or contact us.</p>
      <h2>Walking enquiries</h2>
      <p>When you contact us, we use the details you send to respond to your enquiry.
        Please leave out sensitive information about your home, such as door codes.</p>
      <h2>Maps, reviews and spam protection</h2>
      <p>When enabled, Google Maps and reviews connect to Google, and the enquiry form uses Cloudflare Turnstile to check for spam.
        These services may receive your IP address and browser details independently of your analytics choice.</p>
      <Link className="link" href="/#contact">Contact Shore Paws</Link>
    </main>
  );
}
