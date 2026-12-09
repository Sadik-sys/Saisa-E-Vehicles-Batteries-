
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const phone = "8919436469";
const whatsapp = "919652583254";

const whatsappMessage = encodeURIComponent(
  "Hello SAISA, I would like to enquire about your battery solutions."
);

const chargerWhatsappMessage = encodeURIComponent(
  "Hello SAISA, I would like to enquire about EV charger sales or faulty charger replacement. I need a charger for my electric vehicle. Please help me."
);

const products = [
  {
    number: "01",
    title: "Electric Scooter Batteries",
    teTitle: "ఎలక్ట్రిక్ స్కూటర్ బ్యాటరీలు",
    description:
      "Lithium-ion battery solutions for electric scooters, based on your vehicle and usage requirements.",
    teDescription:
      "మీ స్కూటర్ మరియు వినియోగ అవసరాలకు అనుగుణంగా లిథియం-అయాన్ బ్యాటరీ పరిష్కారాలు.",
  },
  {
    number: "02",
    title: "Electric Bike Batteries",
    teTitle: "ఎలక్ట్రిక్ బైక్ బ్యాటరీలు",
    description:
      "Custom battery packs designed around the needs of electric bikes.",
    teDescription:
      "ఎలక్ట్రిక్ బైక్ అవసరాలకు అనుగుణంగా ప్రత్యేకంగా రూపొందించిన బ్యాటరీలు.",
  },
  {
    number: "03",
    title: "Electric Auto Batteries",
    teTitle: "ఎలక్ట్రిక్ ఆటో బ్యాటరీలు",
    description:
      "Battery solutions for electric autos, with requirements discussed before manufacturing.",
    teDescription:
      "తయారీకి ముందు మీ అవసరాలను తెలుసుకుని ఎలక్ట్రిక్ ఆటోల కోసం బ్యాటరీ పరిష్కారాలు.",
  },
  {
    number: "04",
    title: "Custom Lithium-Ion Packs",
    teTitle: "కస్టమ్ లిథియం-అయాన్ బ్యాటరీలు",
    description:
      "Made-to-requirement battery packs for your specific application.",
    teDescription:
      "మీ ప్రత్యేక అవసరాలకు అనుగుణంగా తయారు చేసే బ్యాటరీ ప్యాక్‌లు.",
  },
  {
    number: "05",
    title: "Other EV Battery Solutions",
    teTitle: "ఇతర EV బ్యాటరీ పరిష్కారాలు",
    description:
      "Talk to our team about your electric vehicle battery requirements.",
    teDescription:
      "మీ ఎలక్ట్రిక్ వాహన బ్యాటరీ అవసరాల గురించి మా బృందంతో మాట్లాడండి.",
  },
  {
    number: "06",
    title: "EV Chargers for Bikes, Scooters & Autos",
    teTitle: "బైక్‌లు, స్కూటర్లు మరియు ఆటోల కోసం EV ఛార్జర్లు",
    description:
      "Chargers for electric bikes, scooters, autos and other non-car electric vehicles. Available for all EV brands. Contact us to find a charger compatible with your vehicle.",
    teDescription:
      "ఎలక్ట్రిక్ బైక్‌లు, స్కూటర్లు, ఆటోలు మరియు ఇతర ఎలక్ట్రిక్ వాహనాల కోసం అన్ని బ్రాండ్ల ఛార్జర్లు అందుబాటులో ఉన్నాయి. మీ వాహనానికి సరిపోయే ఛార్జర్ కోసం మమ్మల్ని సంప్రదించండి.",
  },
];

const services = [
  ["Lithium-ion battery manufacturing", "లిథియం-అయాన్ బ్యాటరీల తయారీ"],
  ["Custom battery design", "ప్రత్యేక బ్యాటరీ డిజైన్"],
  ["Bulk orders and supply", "బల్క్ ఆర్డర్లు మరియు సరఫరా"],
  ["Battery repair and servicing", "బ్యాటరీ మరమ్మతులు మరియు సర్వీసింగ్"],
  ["Warranty support", "వారంటీ సహాయం"],
  [
    "EV charger sales and faulty charger replacement – all brands",
    "అన్ని బ్రాండ్ల EV ఛార్జర్ల అమ్మకం మరియు పాడైన ఛార్జర్ల మార్పిడి",
  ],
];

