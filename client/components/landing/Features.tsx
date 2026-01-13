import { Shield, Zap, Globe, Smartphone, Users, Lock } from "lucide-react";
import { cn } from "../../lib/utils";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Low latency streaming ensuring real-time communication without lag.",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/20",
  },
  {
    icon: Shield,
    title: "Secure by Design",
    description:
      "End-to-end encryption for all your meetings. Your privacy is our priority.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
  },
  {
    icon: Globe,
    title: "Global Infrastructure",
    description:
      "Servers distributed worldwide to ensure the best connection quality.",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimized",
    description:
      "Seamless experience across all devices - desktop, tablet, and mobile.",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
  },
  {
    icon: Users,
    title: "Large Meetings",
    description:
      "Host up to 100 participants in a single meeting with crystal clear quality.",
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "border-pink-400/20",
  },
  {
    icon: Lock,
    title: "Waiting Rooms",
    description:
      "Control who joins your meeting with advanced moderation tools.",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "border-orange-400/20",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-28 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-5">
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            Everything you need for{" "}
            <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              better meetings
            </span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Built with modern technologies to provide the best video
            conferencing experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={cn(
                "group p-8 rounded-2xl glass border hover:glass-strong transition-all duration-300 hover-lift",
                feature.border
              )}
            >
              <div
                className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110",
                  feature.bg
                )}
              >
                <feature.icon className={cn("w-8 h-8", feature.color)} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
