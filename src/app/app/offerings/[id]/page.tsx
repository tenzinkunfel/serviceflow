import OfferingEditorClient from "./client";

export function generateStaticParams() {
  return ["off-1", "off-2", "off-3", "off-4", "off-5"].map((id) => ({ id }));
}

export default function OfferingEditorPage({ params }: { params: Promise<{ id: string }> }) {
  return <OfferingEditorClient params={params} />;
}
