import { prisma } from "@/lib/prisma";
import Script from "next/script";

type Props = {
  position: string;
};

export default async function AdSlot({ position }: Props) {
  const now = new Date();

  const ads = await prisma.advertisement.findMany({
    where: {
      position,
      enabled: true,
      AND: [
        { OR: [{ startAt: null }, { startAt: { lte: now } }] },
        { OR: [{ endAt: null }, { endAt: { gte: now } }] },
      ],
    },
    orderBy: { priority: "desc" },
    take: 1,
  });

  const ad = ads[0];

  if (!ad) return null;

  if (ad.type === "BANNER" && ad.imageUrl) {
    return (
      <div className="my-6 text-center">
        <a
          href={ad.targetUrl || "#"}
          target="_blank"
          rel="nofollow sponsored noopener"
        >
          <img
            src={ad.imageUrl}
            alt={ad.name}
            className="mx-auto max-h-64 w-full object-contain"
          />
        </a>
      </div>
    );
  }

  if (ad.type === "ADSENSE") {
    const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

    return (
      <div className="my-6 min-h-24 text-center">
        {client && ad.content && (
          <>
            <Script
              async
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
              crossOrigin="anonymous"
              strategy="afterInteractive"
            />
            <ins
              className="adsbygoogle"
              style={{ display: "block" }}
              data-ad-client={client}
              data-ad-slot={ad.content}
              data-ad-format="auto"
              data-full-width-responsive="true"
            />
          </>
        )}
      </div>
    );
  }

  if (ad.type === "HTML" && ad.content) {
    return (
      <div className="my-6 overflow-hidden">
        <iframe
          title={ad.name}
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="no-referrer"
          className="h-72 w-full border-0"
          srcDoc={ad.content}
        />
      </div>
    );
  }

  return null;
}
