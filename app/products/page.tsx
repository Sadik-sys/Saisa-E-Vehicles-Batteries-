"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Product = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  price: number | string | null;
  image_url: string | null;
  is_available: boolean;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      const { data, error } = await supabase
        .from("products")
        .select("*");

      if (error) {
        setError("Unable to load products. Please try again later.");
      } else {
        setProducts((data || []) as Product[]);
      }

      setLoading(false);
    }

    loadProducts();
  }, []);

  function goBack() {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = "/";
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "50px 20px",
        background: "#f8fafc",
      }}
    >
      <div
        style={{
          maxWidth: "1150px",
          margin: "0 auto",
        }}
      >
        <button
          type="button"
          onClick={goBack}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 16px",
            border: "1px solid #16a34a",
            borderRadius: "7px",
            background: "#16a34a",
            color: "#ffffff",
            fontWeight: 700,
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          ← Back
        </button>

        <header style={{ margin: "35px 0" }}>
          <p
            style={{
              color: "#16a34a",
              fontWeight: 700,
              letterSpacing: "2px",
            }}
          >
            SAISA ELECTRONICS
          </p>

          <h1
            style={{
              fontSize: "clamp(30px, 5vw, 46px)",
              fontWeight: 800,
              color: "#102a43",
              margin: "10px 0",
            }}
          >
            Our Products
          </h1>

          <p
            style={{
              color: "#52606d",
              lineHeight: 1.7,
            }}
          >
            Explore our battery solutions and products.
            Contact SAISA for specifications and quotations.
          </p>
        </header>

        {loading && <p>Loading products...</p>}

        {error && <p style={{ color: "#dc2626" }}>{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p>No products are available right now. Please contact SAISA.</p>
        )}

        {!loading && products.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "24px",
            }}
          >
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                style={{
                  display: "block",
                  background: "#fff",
                  borderRadius: "14px",
                  overflow: "hidden",
                  textDecoration: "none",
                  color: "#102a43",
                  border: "1px solid #e2e8f0",
                }}
              >
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "220px",
                      objectFit: "contain",
                      background: "#fff",
                      padding: "12px",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      height: "220px",
                      display: "grid",
                      placeItems: "center",
                      background: "#f1f5f9",
                      color: "#64748b",
                    }}
                  >
                    No image available
                  </div>
                )}

                <div style={{ padding: "20px" }}>
                  <p
                    style={{
                      color: "#16a34a",
                      fontSize: "13px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                    }}
                  >
                    {product.category}
                  </p>

                  <h2
                    style={{
                      fontSize: "20px",
                      fontWeight: 800,
                      margin: "10px 0",
                    }}
                  >
                    {product.name}
                  </h2>

                  <p
                    style={{
                      color: "#64748b",
                      lineHeight: 1.6,
                    }}
                  >
                    {product.description || "Contact us for product details."}
                  </p>

                  <p
                    style={{
                      fontSize: "19px",
                      fontWeight: 800,
                      marginTop: "15px",
                    }}
                  >
                    {product.price !== null && product.price !== ""
                      ? `₹${Number(product.price).toLocaleString("en-IN")}`
                      : "Price on request"}
                  </p>

                  <p
                    style={{
                      color: product.is_available ? "#16a34a" : "#dc2626",
                      fontWeight: 700,
                      marginTop: "10px",
                    }}
                  >
                    {product.is_available
                      ? "Available"
                      : "Currently unavailable"}
                  </p>

                  <p
                    style={{
                      color: "#16a34a",
                      fontWeight: 700,
                      marginTop: "15px",
                    }}
                  >
                    View Product Details →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
