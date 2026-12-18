import CustomerBillClient from "./client";

export function generateStaticParams() {
  return [
    { businessSlug: "the-artisan-bistro", visitToken: "tok_vis_sf101293847" },
    { businessSlug: "demo", visitToken: "tok_vis_sf101293847" },
  ];
}

export default function CustomerBillPage({
  params,
}: {
  params: Promise<{ businessSlug: string; visitToken: string }>;
}) {
  return <CustomerBillClient params={params} />;
}
