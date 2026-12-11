"use client";

import { useState } from "react";
import {
  Download,
  Link as LinkIcon,
  ShieldCheck,
  FileDown,
  Zap,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const year: string = String(new Date().getFullYear());

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setError("");

    let parsed: URL;

    try {
      parsed = new URL(url.trim());

      if (!["http:", "https:"].includes(parsed.protocol)) {
        throw new Error("Invalid protocol");
      }
    } catch {
      setError("Please enter a valid HTTP or HTTPS file URL.");
      return;
    }

    // Open the original file URL.
    // The remote server controls download behavior.
    window.open(parsed.href, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <header className="header">
        <Link href="/" className="logo">
          <FileDown size={28} />
          FileDrop
        </Link>
        <span className="header-label">FREE FILE DOWNLOADER</span>
      </header>

      <div className="ad-area top-ad">
        <span>ADVERTISEMENT</span>
        <div>728 × 90 Ad Space</div>
      </div>

      <section className="hero">
        <div className="hero-icon">
          <Download size={34} />
        </div>

        <span className="eyebrow">SIMPLE • FAST • FREE</span>

        <h1>
          Download Any
          <br />
          <span>File You Need.</span>
        </h1>

        <p className="subtitle">
          Paste a direct file link below and access your download in just one
          click.
        </p>

        <form className="download-form" onSubmit={handleSubmit}>
          <div className="input-wrapper">
            <LinkIcon size={20} />
            <input
              type="url"
              placeholder="https://example.com/file.zip"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>

          <button type="submit">
            <Download size={20} />
            Submit & Download
          </button>
        </form>

        {error && (
          <div className="error">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        <p className="hint">Enter a direct public HTTP or HTTPS file URL.</p>

        <div className="features">
          <div>
            <ShieldCheck />
            <span>Simple access</span>
          </div>
          <div>
            <Zap />
            <span>One-click access</span>
          </div>
          <div>
            <FileDown />
            <span>Multiple formats</span>
          </div>
        </div>
      </section>

      <div className="ad-area middle-ad">
        <span>ADVERTISEMENT</span>
        <div>Responsive Ad Space</div>
      </div>

      <section className="content">
        <div className="content-main">
          <h2>How to download files</h2>
          <ol>
            <li>Copy your direct public file URL.</li>
            <li>Paste the link into the input field.</li>
            <li>Click Submit & Download.</li>
            <li>Follow the browser download prompt.</li>
          </ol>
        </div>

        <aside className="ad-area sidebar-ad">
          <span>ADVERTISEMENT</span>
          <div>300 × 250 Ad Space</div>
        </aside>
      </section>

      <footer>
        <div className="ad-area footer-ad">
          <span>ADVERTISEMENT</span>
          <div>Footer Advertisement</div>
        </div>

        <p>© {year} FileDrop. All rights reserved.</p>
        <p>Use only files you are authorized to download.</p>
      </footer>
    </>
  );
}