type DatabaseProduct = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  price: number | string | null;
  image_url: string | null;
  is_available: boolean;
  created_at: string;
};

export default function Home() {
  const [language, setLanguage] = useState<"en" | "te">("en");
  const [dbProducts, setDbProducts] = useState<DatabaseProduct[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);

  const te = language === "te";

  useEffect(() => {
    async function loadProducts() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("is_available", true)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error loading products:", error.message);
      } else {
        setDbProducts((data || []) as DatabaseProduct[]);
      }

      setProductsLoading(false);
    }

    loadProducts();
  }, []);

  return (
    <main>
      {/* HEADER */}
      <header className="site-header">
        <a className="brand" href="#home" aria-label="SAISA home">
          <span className="brand-mark">S</span>
          <span>
            <strong>SAISA</strong>
            <small>Electrical Vehicles &amp; Batteries</small>
          </span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#about">{te ? "మా గురించి" : "About"}</a>
          <a href="#products">{te ? "ఉత్పత్తులు" : "Products"}</a>
          <a href="#services">{te ? "సేవలు" : "Services"}</a>
          <a href="#quality">{te ? "నాణ్యత" : "Quality"}</a>
          <a href="#contact">{te ? "సంప్రదించండి" : "Contact"}</a>
        </nav>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              border: "1px solid #a3e63570",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            <button
              type="button"
              onClick={() => setLanguage("en")}
              style={{
                padding: "10px 12px",
                border: "none",
                cursor: "pointer",
                background: !te ? "#a3e635" : "transparent",
                color: !te ? "#090d18" : "#ffffff",
                fontWeight: 700,
              }}
            >
              EN
            </button>

            <button
              type="button"
              onClick={() => setLanguage("te")}
              style={{
                padding: "10px 12px",
                border: "none",
                cursor: "pointer",
                background: te ? "#a3e635" : "transparent",
                color: te ? "#090d18" : "#ffffff",
                fontWeight: 700,
              }}
            >
              తెలుగు
            </button>
          </div>

          {/* ADMIN LOGIN LINK */}
          <a
            href="/admin/login"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "10px 13px",
              border: "1px solid #a3e635",
              borderRadius: "4px",
              color: "#a3e635",
              textDecoration: "none",
              fontSize: "13px",
              fontWeight: 700,
              whiteSpace: "nowrap",
            }}
          >
            {te ? "అడ్మిన్" : "Admin Login"}
          </a>

          <a
            className="header-cta"
            href={`https://wa.me/${whatsapp}?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
          >
            {te ? "ధర తెలుసుకోండి" : "Get a Quote"} <span>↗</span>
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-glow" />

        <div className="hero-content">
          <p className="eyebrow">
            <span />
            {te
              ? "మీ ఎలక్ట్రిక్ ప్రయాణానికి శక్తి"
              : "POWERING YOUR ELECTRIC JOURNEY"}
          </p>

          <h1 className="hero-animated-title">
            <span className="hero-line-one">Pure Lithium-</span>
            <span className="hero-line-two">Pure Power.</span>
          </h1>

          <p className="hero-copy">
            {te
              ? "ఎలక్ట్రిక్ వాహనాల కోసం నమ్మకమైన లిథియం-అయాన్ బ్యాటరీ పరిష్కారాలు. జాగ్రత్తగా తయారు చేసి, డెలివరీకి ముందు పరీక్షిస్తాము."
              : "Reliable, requirement-based lithium-ion battery solutions for electric vehicles. Built with care. Tested before delivery."}
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#products">
              {te ? "ఉత్పత్తులను చూడండి" : "Explore Products"} <span>→</span>
            </a>

            <a className="button button-outline" href={`tel:${phone}`}>
              {te ? "SAISA కు కాల్ చేయండి" : "Call SAISA"}
            </a>
          </div>

          <div className="hero-note">
            <span className="pulse-dot" />
            {te
              ? "కస్టమ్ బ్యాటరీ పరిష్కారాలు · మాచర్ల, ఆంధ్రప్రదేశ్"
              : "Custom battery solutions · Macharla, Andhra Pradesh"}
          </div>
        </div>

        <div className="hero-art" aria-label="Decorative battery illustration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="battery">
            <div className="battery-cap" />
            <div className="battery-inner">
              <div className="battery-symbol">ϟ</div>
              <span>SAISA</span>
              <small>LITHIUM POWER</small>
              <div className="battery-level">
                <i /><i /><i /><i />
              </div>
            </div>
          </div>

          <div className="floating-tag tag-top">
            {te ? "మీ అవసరాలకు అనుగుణంగా" : "ENGINEERED FOR YOUR NEEDS"}
          </div>

          <div className="floating-tag tag-bottom">
            <span>✓</span>{" "}
            {te
              ? "డెలివరీకి ముందు పరీక్షించబడుతుంది"
              : "TESTED BEFORE DELIVERY"}
          </div>
        </div>

        <div className="hero-bottom">
          <span>01 / 05</span>
          <span>SAISA BATTERY SOLUTIONS</span>
          <span>{te ? "మరింత చూడండి ↓" : "SCROLL TO EXPLORE ↓"}</span>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust-strip">
        <div>
          <strong>{te ? "ప్రత్యేక తయారీ" : "Custom Built"}</strong>
          <span>
            {te ? "మీ అవసరాలకు అనుగుణంగా" : "Made to your requirements"}
          </span>
        </div>

        <div>
          <strong>{te ? "నాణ్యత పరీక్ష" : "Quality Checked"}</strong>
          <span>
            {te
              ? "ప్రతి బ్యాటరీ డెలివరీకి ముందు పరీక్షించబడుతుంది"
              : "Every pack tested before delivery"}
          </span>
        </div>

        <div>
          <strong>{te ? "కస్టమర్ సపోర్ట్" : "Customer Support"}</strong>
          <span>
            {te ? "మా బృందంతో నేరుగా మాట్లాడండి" : "Talk to our team directly"}
          </span>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section about-section" id="about">
        <div className="section-label">
          01 — {te ? "SAISA గురించి" : "ABOUT SAISA ELECTRICAL"}
        </div>

        <div className="about-grid">
          <div>
            <h2>
              {te ? "ప్రయాణానికి శక్తి." : "Powering movement."}
              <br />
              <em>{te ? "నమ్మకాన్ని నిర్మిస్తూ." : "Building trust."}</em>
            </h2>
          </div>

          <div className="about-copy">
            <p className="about-main-text">
              <strong>SAISA Electrical Vehicles &amp; Batteries</strong>{" "}
              {te
                ? "ఎలక్ట్రిక్ వాహనాలు మరియు కస్టమర్ల ప్రత్యేక అవసరాల కోసం లిథియం-అయాన్ బ్యాటరీలను తయారు చేస్తుంది."
                : "manufactures lithium-ion battery solutions for electric vehicles and other customer-specific applications."}
            </p>

            <p className="about-description">
              {te
                ? "అన్వర్ బాషా నాయకత్వంలో SAISA నమ్మకమైన ఉత్పత్తులు, ఆచరణాత్మక పరిష్కారాలు మరియు కస్టమర్ సేవపై దృష్టి పెడుతుంది. రెండు సంవత్సరాల వ్యాపార అనుభవంతో నాణ్యమైన బ్యాటరీ పరిష్కారాలను అందించడానికి కృషి చేస్తున్నాము."
                : "Led by Anwer Basha, SAISA focuses on reliable products, practical solutions and attentive customer support. With two years of business experience, we work to make quality battery solutions accessible."}
            </p>

            <div className="owner-line">
              <img
                src="/anwer-basha.webp"
                alt="Anwer Basha, Founder and Owner of SAISA"
                className="owner-photo"
                width={150}
                height={150}
              />

              <div className="owner-info">
                <strong>Anwer Basha</strong>
                <small>
                  {te ? "వ్యవస్థాపకుడు & యజమాని, SAISA" : "Founder & Owner, SAISA"}
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="section products-section" id="products">
        <div className="section-label">
          02 — {te ? "మా ఉత్పత్తులు" : "OUR PRODUCTS"}
        </div>

        <div className="section-heading">
          <div>
            <h2>
              {te ? "బ్యాటరీ & EV ఛార్జర్" : "Battery & EV charger"}
              <br />
              <em>{te ? "పరిష్కారాలు." : "solutions for every journey."}</em>
            </h2>
          </div>

          <p>
            {te
              ? "బ్యాటరీలు లేదా ఛార్జర్ల విభాగాన్ని ఎంచుకోండి. తగిన స్పెసిఫికేషన్లు మరియు ధర గురించి మాతో మాట్లాడండి."
              : "Explore our battery and EV charger categories. We will discuss suitable specifications and quotations based on your vehicle and requirements."}
          </p>
        </div>

        {/* BATTERY AND EV CHARGER CATEGORIES */}
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.number}>
              <div className="product-top">
                <span>{product.number}</span>
                <span className="product-icon">ϟ</span>
              </div>

              <h3>{te ? product.teTitle : product.title}</h3>
              <p>{te ? product.teDescription : product.description}</p>

              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                  `Hello SAISA, I am interested in ${product.title}. Please contact me.`
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                {te ? "ధర కోసం సంప్రదించండి" : "Request a Quote"} <span>↗</span>
              </a>
            </article>
          ))}
        </div>

        {/* PRODUCTS ADDED FROM ADMIN DASHBOARD */}
        <div style={{ marginTop: "55px" }}>
          <div className="section-label">
            {te ? "మా అందుబాటులో ఉన్న ఉత్పత్తులు" : "AVAILABLE PRODUCTS"}
          </div>

          <h2 style={{ marginTop: "12px", marginBottom: "25px" }}>
            {te ? "మా బ్యాటరీ కలెక్షన్" : "Our Battery Collection"}
          </h2>

          {productsLoading ? (
            <p className="note">
              {te ? "ఉత్పత్తులు లోడ్ అవుతున్నాయి..." : "Loading products..."}
            </p>
          ) : dbProducts.length === 0 ? (
            <p className="note">
              {te
                ? "ప్రస్తుతం ఉత్పత్తులు అందుబాటులో లేవు. వివరాల కోసం మమ్మల్ని సంప్రదించండి."
                : "No products are currently listed. Please contact us for details."}
            </p>
          ) : (
            <>
              <div className="product-grid admin-product-grid">
                {dbProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  {product.image_url && (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "210px",
                        objectFit: "contain",
                        borderRadius: "10px",
                        marginBottom: "18px",
                        background: "#ffffff",
                      }}
                    />
                  )}

                  <div className="product-top">
                    <span>{product.category}</span>
                    <span className="product-icon">ϟ</span>
                  </div>

                  <h3>{product.name}</h3>

                  {product.description && <p>{product.description}</p>}

                  <p style={{ fontWeight: 700, marginTop: "12px" }}>
                    {product.price !== null && product.price !== ""
                      ? `₹${Number(product.price).toLocaleString("en-IN")}`
                      : te
                        ? "ధర కోసం సంప్రదించండి"
                        : "Contact for price"}
                  </p>

                  {/* VIEW DETAILS BUTTON */}
                  <Link
                    href={`/products/${product.id}`}
                    style={{
                      display: "inline-block",
                      marginTop: "12px",
                      marginRight: "10px",
                      padding: "10px 16px",
                      border: "1px solid #a3e635",
                      borderRadius: "6px",
                      color: "#a3e635",
                      textDecoration: "none",
                      fontWeight: 600,
                    }}
                  >
                    {te ? "వివరాలు చూడండి" : "View Details"}
                  </Link>

                  {/* WHATSAPP ENQUIRY BUTTON */}
                  <a
                    href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                      `Hello SAISA, I am interested in ${product.name}. Please share more details.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {te ? "వివరాల కోసం సంప్రదించండి" : "Enquire on WhatsApp"}{" "}
                    <span>↗</span>
                  </a>
                </article>
                ))}
              </div>
              <div className="view-all-products-wrap">
                <Link className="view-all-products" href="/products">
                  {te ? "అన్ని ఉత్పత్తులను చూడండి" : "View All Products"} <span>→</span>
                </Link>
              </div>
            </>
          )}
        </div>

        <p className="note">
          {te
            ? "ఉత్పత్తి స్పెసిఫికేషన్లు, లభ్యత మరియు ధరలు వ్యక్తిగతంగా నిర్ధారించబడతాయి. వివరాల కోసం SAISA ను సంప్రదించండి."
            : "Product specifications, availability and pricing are confirmed individually. Contact SAISA for details."}
        </p>
      </section>

      {/* SERVICES SECTION */}
      <section className="section services-section" id="services">
        <div className="section-label">
          03 — {te ? "మా సేవలు" : "WHAT WE DO"}
        </div>

        <div className="services-layout">
          <div>
            <h2>
              {te ? "ఆలోచన నుంచి" : "From idea"}
              <br />
              <em>{te ? "శక్తి వరకు." : "to energy."}</em>
            </h2>

            <p className="muted">
              {te
                ? "మీ వాహనం మరియు అవసరాలకు అనుగుణంగా బ్యాటరీ సేవలు."
                : "Battery support shaped around your vehicle, application and requirements."}
            </p>
          </div>

          <div className="service-list">
            {services.map((service, index) => (
              <div className="service-item" key={service[0]}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{te ? service[1] : service[0]}</strong>
                <span className="service-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>

        {/* EV CHARGER SALES AND REPLACEMENT SERVICE */}
        <div
          style={{
            marginTop: "45px",
            padding: "30px",
            border: "1px solid #a3e63570",
            borderRadius: "12px",
            background: "linear-gradient(145deg, #172b3b, #101b29)",
          }}
        >
          <div
            style={{
              color: "#a3e635",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "2px",
              marginBottom: "14px",
            }}
          >
            {te ? "కొత్త సేవ" : "EV CHARGER SERVICES"}
          </div>

          <h3
            style={{
              color: "#ffffff",
              fontSize: "clamp(22px, 3vw, 30px)",
              marginBottom: "12px",
            }}
          >
            {te
              ? "అన్ని బ్రాండ్ల EV ఛార్జర్ల అమ్మకం & మార్పిడి"
              : "EV Charger Sales & Replacement"}
          </h3>

          <p
            style={{
              color: "#c4ced8",
              fontSize: "16px",
              lineHeight: 1.8,
              maxWidth: "750px",
              marginBottom: "20px",
            }}
          >
            {te
              ? "ఎలక్ట్రిక్ బైక్‌లు, స్కూటర్లు, ఆటోలు మరియు ఇతర ఎలక్ట్రిక్ వాహనాల కోసం అన్ని బ్రాండ్ల ఛార్జర్లను అందిస్తాము. పాడైన ఛార్జర్లకు తగిన ప్రత్యామ్నాయ ఛార్జర్లను అందిస్తాము. మీ వాహనానికి సరిపోయే ఛార్జర్ వివరాల కోసం మమ్మల్ని సంప్రదించండి."
              : "We offer chargers for electric bikes, scooters, autos and other non-car electric vehicles across all brands. We also provide suitable replacement chargers for faulty units. Contact us to enquire about a charger compatible with your vehicle."}
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            {[
              te ? "ఎలక్ట్రిక్ బైక్ ఛార్జర్లు" : "Electric Bike Chargers",
              te ? "స్కూటర్ ఛార్జర్లు" : "Electric Scooter Chargers",
              te ? "ఆటో ఛార్జర్లు" : "Electric Auto Chargers",
              te ? "ఇతర EV ఛార్జర్లు" : "Other EV Chargers",
              te ? "అన్ని బ్రాండ్లు" : "All EV Brands",
            ].map((item) => (
              <span
                key={item}
                style={{
                  padding: "9px 13px",
                  border: "1px solid #ffffff30",
                  borderRadius: "6px",
                  color: "#e5edf4",
                  fontSize: "14px",
                }}
              >
                {item}
              </span>
            ))}
          </div>

          <a
            href={`https://wa.me/${whatsapp}?text=${chargerWhatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "13px 20px",
              borderRadius: "6px",
              background: "#a3e635",
              color: "#090d18",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "15px",
            }}
          >
            {te ? "EV ఛార్జర్ల గురించి అడగండి" : "Enquire About EV Chargers"}
            <span>↗</span>
          </a>
        </div>
      </section>

      {/* QUALITY AND SAFETY */}
      <section className="quality-section" id="quality">
        <div className="quality-content">
          <div className="section-label">
            04 — {te ? "నాణ్యత & భద్రత" : "QUALITY & SAFETY"}
          </div>

          <h2>
            {te ? "మీకు నమ్మకాన్ని ఇచ్చే" : "Power you can"}
            <br />
            <em>{te ? "శక్తి." : "feel confident in."}</em>
          </h2>

          <p>
            {te
              ? "తనిఖీ, పరీక్ష మరియు డెలివరీ సమయంలో మేము జాగ్రత్తలు తీసుకుంటాము. భద్రతా ఫీచర్లు బ్యాటరీ డిజైన్ మరియు కస్టమర్ అవసరాలపై ఆధారపడి ఉంటాయి."
              : "We take care during inspection, testing and delivery. Safety features depend on the battery design and customer requirements."}
          </p>

          <div className="quality-points">
            <span>✓ {te ? "నాణ్యత తనిఖీ" : "Quality inspection"}</span>
            <span>✓ {te ? "డెలివరీకి ముందు బ్యాటరీ పరీక్ష" : "Battery testing before delivery"}</span>
            <span>
              ✓ {te ? "అవసరాన్ని బట్టి BMS మరియు రక్షణ ఫీచర్లు" : "BMS and protection features, as applicable"}
            </span>
            <span>✓ {te ? "కస్టమర్లకు భద్రతా సూచనలు" : "Customer safety instructions"}</span>
          </div>
        </div>

        <div className="quality-visual">
          <div className="quality-ring">
            <span>SAISA</span>
            <strong>POWER<br />CHECK</strong>
            <small>{te ? "నాణ్యతే ముఖ్యం" : "QUALITY FIRST"}</small>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact-section" id="contact">
        <div className="section-label">
          05 — {te ? "మమ్మల్ని సంప్రదించండి" : "GET IN TOUCH"}
        </div>

        <div className="contact-grid">
          <div className="contact-intro">
            <h2>
              {te ? "సరైన" : "Let’s find the"}
              <br />
              <em>{te ? "శక్తిని ఎంచుకుందాం." : "right power."}</em>
            </h2>

            <p>
              {te
                ? "మీ వాహనం లేదా బ్యాటరీ అవసరాల గురించి మాకు తెలియజేయండి. మా బృందం మీకు సహాయం చేస్తుంది."
                : "Tell us about your vehicle or battery requirement. Our team will help you with the next step."}
            </p>

            <div className="contact-actions">
              <a
                className="button button-primary"
                href={`https://wa.me/${whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
              >
                {te ? "వాట్సాప్‌లో మాట్లాడండి" : "Chat on WhatsApp"} ↗
              </a>

              <a className="button button-outline" href={`tel:${phone}`}>
                {te ? "కాల్ చేయండి" : "Call"} {phone}
              </a>
            </div>
          </div>

          <div className="contact-details">
            <div className="contact-item">
              <small>{te ? "మా షాప్ చిరునామా" : "VISIT OUR SHOP"}</small>
              <p>
                Old City Main Road, Near Peerla Chavidi,
                <br />
                Macharla, Palnadu District,
                <br />
                Andhra Pradesh, India
              </p>
            </div>

            <div className="contact-item">
              <small>{te ? "పని వేళలు" : "BUSINESS HOURS"}</small>
              <p>
                {te
                  ? "సోమవారం – శనివారం: ఉదయం 9 – రాత్రి 9"
                  : "Monday – Saturday: 9:00 AM – 9:00 PM"}
                <br />
                {te
                  ? "ఆదివారం: ఉదయం 9 – మధ్యాహ్నం 12"
                  : "Sunday: 9:00 AM – 12:00 PM"}
              </p>
            </div>

            <div className="contact-item">
              <small>{te ? "భాషలు" : "LANGUAGES"}</small>
              <p>English · తెలుగు</p>
            </div>

            <div className="contact-item">
              <small>WHATSAPP</small>
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
                +91 96525 83254 ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-brand">
          <strong>SAISA</strong>
          <p>Electrical Vehicles &amp; Batteries</p>
          <p>Pure Lithium-Pure Power.</p>
        </div>

        <div className="footer-contact">
          <p>Macharla, Palnadu District, Andhra Pradesh, India</p>
          <p>
            <a href={`tel:${phone}`}>Call: {phone}</a>
          </p>
          <p>
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp: +91 96525 83254
            </a>
          </p>
        </div>

        <div className="footer-copyright">
          © {new Date().getFullYear()} SAISA. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
