"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Trash2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OfferingImagePicker } from "@/components/offerings/offering-image-picker";
import { store } from "@/lib/store";

export default function OfferingEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const existingOffering = store.getOfferingById(id);
  const categories = store.getCategories();

  const [name, setName] = useState(existingOffering?.name || "");
  const [price, setPrice] = useState(existingOffering?.price?.toString() || "");
  const [comparePrice, setComparePrice] = useState(existingOffering?.compare_at_price?.toString() || "");
  const [categoryId, setCategoryId] = useState(existingOffering?.category_id || categories[0]?.id || "");
  const [description, setDescription] = useState(existingOffering?.description || "");
  const [imageUrl, setImageUrl] = useState(existingOffering?.image_url || "");
  const [available, setAvailable] = useState(existingOffering?.available ?? true);
  const [isSpecial, setIsSpecial] = useState(existingOffering?.is_special ?? false);
  const [tags, setTags] = useState(existingOffering?.tags?.join(", ") || "");

  const [saved, setSaved] = useState(false);

  if (!existingOffering) {
    return (
      <div className="p-8 text-center space-y-4">
        <p className="text-muted-foreground">Offering not found</p>
        <Link href="/app/offerings">
          <Button variant="outline">Back to catalog</Button>
        </Link>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    store.updateOffering(id, {
      name,
      price: parseFloat(price) || 0,
      compare_at_price: comparePrice ? parseFloat(comparePrice) : null,
      category_id: categoryId,
      description,
      image_url: imageUrl,
      available,
      is_special: isSpecial,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
    });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      router.push("/app/offerings");
    }, 600);
  };

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/app/offerings"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} /> Back to catalog
        </Link>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            if (confirm("Delete this offering?")) {
              store.deleteOffering(id);
              router.push("/app/offerings");
            }
          }}
          className="text-destructive hover:bg-destructive/10 gap-1.5"
        >
          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} /> Delete
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-medium">Edit {existingOffering.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Offering name</label>
              <Input required value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full h-10 rounded-[8px] border border-input bg-card px-3 text-base text-foreground"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Price (₹)</label>
                <Input type="number" required value={price} onChange={(e) => setPrice(e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Compare price (₹)</label>
                <Input type="number" value={comparePrice} onChange={(e) => setComparePrice(e.target.value)} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-[8px] border border-input bg-card p-3 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {/* Camera Capture + File Upload Component */}
            <OfferingImagePicker value={imageUrl} onChange={setImageUrl} />

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Tags (comma separated)</label>
              <Input value={tags} onChange={(e) => setTags(e.target.value)} />
            </div>

            <label className="p-3.5 rounded-[10px] border border-border bg-secondary/40 flex items-center justify-between cursor-pointer">
              <div>
                <span className="text-sm font-medium text-foreground block">Today&apos;s special</span>
                <span className="text-xs text-muted-foreground">Pin in customer specials strip</span>
              </div>
              <input
                type="checkbox"
                checked={isSpecial}
                onChange={(e) => setIsSpecial(e.target.checked)}
                className="w-5 h-5 accent-brand rounded cursor-pointer"
              />
            </label>

            <div className="flex items-center justify-between p-4 rounded-[10px] border border-border bg-secondary/40">
              <div>
                <p className="font-medium text-sm text-foreground">Availability</p>
                <p className="text-xs text-muted-foreground">Disable to grey out on guest menus</p>
              </div>
              <Button
                type="button"
                variant={available ? "default" : "destructive"}
                size="sm"
                onClick={() => setAvailable(!available)}
              >
                {available ? "Available" : "Unavailable"}
              </Button>
            </div>

            <Button type="submit" size="lg" className="w-full gap-2">
              {saved ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={1.75} /> Saved
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" strokeWidth={1.5} /> Save changes
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
