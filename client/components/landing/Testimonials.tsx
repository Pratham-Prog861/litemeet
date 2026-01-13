import { InfiniteMovingCards } from "../ui/infinite-moving-cards";

const testimonials = [
  {
    name: "Sarah Johnson",
    title: "Product Manager",
    quote:
      "LiteMeet has completely transformed how our remote team collaborates. The quality is unmatched.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
  },
  {
    name: "Michael Chen",
    title: "Developer",
    quote:
      "The best developer experience I've seen in a video tool. API is clean and robust.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
  },
  {
    name: "Emily Davis",
    title: "Designer",
    quote:
      "Beautiful interface and seamless UX. It just works, every single time.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
  },
  {
    name: "David Wilson",
    title: "CEO",
    quote:
      "We switched from Zoom to LiteMeet and haven't looked back. Highly recommended.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
  },
  {
    name: "Lisa Wang",
    title: "Marketing Director",
    quote:
      "The video quality is incredible even on low bandwidth connections. A game changer.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
  },
];

export const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="py-28 overflow-hidden bg-background/50"
    >
      <div className="container mx-auto px-4 mb-16 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Loved by{" "}
          <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
            thousands
          </span>
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
          See what our users are saying about LiteMeet.
        </p>
      </div>

      <div className="h-80 rounded-md flex flex-col antialiased items-center justify-center relative overflow-hidden">
        <InfiniteMovingCards
          items={testimonials}
          direction="right"
          speed="slow"
        />
      </div>
    </section>
  );
};
