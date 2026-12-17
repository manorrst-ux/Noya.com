"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { analyzeTitle } from "../../lib/seo/title-score";

export default function SeoStudioPage() {
  const [topic, setTopic] = useState("");
  const [title, setTitle] = useState("");
  const [copied, setCopied] = useState("");

  const result = useMemo(
    () => (title.trim() ? analyzeTitle(title, topic) : null),
    [title, topic],
  );

  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setCopied("");
    }
  }

  const inputStyle: CSSProperties = {
    width: "100%",
    background: "#0b111d",
    border: "1px solid #202b40",
    borderRadius: 10,
    color: "#f5f7fb",
    padding: "12px 14px",
    marginTop: 6,
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">NOYA<span>.</span>AI</div>
        <nav className="nav">
          <Link href="/">Overview</Link>
          <Link href="/#ideas">Ideas</Link>
          <Link className="active" href="/seo">SEO Studio</Link>
          <Link href="/#pipeline">Content Pipeline</Link>
          <Link href="/#schedule">Schedule</Link>
          <Link href="/#integrations">Integrations</Link>
        </nav>
      </aside>
      <main className="main">
        <header className="top">
          <div>
            <div className="eyebrow">Noya AI · vidIQ-style creator tools</div>
            <h1 className="title">SEO Studio</h1>
            <div className="muted">
              Score your title, get keyword and tag ideas, and generate
              thumbnail text before you upload.
            </div>
          </div>
          <Link className="button secondary" href="/" style={{ textDecoration: "none" }}>
            Back to dashboard
          </Link>
        </header>

        <section className="section">
          <div className="card">
            <label>
              <strong>Video topic / main keyword</strong>
              <input
                style={inputStyle}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. steering wheel spike safety"
              />
            </label>
            <label style={{ display: "block", marginTop: 16 }}>
              <strong>Your video title</strong>
              <input
                style={inputStyle}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. A Spike on Every Steering Wheel?! 😱"
              />
            </label>
            <p className="muted" style={{ marginBottom: 0 }}>
              {title.trim().length} characters
              {result ? ` · Score updates as you type` : " · Start typing a title to see its score"}
            </p>
          </div>
        </section>

        {result && (
          <>
            <section className="grid" style={{ marginTop: 18 }}>
              <div className="card">
                <div className="muted">Title score</div>
                <div className="metric positive">{result.score}/100</div>
                <div className="muted">{result.grade}</div>
              </div>
              <div className="card">
                <div className="muted">Checks passed</div>
                <div className="metric">
                  {result.checks.filter((c) => c.ok).length}/{result.checks.length}
                </div>
              </div>
              <div className="card">
                <div className="muted">Keywords found</div>
                <div className="metric">{result.keywords.length}</div>
              </div>
              <div className="card">
                <div className="muted">Tags generated</div>
                <div className="metric">{result.tags.length}</div>
              </div>
            </section>

            <section className="section">
              <div className="section-title">Title checklist</div>
              <div className="ideas">
                {result.checks.map((check) => (
                  <article className="idea" key={check.label}>
                    <div className="row">
                      <strong>{check.ok ? "✅" : "⚠️"} {check.label}</strong>
                    </div>
                    <p className="muted" style={{ marginBottom: 0 }}>{check.tip}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="section">
              <div className="section-title">Title ideas — tap to use</div>
              <div className="ideas">
                {result.titleIdeas.map((idea) => (
                  <article className="idea" key={idea}>
                    <strong>{idea}</strong>
                    <div className="row" style={{ marginTop: 10 }}>
                      <button className="button secondary" onClick={() => setTitle(idea)}>
                        Use this title
                      </button>
                      <button className="button secondary" onClick={() => copy(idea, idea)}>
                        {copied === idea ? "Copied" : "Copy"}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="section">
              <div className="section-title">Thumbnail text ideas</div>
              <div className="grid">
                {result.thumbnailIdeas.map((text) => (
                  <button
                    key={text}
                    className="card"
                    onClick={() => copy(text, text)}
                    style={{ color: "#ffd60a", fontWeight: 800, fontSize: 20, cursor: "pointer", textAlign: "center" }}
                  >
                    {copied === text ? "COPIED ✓" : text}
                  </button>
                ))}
              </div>
              <p className="muted">Tap a thumbnail text to copy it. Keep it to 2–4 big words.</p>
            </section>

            <section className="section">
              <div className="row">
                <div className="section-title">Keywords &amp; tags</div>
                <button
                  className="button secondary"
                  onClick={() => copy(result.tags.join(", "), "tags")}
                >
                  {copied === "tags" ? "Copied" : "Copy all tags"}
                </button>
              </div>
              <div className="card">
                <div>
                  {result.keywords.map((keyword) => (
                    <span className="tag" key={keyword} style={{ marginRight: 6 }}>{keyword}</span>
                  ))}
                </div>
                <p className="muted" style={{ marginBottom: 0 }}>{result.tags.join(", ")}</p>
              </div>
            </section>
          </>
        )}
      </main>
      <nav className="mobile-nav">
        <Link href="/">Overview</Link>
        <Link href="/#ideas">Ideas</Link>
        <Link href="/seo">SEO Studio</Link>
        <Link href="/#schedule">Schedule</Link>
      </nav>
    </div>
  );
}
