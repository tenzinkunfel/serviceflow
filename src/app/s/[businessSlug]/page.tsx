import CustomerSpotClient from "./client";

export function generateStaticParams() {
  return ["the-artisan-bistro", "demo"].map((businessSlug) => ({ businessSlug }));
}

export default function CustomerSpotPage({ params }: { params: Promise<{ businessSlug: string }> }) {
  return <CustomerSpotClient params={params} />;
}
