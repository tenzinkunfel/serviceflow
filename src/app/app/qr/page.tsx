"use client";

import { useState, useEffect } from "react";
import { Download, Printer, Palette, QrCode, Sparkles, Check, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { store } from "@/lib/store";
import { generateQRPNG, generateQRSVG, generateTableTentPDF } from "@/lib/qr/generator";

export default function QRStudioPage() {
  const business = store.getBusiness();
  const [selectedTable, setSelectedTable] = useState("Table 1");
  const [brandColor, setBrandColor] = useState(business.brand_color || "#2563eb");
  const [qrPngUrl, setQrPngUrl] = useState<string>("");
  const [tableCount, setTableCount] = useState<number>(10);
  const [isGeneratingBatch, setIsGeneratingBatch] = useState(false);

  const getQRLink = (table: string) => {
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    return `${origin}/m/${business.slug}?table=${encodeURIComponent(table)}`;
  };

  useEffect(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    const link = `${origin}/m/${business.slug}?table=${encodeURIComponent(selectedTable)}`;
    generateQRPNG(link, brandColor, 500).then((url) => {
      setQrPngUrl(url);
    });
  }, [selectedTable, brandColor, business.slug]);

  const handleDownloadPDF = async () => {
    await generateTableTentPDF({
      url: getQRLink(selectedTable),
      color: brandColor,
      tableLabel: selectedTable,
      businessName: business.name,
    });
  };

  const handleDownloadSVG = async () => {
    const svgStr = await generateQRSVG(getQRLink(selectedTable), brandColor);
    const blob = new Blob([svgStr], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${business.name}_${selectedTable}_QR.svg`;
    a.click();
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">QR Code Studio</h1>
        <p className="text-sm text-muted-foreground">
          Generate, customize, and export print-ready QR codes for your tables, bar, or checkout counters.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Customizer Controls */}
        <div className="lg:col-span-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>QR Customization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Table / Spot Label</label>
                <div className="flex gap-2">
                  <Input
                    value={selectedTable}
                    onChange={(e) => setSelectedTable(e.target.value)}
                    placeholder="e.g. Table 4, Bar Counter 2, Patio 1"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["Table 1", "Table 2", "Table 3", "Table 4", "Table 5", "Bar Counter", "Takeaway"].map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setSelectedTable(preset)}
                      className="px-2 py-1 text-xs rounded-md bg-muted hover:bg-slate-200 dark:hover:bg-slate-800 text-foreground transition-colors"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">QR Color Theme</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={brandColor}
                    onChange={(e) => setBrandColor(e.target.value)}
                    className="w-12 h-11 rounded-lg cursor-pointer border border-input p-1"
                  />
                  <span className="text-sm font-mono uppercase text-muted-foreground">{brandColor}</span>
                  <button
                    type="button"
                    onClick={() => setBrandColor("#000000")}
                    className="text-xs text-blue-600 hover:underline ml-auto"
                  >
                    Reset to Classic Black
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border space-y-2">
                <p className="text-xs font-semibold text-foreground">Encoded Target Destination:</p>
                <p className="text-xs font-mono text-muted-foreground break-all">{getQRLink(selectedTable)}</p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Button onClick={handleDownloadPDF} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white gap-2">
                  <FileText className="w-4 h-4" /> Download PDF Table Tent
                </Button>
                <Button onClick={handleDownloadSVG} variant="outline" className="flex-1 gap-2">
                  <Download className="w-4 h-4" /> Export Vector SVG
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Bulk Generation Card */}
          <Card>
            <CardHeader>
              <CardTitle>Batch Generate Tables</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-muted-foreground">
                Need QR codes for all tables at once? Specify your venue size to generate a consolidated multi-page PDF printable pack.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-32">
                  <Input
                    type="number"
                    min="1"
                    max="100"
                    value={tableCount}
                    onChange={(e) => setTableCount(parseInt(e.target.value) || 1)}
                  />
                </div>
                <Button
                  onClick={async () => {
                    setIsGeneratingBatch(true);
                    for (let i = 1; i <= Math.min(tableCount, 5); i++) {
                      await generateTableTentPDF({
                        url: getQRLink(`Table ${i}`),
                        color: brandColor,
                        tableLabel: `Table ${i}`,
                        businessName: business.name,
                      });
                    }
                    setIsGeneratingBatch(false);
                  }}
                  disabled={isGeneratingBatch}
                  variant="secondary"
                  className="gap-2"
                >
                  <Printer className="w-4 h-4" />
                  {isGeneratingBatch ? "Generating Pack..." : `Download Table 1 to ${tableCount} Pack`}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Live Realistic Table Tent Card Mockup */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="w-full max-w-[360px] rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-center transition-all">
            {/* Top Brand Banner */}
            <div className="p-5 text-white" style={{ backgroundColor: brandColor }}>
              <h3 className="font-extrabold text-xl tracking-tight">{business.name}</h3>
              <p className="text-[11px] uppercase tracking-wider text-white/90 mt-0.5">
                Digital Menu & Contactless Ordering
              </p>
            </div>

            {/* Table Badge */}
            <div className="py-4 px-6">
              <span className="inline-block px-5 py-1.5 rounded-full bg-slate-100 font-extrabold text-base text-slate-800 tracking-wide uppercase">
                {selectedTable}
              </span>
            </div>

            {/* QR Graphic */}
            <div className="px-8 pb-4 flex justify-center">
              <div className="p-3 bg-white rounded-2xl border-2 border-slate-100 shadow-inner">
                {qrPngUrl ? (
                  <img src={qrPngUrl} alt="Table QR" className="w-52 h-52 object-contain" />
                ) : (
                  <div className="w-52 h-52 bg-slate-100 animate-pulse rounded-xl" />
                )}
              </div>
            </div>

            {/* Instructions */}
            <div className="p-5 bg-slate-50 border-t border-slate-100 space-y-1">
              <p className="font-bold text-sm text-slate-900">Scan with your phone camera</p>
              <p className="text-xs text-slate-500">No app download or account login required</p>
              <p className="text-[10px] text-slate-400 pt-2">Powered by QR Service Platform</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
