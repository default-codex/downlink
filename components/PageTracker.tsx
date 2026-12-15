"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/tracking";

export default function PageTracker() {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent({
      event: "page_view",
      metadata: {
        page: pathname,
      },
    });
  }, [pathname]);

  return null;
}
