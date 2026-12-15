import { prisma } from "@/lib/prisma";
import { Files, Download, Megaphone, Eye } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const [files, ads, downloads, activeAds] = await Promise.all([
    prisma.file.count(),
    prisma.advertisement.count(),
    prisma.downloadEvent.count(),
    prisma.advertisement.count({
      where: { enabled: true },
    }),
  ]);

  const stats = [
    { label: "Total Files", value: files, icon: Files },
    { label: "Total Downloads", value: downloads, icon: Download },
    { label: "Total Ads", value: ads, icon: Megaphone },
    { label: "Active Ads", value: activeAds, icon: Eye },
  ];

  return (
    <div>
      <h1 className="text-3xl font-black">Dashboard</h1>
      <p className="mt-2 text-slate-500">
        Welcome to your FileHub control panel.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border bg-white p-6 shadow-sm"
          >
            <item.icon className="text-blue-600" size={25} />
            <p className="mt-5 text-3xl font-black">
              {item.value.toLocaleString()}
            </p>
            <p className="mt-1 text-sm text-slate-500">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border bg-white p-6">
        <h2 className="text-xl font-bold">Quick actions</h2>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="/admin/files"
            className="rounded-xl bg-blue-600 px-5 py-3 text-white"
          >
            Manage files
          </a>
          <a
            href="/admin/ads"
            className="rounded-xl bg-slate-900 px-5 py-3 text-white"
          >
            Manage advertisements
          </a>
        </div>
      </div>
    </div>
  );
}
