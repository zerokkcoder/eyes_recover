"use client";
import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function ExercisesPage() {
  const { dict } = useLanguage();

  return (
    <section>
      <div style={{ marginBottom: 32 }}>
        <h1>{dict.exercises.title}</h1>
        <p style={{ color: "var(--text-secondary)" }}>{dict.exercises.subtitle}</p>
      </div>
      <div className="grid-2">
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "2rem", marginBottom: 16 }}>🏔️</div>
          <h3>{dict.exercises.items.nearFar.title}</h3>
          <p style={{ color: "var(--text-secondary)", minHeight: 48 }}>{dict.exercises.items.nearFar.desc}</p>
          <Link href="/exercises/near-far" className="btn btn-primary" style={{ width: "100%", marginTop: "auto" }}>{dict.exercises.items.nearFar.btn}</Link>
        </div>
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "2rem", marginBottom: 16 }}>👀</div>
          <h3>{dict.exercises.items.saccades.title}</h3>
          <p style={{ color: "var(--text-secondary)", minHeight: 48 }}>{dict.exercises.items.saccades.desc}</p>
          <Link href="/exercises/saccades" className="btn btn-primary" style={{ width: "100%", marginTop: "auto" }}>{dict.exercises.items.saccades.btn}</Link>
        </div>
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "2rem", marginBottom: 16 }}>✏️</div>
          <h3>{dict.exercises.items.convergence.title}</h3>
          <p style={{ color: "var(--text-secondary)", minHeight: 48 }}>{dict.exercises.items.convergence.desc}</p>
          <Link href="/exercises/convergence" className="btn btn-primary" style={{ width: "100%", marginTop: "auto" }}>{dict.exercises.items.convergence.btn}</Link>
        </div>
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "2rem", marginBottom: 16 }}>🎯</div>
          <h3>{dict.exercises.items.perception.title}</h3>
          <p style={{ color: "var(--text-secondary)", minHeight: 48 }}>{dict.exercises.items.perception.desc}</p>
          <Link href="/exercises/perception" className="btn btn-primary" style={{ width: "100%", marginTop: "auto" }}>{dict.exercises.items.perception.btn}</Link>
        </div>
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "2rem", marginBottom: 16 }}>👓</div>
          <h3>{dict.exercises.items.dichoptic.title}</h3>
          <p style={{ color: "var(--text-secondary)", minHeight: 48 }}>{dict.exercises.items.dichoptic.desc}</p>
          <Link href="/exercises/dichoptic" className="btn btn-primary" style={{ width: "100%", marginTop: "auto" }}>{dict.exercises.items.dichoptic.btn}</Link>
        </div>
      </div>
    </section>
  );
}
