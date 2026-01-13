import { Video } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-background border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="gradient-primary p-2.5 rounded-xl shadow-lg shadow-primary/30">
                <Video className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-linear-to-r from-white to-white/80 bg-clip-text text-transparent">
                LiteMeet
              </span>
            </div>
            <p className="text-muted-foreground mb-8 max-w-sm leading-relaxed">
              Making video communication accessible, secure, and high-quality
              for everyone. Built with modern web technologies.
            </p>
            <div className="flex gap-4">
              {/* Social Icons */}
              <div className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-muted-foreground hover:border-primary/50 hover:text-primary transition-all cursor-pointer hover:scale-110">
                <span className="sr-only">Twitter</span>
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </div>
              <div className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-muted-foreground hover:border-primary/50 hover:text-primary transition-all cursor-pointer hover:scale-110">
                <span className="sr-only">GitHub</span>
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-6 text-lg">Product</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">
                Features
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                Pricing
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                Security
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                Roadmap
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-6 text-lg">Company</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">
                About Us
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                Careers
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                Blog
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                Contact
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-6 text-lg">Legal</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">
                Privacy Policy
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                Terms of Service
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                Cookie Policy
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 LiteMeet Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <span className="hover:text-foreground cursor-pointer transition-colors">
              Privacy
            </span>
            <span className="hover:text-foreground cursor-pointer transition-colors">
              Terms
            </span>
            <span className="hover:text-foreground cursor-pointer transition-colors">
              Cookies
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
