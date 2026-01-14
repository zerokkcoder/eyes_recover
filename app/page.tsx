"use client";
import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function HomePage() {
  const { dict } = useLanguage();

  return (
    <section>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: 16 }}>{dict.home.hero.title}</h1>
        <p style={{ fontSize: "1.2rem", maxWidth: 700, margin: "0 auto", color: "var(--text-secondary)" }}>
          {dict.home.hero.subtitle}
        </p>
      </div>

      <div className="grid-home">
        <div className="card card-featured col-span-2">
          <h2 style={{ fontSize: "2rem", color: "var(--primary-color)", marginBottom: 16 }}>
            {dict.home.cards.daily.title}
          </h2>
          <p style={{ fontSize: "1.1rem", marginBottom: 32, whiteSpace: "pre-line" }}>
            {dict.home.cards.daily.desc}
          </p>
          <Link href="/training" className="btn btn-primary" style={{ padding: "12px 32px", fontSize: "1.1rem" }}>
            {dict.home.cards.daily.btn}
          </Link>
        </div>
        
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <h2>{dict.home.cards.library.title}</h2>
          <p style={{ flex: 1 }}>{dict.home.cards.library.desc}</p>
          <Link href="/exercises" className="btn btn-secondary">{dict.home.cards.library.btn}</Link>
        </div>
        
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <h2>{dict.home.cards.records.title}</h2>
          <p style={{ flex: 1 }}>{dict.home.cards.records.desc}</p>
          <Link href="/records" className="btn btn-secondary">{dict.home.cards.records.btn}</Link>
        </div>
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <h2>{dict.home.cards.test.title}</h2>
          <p style={{ flex: 1 }}>{dict.home.cards.test.desc}</p>
          <Link href="/tests/vision" className="btn btn-secondary">{dict.home.cards.test.btn}</Link>
        </div>
      </div>

      <div style={{ marginTop: 48, background: "#E6FFFA", padding: 24, borderRadius: 12, border: "1px solid #B2F5EA" }}>
        <h2 style={{ fontSize: "1.25rem", color: "#2C7A7B" }}>{dict.home.warning.title}</h2>
        <ul style={{ color: "#285E61", paddingLeft: 20 }}>
          {dict.home.warning.items.map((item, i) => (
            <li key={i} style={{ marginBottom: 8 }}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
