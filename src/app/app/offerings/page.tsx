"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search, Check, Edit, Trash2, Image as ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { OfferingImagePicker } from "@/components/offerings/offering-image-picker";
import { store } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { Offering, Category } from "@/types/database.types";

export default function OfferingsCatalogPage() {
  const [categories, setCategories] = useState<Category[]>(store.getCategories());
  const [offerings, setOfferings] = useState<Offering[]>(store.getOfferings());
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Category Modal
  const [newCatModal, setNewCatModal] = useState(false);
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");

  // New Offering Modal
  const [newOffModal, setNewOffModal] = useState(false);
  const [offName, setOffName] = useState("");
  const [offPrice, setOffPrice] = useState("");
  const [offComparePrice, setOffComparePrice] = useState("");
  const [offCatId, setOffCatId] = useState(categories[0]?.id || "");
  const [offDesc, setOffDesc] = useState("");
  const [offImageUrl, setOffImageUrl] = useState("");
  const [offIsSpecial, setOffIsSpecial] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggleAvailability = (id: string, name: string) => {
    const updated = store.toggleOfferingAvailability(id);
    if (updated) {
      setOfferings(store.getOfferings());
      showToast(`${name} marked ${updated.available ? "available" : "unavailable"}`);
    }
  };

  const handleDeleteOffering = (id: string, name: string) => {
    if (confirm(`Delete "${name}" from the catalog?`)) {
      store.deleteOffering(id);
      setOfferings(store.getOfferings());
      showToast(`Removed ${name}`);
    }
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName) return;
    store.addCategory(catName, catDesc);
    setCategories(store.getCategories());
    setCatName("");
    setCatDesc("");
    setNewCatModal(false);
    showToast(`Added category "${catName}"`);
  };

  const handleCreateOffering = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offName || !offPrice) return;
    store.addOffering({
      category_id: offCatId || categories[0]?.id,
      name: offName,
      price: parseFloat(offPrice),
      compare_at_price: offComparePrice ? parseFloat(offComparePrice) : null,
      description: offDesc,
      image_url:
        offImageUrl ||
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
      available: true,
      is_special: offIsSpecial,
      sort_order: offerings.length + 1,
      tags: offIsSpecial ? ["Special"] : [],
    });
    setOfferings(store.getOfferings());
    setOffName("");
    setOffPrice("");
    setOffComparePrice("");
    setOffDesc("");
    setOffImageUrl("");
    setOffIsSpecial(false);
    setNewOffModal(false);
    showToast(`Added "${offName}" to catalog`);
  };

  const filteredOfferings = offerings.filter((off) => {
    const matchesCategory = selectedCategory === "all" || off.category_id === selectedCategory;
    const matchesSearch = off.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-6">
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-foreground text-primary-foreground px-4 py-2.5 rounded-[10px] shadow-[0_8px_24px_rgba(28,25,23,0.16)] text-xs font-medium flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" strokeWidth={1.75} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
            Offerings & catalog
          </h1>
          <p className="text-sm text-muted-foreground">
            Add offerings with camera or uploaded photos, set specials, and toggle availability
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setNewCatModal(true)}
            className="flex-1 sm:flex-none gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
            Add category
          </Button>
          <Button
            size="sm"
            onClick={() => setNewOffModal(true)}
            className="flex-1 sm:flex-none gap-1.5"
          >
            <Plus className="w-4 h-4" strokeWidth={1.75} />
            New offering
          </Button>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`px-3 py-1.5 rounded-[8px] text-xs font-medium whitespace-nowrap transition-colors min-h-[36px] ${
            selectedCategory === "all"
              ? "bg-foreground text-primary-foreground"
              : "bg-secondary text-muted-foreground hover:text-foreground"
          }`}
        >
          All ({offerings.length})
        </button>
        {categories.map((cat) => {
          const count = offerings.filter((o) => o.category_id === cat.id).length;
          return (
            <button
              type="button"
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-[8px] text-xs font-medium whitespace-nowrap transition-colors min-h-[36px] ${
                selectedCategory === cat.id
                  ? "bg-foreground text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Input
          placeholder="Search offerings"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
        <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-3" strokeWidth={1.5} />
      </div>

      {/* Offerings Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredOfferings.map((offering) => (
          <Card key={offering.id} className="overflow-hidden flex flex-col justify-between">
            <div>
              <div className="relative h-44 bg-secondary border-b border-border">
                {offering.image_url ? (
                  <img
                    src={offering.image_url}
                    alt={offering.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <ImageIcon className="w-6 h-6 opacity-40" strokeWidth={1.5} />
                  </div>
                )}

                <div className="absolute top-3 left-3 flex gap-1.5">
                  <Badge variant={offering.available ? "success" : "destructive"} className="bg-card/95 backdrop-blur-xs">
                    {offering.available ? "Available" : "Unavailable"}
                  </Badge>
                  {offering.is_special && (
                    <Badge variant="brand" className="bg-card/95 backdrop-blur-xs">
                      Special
                    </Badge>
                  )}
                </div>
              </div>

              <div className="p-4 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-medium text-base text-foreground leading-snug">
                    {offering.name}
                  </h2>
                  <div className="text-right shrink-0 font-mono tabular-nums">
                    <div className="font-medium text-sm text-foreground">
                      {formatCurrency(offering.price)}
                    </div>
                    {offering.compare_at_price && (
                      <div className="text-xs text-muted-foreground line-through">
                        {formatCurrency(offering.compare_at_price)}
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {offering.description}
                </p>
              </div>
            </div>

            <div className="px-4 pb-4 pt-3 border-t border-border flex items-center justify-between gap-2">
              <Button
                size="sm"
                variant={offering.available ? "outline" : "default"}
                onClick={() => handleToggleAvailability(offering.id, offering.name)}
                className="flex-1 min-h-[44px]"
              >
                {offering.available ? "Mark unavailable" : "Mark available"}
              </Button>

              <Link href={`/app/offerings/${offering.id}`}>
                <Button size="icon" variant="outline" className="h-11 w-11" aria-label={`Edit ${offering.name}`}>
                  <Edit className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                </Button>
              </Link>

              <Button
                size="icon"
                variant="outline"
                onClick={() => handleDeleteOffering(offering.id, offering.name)}
                className="h-11 w-11 text-destructive hover:bg-destructive/10"
                aria-label={`Delete ${offering.name}`}
              >
                <Trash2 className="w-4 h-4" strokeWidth={1.5} />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Category Modal */}
      {newCatModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <Card className="w-full max-w-md shadow-[0_16px_40px_rgba(28,25,23,0.16)]">
            <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border">
              <CardTitle className="text-lg font-medium">New category</CardTitle>
              <button
                type="button"
                onClick={() => setNewCatModal(false)}
                className="p-2 rounded-[8px] hover:bg-secondary text-muted-foreground"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </CardHeader>
            <CardContent className="pt-5">
              <form onSubmit={handleCreateCategory} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Category name</label>
                  <Input
                    required
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    placeholder="Beverages, Hair care, or Room dining"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Description (optional)</label>
                  <Input
                    value={catDesc}
                    onChange={(e) => setCatDesc(e.target.value)}
                    placeholder="Short subtitle shown under category"
                  />
                </div>
                <Button type="submit" className="w-full">
                  Save category
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Add Offering Modal with Camera + Upload */}
      {newOffModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <Card className="w-full max-w-lg my-8 shadow-[0_16px_40px_rgba(28,25,23,0.16)]">
            <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border">
              <CardTitle className="text-lg font-medium">New offering</CardTitle>
              <button
                type="button"
                onClick={() => setNewOffModal(false)}
                className="p-2 rounded-[8px] hover:bg-secondary text-muted-foreground"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </CardHeader>
            <CardContent className="pt-5">
              <form onSubmit={handleCreateOffering} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Offering name</label>
                  <Input
                    required
                    value={offName}
                    onChange={(e) => setOffName(e.target.value)}
                    placeholder="Spanish Vanilla Ristretto"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Category</label>
                  <select
                    value={offCatId}
                    onChange={(e) => setOffCatId(e.target.value)}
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
                    <Input
                      type="number"
                      required
                      value={offPrice}
                      onChange={(e) => setOffPrice(e.target.value)}
                      placeholder="240"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Compare price (₹)</label>
                    <Input
                      type="number"
                      value={offComparePrice}
                      onChange={(e) => setOffComparePrice(e.target.value)}
                      placeholder="Optional"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Description</label>
                  <textarea
                    rows={2}
                    value={offDesc}
                    onChange={(e) => setOffDesc(e.target.value)}
                    placeholder="Ingredients, duration, or serving notes"
                    className="w-full rounded-[8px] border border-input bg-card p-3 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                {/* Camera Capture + File Upload Component */}
                <OfferingImagePicker value={offImageUrl} onChange={setOffImageUrl} />

                <label className="p-3.5 rounded-[10px] border border-border bg-secondary/40 flex items-center justify-between cursor-pointer">
                  <div>
                    <span className="text-sm font-medium text-foreground block">
                      Feature as today&apos;s special
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Pin at the top of customer menus
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={offIsSpecial}
                    onChange={(e) => setOffIsSpecial(e.target.checked)}
                    className="w-5 h-5 accent-brand rounded cursor-pointer"
                  />
                </label>

                <Button type="submit" size="lg" className="w-full">
                  Add offering to catalog
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
