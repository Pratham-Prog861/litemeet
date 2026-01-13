import React from "react";
import { Video } from "lucide-react";
import { UserButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 glass-strong">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center gap-3 group">
          <div className="gradient-primary p-2.5 rounded-xl group-hover:scale-110 transition-all duration-300 shadow-lg shadow-primary/30">
            <Video className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold bg-linear-to-r from-white to-white/80 bg-clip-text text-transparent tracking-tight">
            LiteMeet
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a
            href="#features"
            className="text-muted-foreground hover:text-foreground transition-colors relative group"
          >
            Features
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
          </a>
          <a
            href="#testimonials"
            className="text-muted-foreground hover:text-foreground transition-colors relative group"
          >
            Testimonials
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
          </a>
          <a
            href="#faq"
            className="text-muted-foreground hover:text-foreground transition-colors relative group"
          >
            FAQ
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
          </a>
          <a
            href="#pricing"
            className="text-muted-foreground hover:text-foreground transition-colors relative group"
          >
            Pricing
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
          </a>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-3 text-sm">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-muted-foreground font-medium">
              {new Date().toLocaleDateString(undefined, {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          <div className="h-6 w-px bg-white/10 hidden md:block" />
          <UserButton
            afterSignOutUrl="/"
            appearance={{
              elements: {
                avatarBox:
                  "w-10 h-10 border-2 border-white/10 hover:border-primary/50 transition-all duration-300 hover:scale-110",
              },
            }}
          />
        </div>
      </div>
    </nav>
  );
};
