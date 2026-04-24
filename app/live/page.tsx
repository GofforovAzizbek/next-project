import type { Metadata } from "next";

import { LiveDashboard } from "@/components/live/LiveDashboard";

export const metadata: Metadata = {
  title: "Live",
  description: "Live weather, currency rates, and news from Uzbekistan sources.",
};

export default function LivePage() {
  return <LiveDashboard />;
}

