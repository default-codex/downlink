"use client";

import { useState } from "react";
import {
  Download,
  Link as LinkIcon,
  ShieldCheck,
  FileDown,
  Zap,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ExternalLink,
  RotateCcw,
} from "lucide-react";

import Link from "next/link";
import styles from "@/styles/page.module.css";

type DownloadStatus = "idle" | "loading" | "success" | "error";

function validateUrl(value: string): string {
  const parsed = new URL(value.trim());

  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("Only HTTP and HTTPS URLs are supported.");
  }

  if (parsed.username || parsed.password) {
    throw new Error("URLs containing credentials are not supported.");
  }

  return parsed.href;
}

export default function HomePage() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<DownloadStatus>("idle");

  const year = new Date().getFullYear();

  function downloadFile(value: string) {
    const downloadUrl = `/api/download?url=${encodeURIComponent(value)}`;

    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = "";
    link.style.display = "none";

    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setStatus("idle");

    try {
      const validatedUrl = validateUrl(url);

      setStatus("loading");

      downloadFile(validatedUrl);

      setStatus("success");
    } catch (err) {
      setStatus("error");

      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  function resetForm() {
    setUrl("");
    setError("");
    setStatus("idle");
  }

  return (
    <>
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          <FileDown size={28} />
          FileDrop
        </Link>

        <span className={styles.headerLabel}>FREE FILE DOWNLOADER</span>
      </header>

      <div className={`${styles.adArea} ${styles.topAd}`}>
        <span>ADVERTISEMENT</span>
        <div>728 × 90 Ad Space</div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroIcon}>
          <Download size={34} />
        </div>

        <span className={styles.eyebrow}>SIMPLE • FAST • FREE</span>

        <h1>
          Download Any
          <br />
          <span>File You Need.</span>
        </h1>

        <p className={styles.subtitle}>
          Paste a direct public file link below and download your file in just
          one click.
        </p>

        <form className={styles.downloadForm} onSubmit={handleSubmit}>
          <div className={styles.inputWrapper}>
            <LinkIcon size={20} />

            <input
              type="url"
              placeholder="https://example.com/file.zip"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError("");
                setStatus("idle");
              }}
              required
              disabled={status === "loading"}
            />
          </div>

          <button type="submit" disabled={status === "loading" || !url.trim()}>
            {status === "loading" ? (
              <>
                <Loader2 size={20} className={styles.spinner} />
                Processing...
              </>
            ) : (
              <>
                <Download size={20} />
                Submit & Download
              </>
            )}
          </button>
        </form>

        {error && (
          <div className={styles.error}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {status === "success" && (
          <div className={styles.success}>
            <CheckCircle2 size={19} />
            <span>Download request sent. Check your browser downloads.</span>
          </div>
        )}

        <div className={styles.formActions}>
          {status === "success" && (
            <button onClick={resetForm}>
              <RotateCcw size={15} />
              Download another file
            </button>
          )}

          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={15} />
              Open original URL
            </a>
          )}
        </div>

        <p className={styles.hint}>
          Enter a direct public HTTP or HTTPS file URL.
        </p>

        <div className={styles.features}>
          <div>
            <ShieldCheck />
            <span>Secure validation</span>
          </div>

          <div>
            <Zap />
            <span>One-click downloads</span>
          </div>

          <div>
            <FileDown />
            <span>Multiple formats</span>
          </div>
        </div>
      </section>

      <div className={`${styles.adArea} ${styles.middleAd}`}>
        <span>ADVERTISEMENT</span>
        <div>Responsive Ad Space</div>
      </div>

      <section className={styles.content}>
        <div className={styles.contentMain}>
          <h2>How to download files</h2>

          <ol>
            <li>Copy your direct public file URL.</li>
            <li>Paste the link into the input field.</li>
            <li>Click Submit & Download.</li>
            <li>Check your browser downloads.</li>
          </ol>
        </div>

        <aside className={`${styles.adArea} ${styles.sidebarAd}`}>
          <span>ADVERTISEMENT</span>
          <div>300 × 250 Ad Space</div>
        </aside>
      </section>

      <footer className={styles.footer}>
        <div className={`${styles.adArea} ${styles.footerAd}`}>
          <span>ADVERTISEMENT</span>
          <div>Footer Advertisement</div>
        </div>

        <p>© {year} FileDrop. All rights reserved.</p>

        <p>Use only files you are authorized to download.</p>
      </footer>
    </>
  );
}
