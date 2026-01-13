import React from "react";
import { SignIn } from "@clerk/clerk-react";
import { Video } from "lucide-react";

export const SignInPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Enhanced Background Gradients */}
      <div className="absolute inset-0 gradient-hero opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/20 rounded-full blur-[150px] pointer-events-none animate-pulse" />
      <div
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-accent/15 rounded-full blur-[120px] pointer-events-none animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="relative z-10 flex flex-col items-center gap-10">
        {/* Logo and Branding */}
        <div className="flex flex-col items-center gap-4">
          <div className="gradient-primary p-4 rounded-2xl shadow-2xl shadow-primary/40 hover:scale-110 transition-all duration-300">
            <Video className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-linear-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
            LiteMeet
          </h1>
        </div>

        <p className="text-muted-foreground text-center max-w-md text-lg leading-relaxed">
          Simple, secure, and high-quality video meetings for everyone.
          <br />
          <span className="text-primary font-semibold">
            Join now to get started.
          </span>
        </p>

        {/* Sign In Component */}
        <div className="w-full max-w-md">
          <SignIn
            appearance={{
              elements: {
                rootBox:
                  "shadow-2xl border border-white/10 rounded-2xl overflow-hidden",
                card: "glass-strong text-white border-none shadow-none",
                headerTitle: "text-white text-2xl font-bold",
                headerSubtitle: "text-muted-foreground",
                socialButtonsBlockButton:
                  "glass border-white/10 text-white hover:glass-strong hover:border-primary/30 transition-all",
                socialButtonsBlockButtonText: "text-white font-semibold",
                dividerLine: "bg-white/10",
                dividerText: "text-muted-foreground",
                formFieldLabel: "text-foreground font-medium",
                formFieldInput:
                  "glass border-white/10 text-white focus:border-primary/50 transition-all",
                formButtonPrimary:
                  "gradient-primary hover:opacity-90 transition-all shadow-lg shadow-primary/30",
                footerActionLink:
                  "text-primary hover:text-accent transition-colors font-semibold",
              },
            }}
            afterSignInUrl="/dashboard"
            signUpUrl="/sign-up"
          />
        </div>
      </div>
    </div>
  );
};
