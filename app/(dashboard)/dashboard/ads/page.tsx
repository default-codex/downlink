"use client";

import { useEffect, useState } from "react";

type Ad = {
  id: string;
  name: string;
  type: string;
  position: string;
  enabled: boolean;
  priority: number;
};

export default function AdsPage() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [name, setName] = useState("");
  const [type, setType] = useState("ADSENSE");
  const [position, setPosition] = useState("HOMEPAGE");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadAds() {
    const res = await fetch("/api/ads");
    if (res.ok) setAds(await res.json());
  }

  useEffect(() => {
    loadAds();
  }, []);

  async function createAd(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/ads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          type,
          position,
          content,
          enabled: false,
          priority: 0,
        }),
      });

      if (!res.ok) throw new Error("Unable to create ad");

      setName("");
      setContent("");
      await loadAds();
    } catch {
      alert("Could not create advertisement");
    } finally {
      setLoading(false);
    }
  }

  async function toggleAd(ad: Ad) {
    const res = await fetch("/api/ads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: ad.id,
        enabled: !ad.enabled,
      }),
    });

    if (res.ok) await loadAds();
  }

  async function deleteAd(id: string) {
    if (!confirm("Delete this advertisement?")) return;

    const res = await fetch("/api/ads", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    if (res.ok) await loadAds();
  }

  return (
    <div>
      <h1 className="text-3xl font-black">Advertisements</h1>
      <p className="mt-2 text-slate-500">
        Control advertisements displayed across your website.
      </p>

      <form
        onSubmit={createAd}
        className="mt-8 space-y-4 rounded-2xl border bg-white p-6"
      >
        <h2 className="text-xl font-bold">Create advertisement</h2>

        <input
          required
          placeholder="Advertisement name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border p-3"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full rounded-xl border p-3"
        >
          <option value="ADSENSE">Google AdSense</option>
          <option value="HTML">Custom HTML</option>
          <option value="BANNER">Banner Image</option>
          <option value="POPUP">Popup Advertisement</option>
        </select>

        <select
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="w-full rounded-xl border p-3"
        >
          {["HEADER", "HOMEPAGE", "SIDEBAR", "DOWNLOAD", "FOOTER", "POPUP"].map(
            (p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ),
          )}
        </select>

        <textarea
          placeholder="Ad slot ID, HTML code, or image URL"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-28 w-full rounded-xl border p-3"
        />

        <button
          disabled={loading}
          className="rounded-xl bg-blue-600 px-6 py-3 font-bold text-white"
        >
          {loading ? "Saving..." : "Create Advertisement"}
        </button>
      </form>

      <div className="mt-8 overflow-x-auto rounded-2xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Type</th>
              <th className="p-4">Position</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {ads.map((ad) => (
              <tr key={ad.id} className="border-t">
                <td className="p-4 font-semibold">{ad.name}</td>
                <td className="p-4">{ad.type}</td>
                <td className="p-4">{ad.position}</td>
                <td className="p-4">{ad.enabled ? "Active" : "Disabled"}</td>
                <td className="flex gap-2 p-4">
                  <button
                    onClick={() => toggleAd(ad)}
                    className="rounded-lg bg-blue-50 px-3 py-2 text-blue-700"
                  >
                    {ad.enabled ? "Disable" : "Enable"}
                  </button>

                  <button
                    onClick={() => deleteAd(ad.id)}
                    className="rounded-lg bg-red-50 px-3 py-2 text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
