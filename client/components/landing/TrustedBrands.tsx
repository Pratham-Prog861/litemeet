import { cn } from "../../lib/utils";

const brands = [
  "Google",
  "Microsoft",
  "Spotify",
  "Amazon",
  "Netflix",
  "Adobe",
  "Meta",
  "Slack",
  "Google",
  "Microsoft",
  "Spotify",
  "Amazon",
  "Netflix",
  "Adobe",
  "Meta",
  "Slack", // Duplicate for safety
];

export const TrustedBrands = () => {
  return (
    <section className="py-16 border-y border-white/10 bg-card/20 overflow-hidden">
      <div className="container mx-auto px-4 mb-10 text-center">
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
          Trusted by innovative teams worldwide
        </p>
      </div>

      <div className="relative flex overflow-hidden mask-[linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
        <div
          className="flex animate-scroll whitespace-nowrap py-4 w-max"
          style={{ "--animation-duration": "40s" } as React.CSSProperties}
        >
          {brands.map((brand, index) => (
            <div
              key={index}
              className="mx-12 text-2xl font-bold text-muted-foreground hover:text-primary transition-colors cursor-default"
            >
              {brand}
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {brands.map((brand, index) => (
            <div
              key={`dup-${index}`}
              className="mx-12 text-2xl font-bold text-muted-foreground hover:text-primary transition-colors cursor-default"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
