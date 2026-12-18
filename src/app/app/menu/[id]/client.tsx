"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Trash2, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { store } from "@/lib/store";

export default function ItemEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const existingItem = store.getItemById(id);
  const categories = store.getCategories();

  const [name, setName] = useState(existingItem?.name || "");
  const [price, setPrice] = useState(existingItem?.price?.toString() || "");
  const [comparePrice, setComparePrice] = useState(existingItem?.compare_at_price?.toString() || "");
  const [categoryId, setCategoryId] = useState(existingItem?.category_id || categories[0]?.id || "");
  const [description, setDescription] = useState(existingItem?.description || "");
  const [imageUrl, setImageUrl] = useState(existingItem?.image_url || "");
  const [available, setAvailable] = useState(existingItem?.available ?? true);
  const [tags, setTags] = useState(existingItem?.tags?.join(", ") || "");

  const [saved, setSaved] = useState(false);

  if (!existingItem) {
    return (
      <div className="p-8 text-center space-y-4">
        <p className="text-muted-foreground">Item not found.</p>
        <Link href="/app/menu">
          <Button variant="outline">Back to Menu</Button>
        </Link>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    store.updateItem(id, {
      name,
      price: parseFloat(price) || 0,
      compare_at_price: comparePrice ? parseFloat(comparePrice) : null,
      category_id: categoryId,
      description,
      image_url: imageUrl,
      available,
      tags: tags.split(",").map((t: string) => t.trim()).filter(Boolean),
    });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      router.push("/app/menu");
    }, 800);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/app/menu" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" /> Back to Menu
        </Link>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            if (confirm("Delete this item?")) {
              store.deleteItem(id);
              router.push("/app/menu");
            }
          }}
          className="text-rose-600 hover:text-rose-700 hover:bg-rose-50"
        >
          <Trash2 className="w-3.5 h-3.5 mr-1" /> Delete
        </Button>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Edit Item: {existingItem.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium">Item Name *</label>
              <Input required value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full h-11 rounded-lg border border-input bg-background px-3 text-base"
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
                <label className="text-sm font-medium">Selling Price (₹) *</label>
                <Input type="number" required value={price} onChange={(e) => setPrice(e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Compare / Was Price (₹)</label>
                <Input type="number" value={comparePrice} onChange={(e) => setComparePrice(e.target.value)} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Description & Notes</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-input bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Photo Image URL</label>
              <Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
              {imageUrl && (
                <div className="mt-2 w-28 h-28 rounded-xl overflow-hidden border border-border">
                  <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Tags (comma separated)</label>
              <Input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="Bestseller, Spicy, Vegan, Chef Special"
              />
            </div>

            <div className="pt-2 flex items-center justify-between p-4 rounded-xl border border-border bg-muted/20">
              <div>
                <p className="font-semibold text-sm">Item Availability</p>
                <p className="text-xs text-muted-foreground">Turn off to mark unavailable on customer menus</p>
              </div>
              <Button
                type="button"
                variant={available ? "default" : "destructive"}
                size="sm"
                onClick={() => setAvailable(!available)}
                className="text-xs font-bold"
              >
                {available ? "AVAILABLE" : "UNAVAILABLE"}
              </Button>
            </div>

            <Button type="submit" size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2">
              {saved ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" /> Saved!
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" /> Save Changes
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
