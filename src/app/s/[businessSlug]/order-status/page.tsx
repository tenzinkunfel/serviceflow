import OrderStatusClient from "./client";

export function generateStaticParams() {
  return ["the-artisan-bistro", "demo"].map((businessSlug) => ({ businessSlug }));
}

export default function OrderStatusPage({ params }: { params: Promise<{ businessSlug: string }> }) {
  return <OrderStatusClient params={params} />;
}
