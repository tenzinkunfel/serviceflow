"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Check,
  X,
  Edit,
  Trash2,
  Image as ImageIcon,
  ArrowUpDown,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { store } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { Item, Category } from "@/types/database.types";

export default function MenuManagerPage() {
  const [categories, setCategories] = useState<Category[]>(store.getCategories());
  const [items, setItems] = useState<Item[]>(store.getItems());
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Category Modal State
  const [newCategoryModal, setNewCategoryModal] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [categoryDesc, setCategoryDesc] = useState("");

  // New Item Modal State
  const [newItemModal, setNewItemModal] = useState(false);
  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("");
  const [itemComparePrice, setItemComparePrice] = useState("");
  const [itemCategoryId, setItemCategoryId] = useState(categories[0]?.id || "");
  const [itemDescription, setItemDescription] = useState("");
  const [itemImageUrl, setItemImageUrl] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggleAvailability = (itemId: string, itemName: string) => {
    const updated = store.toggleItemAvailability(itemId);
    if (updated) {
      setItems(store.getItems());
      showToast(`${itemName} is now ${updated.available ? "AVAILABLE" : "UNAVAILABLE (86'd)"}`);
    }
  };

  const handleDeleteItem = (itemId: string, itemName: string) => {
    if (confirm(`Are you sure you want to delete "${itemName}"?`)) {
      store.deleteItem(itemId);
      setItems(store.getItems());
      showToast(`Deleted ${itemName}`);
    }
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryName) return;
    store.addCategory(categoryName, categoryDesc);
    setCategories(store.getCategories());
    setCategoryName("");
    setCategoryDesc("");
    setNewCategoryModal(false);
    showToast(`Created category "${categoryName}"`);
  };

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !itemPrice) return;
    store.addItem({
      category_id: itemCategoryId || categories[0]?.id,
      name: itemName,
      price: parseFloat(itemPrice),
      compare_at_price: itemComparePrice ? parseFloat(itemComparePrice) : null,
      description: itemDescription,
      image_url: itemImageUrl || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
      available: true,
      sort_order: items.length + 1,
      tags: [],
    });
    setItems(store.getItems());
    setItemName("");
    setItemPrice("");
    setItemComparePrice("");
    setItemDescription("");
    setItemImageUrl("");
    setNewItemModal(false);
    showToast(`Created item "${itemName}"`);
  };

  // Filter items
  const filteredItems = items.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category_id === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Toast banner */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-4">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">Menu Manager</h1>
          <p className="text-sm text-muted-foreground">
            Control items, categories, pricing, and availability status
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setNewCategoryModal(true)}
            className="flex-1 sm:flex-none text-xs gap-1.5"
          >
            + Add Category
          </Button>
          <Button
            size="sm"
            onClick={() => setNewItemModal(true)}
            className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 text-white text-xs gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Item
          </Button>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
            selectedCategory === "all"
              ? "bg-blue-600 text-white"
              : "bg-muted text-muted-foreground hover:text-foreground"
          }`}
        >
          All Items ({items.length})
        </button>
        {categories.map((cat) => {
          const count = items.filter((i) => i.category_id === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? "bg-blue-600 text-white"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Input
          placeholder="Search items by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
        <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
      </div>

      {/* Items Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => (
          <Card key={item.id} className="overflow-hidden shadow-xs hover:shadow-md transition-shadow">
            <div className="relative h-40 bg-slate-100 dark:bg-slate-800">
              {item.image_url ? (
                <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  <ImageIcon className="w-8 h-8 opacity-40" />
                </div>
              )}

              {/* Status Badge */}
              <div className="absolute top-3 left-3">
                <Badge variant={item.available ? "success" : "destructive"} className="text-[10px] font-bold">
                  {item.available ? "AVAILABLE" : "UNAVAILABLE"}
                </Badge>
              </div>

              {/* Compare price tag */}
              {item.compare_at_price && item.compare_at_price > item.price && (
                <div className="absolute top-3 right-3 bg-rose-600 text-white px-2 py-0.5 rounded-md text-[10px] font-bold">
                  SALE
                </div>
              )}
            </div>

            <div className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-base text-foreground">{item.name}</h4>
                  <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{item.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-black text-base text-foreground">{formatCurrency(item.price)}</div>
                  {item.compare_at_price && (
                    <div className="text-xs text-muted-foreground line-through">
                      {formatCurrency(item.compare_at_price)}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons with 44px+ touch heights */}
              <div className="pt-2 border-t border-border flex items-center justify-between gap-2">
                <Button
                  size="sm"
                  variant={item.available ? "outline" : "default"}
                  onClick={() => handleToggleAvailability(item.id, item.name)}
                  className={`text-xs flex-1 ${
                    !item.available ? "bg-emerald-600 hover:bg-emerald-700 text-white" : ""
                  }`}
                >
                  {item.available ? "Mark 86'd / Out" : "Make Available"}
                </Button>

                <Link href={`/app/menu/${item.id}`}>
                  <Button size="icon" variant="outline" className="h-9 w-9">
                    <Edit className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </Link>

                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => handleDeleteItem(item.id, item.name)}
                  className="h-9 w-9 text-rose-600 hover:text-rose-700 hover:bg-rose-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Category Modal */}
      {newCategoryModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <Card className="w-full max-w-md shadow-2xl animate-in zoom-in-95">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Add Menu Category</CardTitle>
              <button onClick={() => setNewCategoryModal(false)}>
                <X className="w-5 h-5 text-muted-foreground hover:text-foreground" />
              </button>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateCategory} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category Name *</label>
                  <Input
                    required
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                    placeholder="e.g. Sourdough Pizzas, Desserts, Facial Care"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description (Optional)</label>
                  <Input
                    value={categoryDesc}
                    onChange={(e) => setCategoryDesc(e.target.value)}
                    placeholder="Brief intro shown to customers"
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Save Category
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Add Item Modal */}
      {newItemModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <Card className="w-full max-w-lg shadow-2xl animate-in zoom-in-95 my-8">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Add New Item</CardTitle>
              <button onClick={() => setNewItemModal(false)}>
                <X className="w-5 h-5 text-muted-foreground hover:text-foreground" />
              </button>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateItem} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Item / Service Name *</label>
                  <Input
                    required
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    placeholder="e.g. Smoked BBQ Ribs"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <select
                    value={itemCategoryId}
                    onChange={(e) => setItemCategoryId(e.target.value)}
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
                    <Input
                      type="number"
                      required
                      value={itemPrice}
                      onChange={(e) => setItemPrice(e.target.value)}
                      placeholder="350"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Original / Strikethrough (₹)</label>
                    <Input
                      type="number"
                      value={itemComparePrice}
                      onChange={(e) => setItemComparePrice(e.target.value)}
                      placeholder="400 (Optional)"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <textarea
                    rows={2}
                    value={itemDescription}
                    onChange={(e) => setItemDescription(e.target.value)}
                    placeholder="Ingredients, preparation notes, allergen information..."
                    className="w-full rounded-lg border border-input bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Photo Image URL</label>
                  <Input
                    value={itemImageUrl}
                    onChange={(e) => setItemImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Add Item to Menu
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
