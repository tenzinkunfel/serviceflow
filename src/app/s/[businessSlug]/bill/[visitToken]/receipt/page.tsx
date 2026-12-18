import CustomerReceiptClient from "./client";

export function generateStaticParams() {
  return [
    { businessSlug: "the-artisan-bistro", visitToken: "tok_vis_sf101293847" },
    { businessSlug: "demo", visitToken: "tok_vis_sf101293847" },
  ];
}

export default function CustomerReceiptPage({
  params,
}: {
  params: Promise<{ businessSlug: string; visitToken: string }>;
}) {
  return <CustomerReceiptClient params={params} />;
}
