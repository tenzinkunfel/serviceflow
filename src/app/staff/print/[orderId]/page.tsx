import ThermalTicketPrintClient from "./client";

export function generateStaticParams() {
  return ["ord-1", "ord-2"].map((orderId) => ({ orderId }));
}

export default function ThermalTicketPrintPage({ params }: { params: Promise<{ orderId: string }> }) {
  return <ThermalTicketPrintClient params={params} />;
}
