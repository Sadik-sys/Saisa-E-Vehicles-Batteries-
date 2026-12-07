
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Product = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  price: number | null;
  image_url: string | null;
  is_available: boolean;
};

export default function AdminDashboard() {
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [checking, setChecking] = useState(true);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Electric Scooter Battery");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    async function checkAdmin() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/admin/login");
        return;
      }

      const { data: admin, error } = await supabase
        .from("admins")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error || !admin) {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      setChecking(false);
      fetchProducts();
    }

    checkAdmin();
  }, [router]);

  async function fetchProducts() {
    setLoading(true);

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Could not load products: " + error.message);
    } else {
      setProducts(data || []);
    }

    setLoading(false);
  }

  function resetForm() {
    setName("");
    setCategory("Electric Scooter Battery");
    setDescription("");
    setPrice("");
    setImage(null);
    setAvailable(true);
    setEditingId(null);
  }

  async function saveProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    let imageUrl: string | null = null;

    const existing = products.find((p) => p.id === editingId);

    if (image) {
      const extension = image.name.split(".").pop()?.toLowerCase() || "jpg";
      const filePath = `${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(filePath, image, { upsert: false });

      if (uploadError) {
        setMessage("Image upload failed: " + uploadError.message);
        setSaving(false);
        return;
      }

      const { data } = supabase.storage
        .from("product-images")
        .getPublicUrl(filePath);

      imageUrl = data.publicUrl;
    } else {
      imageUrl = existing?.image_url || null;
    }

    const productData = {
      name,
      category,
      description,
      price: price ? Number(price) : null,
      image_url: imageUrl,
      is_available: available,
    };

    const result = editingId
      ? await supabase.from("products").update(productData).eq("id", editingId)
      : await supabase.from("products").insert(productData);

    if (result.error) {
      setMessage("Could not save product: " + result.error.message);
    } else {
      setMessage(editingId ? "Product updated successfully!" : "Product added successfully!");
      resetForm();
      await fetchProducts();
    }

    setSaving(false);
  }

  function editProduct(product: Product) {
    setEditingId(product.id);
    setName(product.name);
    setCategory(product.category);
    setDescription(product.description || "");
    setPrice(product.price?.toString() || "");
    setAvailable(product.is_available);
    setImage(null);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteProduct(product: Product) {
    if (!confirm(`Delete ${product.name}? This cannot be undone.`)) return;

    setMessage("");

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", product.id);

    if (error) {
      setMessage("Delete failed: " + error.message);
      return;
    }

    setMessage("Product deleted successfully!");
    await fetchProducts();
  }

  async function toggleAvailability(product: Product) {
    const { error } = await supabase
      .from("products")
      .update({ is_available: !product.is_available })
      .eq("id", product.id);

    if (error) {
      setMessage("Update failed: " + error.message);
    } else {
      await fetchProducts();
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (checking) {
    return <main className="min-h-screen bg-gray-950 p-10 text-white">Checking admin access...</main>;
  }

  return (
    <main className="min-h-screen bg-gray-950 px-4 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">SAISA Electronics</h1>
            <p className="mt-1 text-gray-400">Product Management Dashboard</p>
          </div>
          <button onClick={logout} className="rounded-lg bg-red-600 px-5 py-2 font-semibold hover:bg-red-700">
            Logout
          </button>
        </header>

        {message && (
          <p className="mb-5 rounded-lg bg-gray-800 p-4 text-sm text-blue-300">
            {message}
          </p>
        )}

        <section className="mb-10 rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <h2 className="mb-5 text-xl font-bold">
            {editingId ? "Edit Product" : "Add New Product"}
          </h2>

          <form onSubmit={saveProduct} className="grid gap-4 md:grid-cols-2">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Product name"
              className="rounded-lg border border-gray-700 bg-gray-800 p-3 text-white"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-lg border border-gray-700 bg-gray-800 p-3 text-white"
            >
              <option>Electric Scooter Battery</option>
              <option>Electric Bike Battery</option>
              <option>Electric Auto Battery</option>
              <option>Other Battery</option>
            </select>

            <input
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price in ₹"
              className="rounded-lg border border-gray-700 bg-gray-800 p-3 text-white"
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files?.[0] || null)}
              className="rounded-lg border border-gray-700 bg-gray-800 p-3 text-white"
            />

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Product description"
              rows={3}
              className="rounded-lg border border-gray-700 bg-gray-800 p-3 text-white md:col-span-2"
            />

            <label className="flex items-center gap-3 text-gray-300 md:col-span-2">
              <input
                type="checkbox"
                checked={available}
                onChange={(e) => setAvailable(e.target.checked)}
              />
              Product available for customers
            </label>

            <div className="flex flex-wrap gap-3 md:col-span-2">
              <button
                disabled={saving}
                type="submit"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? "Saving..." : editingId ? "Update Product" : "Add Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg bg-gray-700 px-6 py-3"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold">Your Products ({products.length})</h2>
            <button onClick={fetchProducts} className="rounded-lg bg-gray-800 px-4 py-2 hover:bg-gray-700">
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="text-gray-400">Loading products...</p>
          ) : products.length === 0 ? (
            <p className="rounded-xl border border-gray-800 bg-gray-900 p-6 text-gray-400">
              No products added yet. Add your first product above.
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <article key={product.id} className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900">
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.name} className="h-48 w-full object-cover" />
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-gray-800 text-gray-500">
                      No product image
                    </div>
                  )}

                  <div className="p-5">
                    <h3 className="text-lg font-bold">{product.name}</h3>
                    <p className="mt-1 text-sm text-gray-400">{product.category}</p>
                    <p className="mt-3 text-lg font-semibold text-green-400">
                      {product.price !== null ? `₹${product.price}` : "Price on request"}
                    </p>
                    <p className="mt-2 text-sm text-gray-400">{product.description}</p>

                    <p className={`mt-3 text-sm ${product.is_available ? "text-green-400" : "text-red-400"}`}>
                      {product.is_available ? "Available" : "Unavailable"}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button onClick={() => editProduct(product)} className="rounded-lg bg-blue-600 px-3 py-2 text-sm">
                        Edit
                      </button>
                      <button onClick={() => toggleAvailability(product)} className="rounded-lg bg-gray-700 px-3 py-2 text-sm">
                        {product.is_available ? "Mark unavailable" : "Mark available"}
                      </button>
                      <button onClick={() => deleteProduct(product)} className="rounded-lg bg-red-600 px-3 py-2 text-sm">
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
