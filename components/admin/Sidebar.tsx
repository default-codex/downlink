import Link from "next/link";
import {
  LayoutDashboard,
  Megaphone,
  Settings,
  LogOut,
} from "lucide-react";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/ads", label: "Advertisements", icon: Megaphone },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 flex-col border-r bg-white p-5">
      <Link href="/" className="mb-10 text-2xl font-black text-blue-600">
        downlink.
      </Link>

      <nav className="flex-1 space-y-2">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-600"
          >
            <Icon size={19} />
            {label}
          </Link>
        ))}
      </nav>

      <button
        onClick={async () => {
          await fetch("/api/auth/logout", { method: "POST" });
          window.location.href = "/admin/login";
        }}
        className="flex items-center gap-3 rounded-xl p-3 text-sm text-red-600 hover:bg-red-50"
      >
        <LogOut size={19} />
        Logout
      </button>
    </aside>
  );
}
