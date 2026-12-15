type TrackingEvent = {
  event: string;
  userId?: string;
  adId?: string;
  metadata?: Record<string, unknown>;
};

export async function trackEvent(data: TrackingEvent) {
  try {
    await fetch("/api/track", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...data,
        timestamp: new Date().toISOString(),
      }),
    });
  } catch (error) {
    console.error("Tracking failed:", error);
  }
}
