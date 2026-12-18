"use client";

import { useState, useEffect } from "react";
import { QrCode, Download, Printer, Plus, Check, X, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { store } from "@/lib/store";
import { generateQRPNG, generateSpotPDFTent, generateBulkSpotsPDFSheet } from "@/lib/qr/generator";

export default function SpotsManagementPage() {
  const business = store.getBusiness();
  const [spots, setSpots] = useState(store.getSpots());
  const [selectedSpot, setSelectedSpot] = useState(spots[0] || null);
  const [previewQrUrl, setPreviewQrUrl] = useState<string>("");
  const [spotNumber, setSpotNumber] = useState("");
  const [spotLabel, setSpotLabel] = useState("");
  const [spotZone, setSpotZone] = useState("Main Floor");
  const [newSpotModal, setNewSpotModal] = useState(false);
  const [isBulkGenerating, setIsBulkGenerating] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const getSpotUrl = (spotNum: string) => {
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    return `${origin}/s/${business.slug}?spot=${encodeURIComponent(spotNum)}`;
  };

  useEffect(() => {
    if (!selectedSpot) return;
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    const url = `${origin}/s/${business.slug}?spot=${encodeURIComponent(selectedSpot.spot_number)}`;
    generateQRPNG(url, "#1F1B16", 320).then(setPreviewQrUrl);
  }, [selectedSpot, business.slug]);

  const handleAddSpot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!spotNumber) return;
    const newSpot = store.addSpot(spotNumber, spotLabel || `Spot ${spotNumber}`, spotZone);
    setSpots(store.getSpots());
    setSelectedSpot(newSpot);
    setSpotNumber("");
    setSpotLabel("");
    setNewSpotModal(false);
    showToast(`Added Spot ${spotNumber}`);
  };

  const handleToggleBlock = (spotId: string) => {
    const updated = store.toggleBlockSpot(spotId);
    if (updated) {
      setSpots(store.getSpots());
      if (selectedSpot?.id === updated.id) {
        setSelectedSpot({ ...updated });
      }
      showToast(`Spot ${updated.spot_number} ${updated.is_blocked ? "blocked" : "unblocked"}`);
    }
  };

  const handleDownloadSinglePDF = async (spot: typeof selectedSpot) => {
    if (!spot) return;
    await generateSpotPDFTent({
      url: getSpotUrl(spot.spot_number),
      color: business.brand_color,
      spotNumber: spot.spot_number,
      spotLabel: spot.label,
      businessName: business.name,
    });
  };

  const handleDownloadBulkSheet = async () => {
    setIsBulkGenerating(true);
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    await generateBulkSpotsPDFSheet({
      spots,
      baseUrl: `${origin}/s/${business.slug}`,
      businessName: business.name,
      color: business.brand_color,
    });
    setIsBulkGenerating(false);
    showToast("Downloaded bulk QR sheet");
  };

  return (
    <div className="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-6">
      {toastMsg && (
        <div className="fixed top-4 right-4 z-50 bg-foreground text-primary-foreground px-4 py-2.5 rounded-[10px] shadow-[0_8px_24px_rgba(28,25,23,0.16)] text-xs font-medium flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" strokeWidth={1.75} />
          <span>{toastMsg}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
            Spots & QR studio
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage tables, rooms, styling chairs, and print-ready PDF table tents
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <Button
            onClick={handleDownloadBulkSheet}
            disabled={isBulkGenerating}
            variant="outline"
            size="sm"
            className="flex-1 sm:flex-none gap-1.5"
          >
            <Printer className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            <span className="tabular-nums">
              {isBulkGenerating ? "Preparing PDF" : `Export ${spots.length} QRs`}
            </span>
          </Button>

          <Button
            onClick={() => setNewSpotModal(true)}
            size="sm"
            className="flex-1 sm:flex-none gap-1.5"
          >
            <Plus className="w-4 h-4" strokeWidth={1.75} />
            Add spot
          </Button>
        </div>
      </div>

      {/* Spots Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {spots.map((spot) => (
          <Card
            key={spot.id}
            className={`p-4 cursor-pointer space-y-3 transition-colors ${
              selectedSpot?.id === spot.id
                ? "ring-1 ring-foreground border-foreground"
                : "hover:border-foreground/25"
            }`}
            onClick={() => setSelectedSpot(spot)}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono font-medium text-base text-foreground tabular-nums">
                Spot {spot.spot_number}
              </span>
              <Badge variant={spot.is_blocked ? "destructive" : "success"}>
                {spot.is_blocked ? "Blocked" : "Active"}
              </Badge>
            </div>

            <div>
              <p className="font-medium text-sm text-foreground">{spot.label}</p>
              <p className="text-xs text-muted-foreground">{spot.zone}</p>
            </div>

            <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDownloadSinglePDF(spot);
                }}
                className="text-foreground hover:underline font-medium flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                PDF tent
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleBlock(spot.id);
                }}
                className={`font-medium ${
                  spot.is_blocked ? "text-emerald-700 hover:underline" : "text-destructive hover:underline"
                }`}
              >
                {spot.is_blocked ? "Unblock" : "Block"}
              </button>
            </div>
          </Card>
        ))}
      </div>

      {/* Selected Spot Preview */}
      {selectedSpot && (
        <div className="pt-6 border-t border-border grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-medium text-xl text-foreground">{selectedSpot.label}</h2>
            <p className="text-sm text-muted-foreground">
              Guests scanning this QR route directly to Spot {selectedSpot.spot_number} with zero login
            </p>
            <div className="p-3 rounded-[8px] bg-secondary border border-border text-xs font-mono break-all text-muted-foreground">
              {getSpotUrl(selectedSpot.spot_number)}
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button onClick={() => handleDownloadSinglePDF(selectedSpot)} className="gap-2">
                <FileText className="w-4 h-4" strokeWidth={1.5} />
                Download A5 table tent
              </Button>
              <Button
                variant="outline"
                onClick={() => handleToggleBlock(selectedSpot.id)}
                className={selectedSpot.is_blocked ? "text-emerald-700" : "text-destructive"}
              >
                {selectedSpot.is_blocked ? "Unblock spot" : "Pause spot (abuse lock)"}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[300px] rounded-2xl bg-card border border-border overflow-hidden text-center shadow-[0_8px_24px_rgba(28,25,23,0.06)]">
              <div
                className="h-1.5 w-full"
                style={{ backgroundColor: business.brand_color || "#B04520" }}
              />
              <div className="p-4 border-b border-border">
                <h3 className="font-medium text-base text-foreground">{business.name}</h3>
                <p className="font-mono text-xs text-muted-foreground mt-0.5">{selectedSpot.label}</p>
              </div>

              <div className="p-5 flex justify-center bg-white">
                {previewQrUrl ? (
                  <img
                    src={previewQrUrl}
                    alt={`QR code for ${selectedSpot.label}`}
                    className="w-44 h-44 object-contain"
                  />
                ) : (
                  <div className="w-44 h-44 flex items-center justify-center bg-secondary rounded-[8px]">
                    <QrCode className="w-8 h-8 text-muted-foreground" strokeWidth={1.5} />
                  </div>
                )}
              </div>

              <div className="p-3 bg-secondary/50 text-xs text-muted-foreground border-t border-border">
                Scan to view offerings and order
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Spot Modal */}
      {newSpotModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <Card className="w-full max-w-md shadow-[0_16px_40px_rgba(28,25,23,0.16)]">
            <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border">
              <CardTitle className="text-lg font-medium">Add spot</CardTitle>
              <button
                type="button"
                onClick={() => setNewSpotModal(false)}
                className="p-2 rounded-[8px] hover:bg-secondary text-muted-foreground"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </CardHeader>
            <CardContent className="pt-5">
              <form onSubmit={handleAddSpot} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Spot number</label>
                  <Input
                    required
                    value={spotNumber}
                    onChange={(e) => setSpotNumber(e.target.value)}
                    placeholder="15, Room 204, or Bay B"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Label</label>
                  <Input
                    value={spotLabel}
                    onChange={(e) => setSpotLabel(e.target.value)}
                    placeholder="Table 15 (Patio)"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Zone</label>
                  <Input
                    value={spotZone}
                    onChange={(e) => setSpotZone(e.target.value)}
                    placeholder="Main Floor, Terrace, or VIP"
                  />
                </div>

                <Button type="submit" className="w-full">
                  Save spot & generate QR
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
