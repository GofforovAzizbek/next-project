import { CurrencyWidget } from "@/components/widgets/CurrencyWidget";
import { WeatherWidget } from "@/components/widgets/WeatherWidget";
import { FideRating } from "@/components/widgets/FideRating";

export function Sidebar() {
  return (
    <aside className="grid gap-4">
      <CurrencyWidget />
      <WeatherWidget />
      <FideRating />
    </aside>
  );
}

