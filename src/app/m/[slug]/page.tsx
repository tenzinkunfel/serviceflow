import CustomerMenuClient from "./client";

export function generateStaticParams() {
  return ["the-artisan-cafe", "the-artisan-bistro", "demo"].map((slug) => ({ slug }));
}

export default function CustomerMenuPage({ params }: { params: Promise<{ slug: string }> }) {
  return <CustomerMenuClient params={params} />;
}
