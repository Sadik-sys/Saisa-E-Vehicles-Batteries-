
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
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

export default function ProductDetailsPage() {
  const params = useParams();
  const id = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProduct() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) {
        setError("Unable to load product details.");
      } else if (!data) {
        setError("Product not found.");
      } else {
        setProduct(data as Product);
      }

      setLoading(false);
    }

    if (id) loadProduct();
  }, [id]);

  if (loading) {
    return (
      <main style={{ padding: "50px", textAlign: "center" }}>
        Loading product details...
      </main>
    );
  }

  if (error || !product) {
    return (
      <main style={{ padding: "50px", textAlign: "center" }}>
        <h2>{error || "Product not found."}</h2>
        <Link href="/" style={{ color: "#16a34a" }}>
          Back to Home
        </Link>
      </main>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hello SAISA, I am interested in ${product.name}. Please share more details and a quotation.`
  );

  return (
    <main style={{
      maxWidth: "1100px",
      margin: "0 auto",
      padding: "40px 20px"
    }}>
      <Link href="/" style={{
        color: "#16a34a",
        textDecoration: "none",
        fontWeight: 600
      }}>
        ← Back to Home
      </Link>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "35px",
        alignItems: "start",
        marginTop: "30px"
      }}>
        <div>
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              style={{
                width: "100%",
                maxHeight: "450px",
                objectFit: "contain",
                background: "#fff",
                borderRadius: "14px"
              }}
            />
          ) : (
            <div style={{
              minHeight: "300px",
              display: "grid",
              placeItems: "center",
              background: "#f3f4f6",
              borderRadius: "14px",
              color: "#555"
            }}>
              No product image available
            </div>
          )}
        </div>

        <section>
          <p style={{
            color: "#16a34a",
            fontWeight: 700,
            textTransform: "uppercase"
          }}>
            {product.category}
          </p>

          <h1 style={{
            fontSize: "32px",
            fontWeight: 800,
            margin: "12px 0"
          }}>
            {product.name}
          </h1>

          <p style={{
            fontSize: "25px",
            fontWeight: 700,
            margin: "20px 0"
          }}>
            {product.price !== null && product.price !== ""
              ? `₹${Number(product.price).toLocaleString("en-IN")}`
              : "Price on request"}
          </p>

          <p style={{ lineHeight: 1.8, marginBottom: "20px" }}>
            {product.description || "Contact SAISA for product specifications and more information."}
          </p>

          <p style={{
            fontWeight: 700,
            color: product.is_available ? "#16a34a" : "#dc2626"
          }}>
            {product.is_available ? "Available" : "Currently unavailable"}
          </p>

          <a
            href={`https://wa.me/919652583254?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              marginTop: "25px",
              padding: "14px 24px",
              background: "#16a34a",
              color: "#fff",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: 700
            }}
          >
            Enquire on WhatsApp
          </a>
        </section>
      </div>
    </main>
  );
}
