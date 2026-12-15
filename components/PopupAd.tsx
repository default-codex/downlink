"use client";

import { useEffect, useState } from "react";

type Props = {
  imageUrl: string;
  targetUrl?: string | null;
  name: string;
};

export default function PopupAd({ imageUrl, targetUrl, name }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("filehub_popup_seen")) return;

    const timer = window.setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem("filehub_popup_seen", "1");
    }, 5000);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative w-full max-w-lg rounded-2xl bg-white p-4 shadow-2xl">
        <button
          onClick={() => setVisible(false)}
          className="absolute right-3 top-3 rounded-full bg-black px-3 py-1 text-white"
          aria-label="Close advertisement"
        >
          ×
        </button>

        <p className="mb-3 text-sm text-gray-500">Advertisement</p>

        <a
          href={targetUrl || "#"}
          target="_blank"
          rel="nofollow sponsored noopener"
        >
          <img src={imageUrl} alt={name} className="w-full rounded-xl" />
        </a>
      </div>
    </div>
  );
}
