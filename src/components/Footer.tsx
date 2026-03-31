import { Link } from "react-router-dom";
import { Code2, Github, Twitter, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/50 bg-card/30">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <div className="gradient-bg rounded-lg p-1.5">
              <Code2 className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold gradient-text">CodeAI Assistant</span>
          </div>
          <p className="text-muted-foreground text-sm max-w-sm">
            Your AI-powered coding companion. Get instant answers, debug errors, and learn programming with ease.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-foreground mb-3 text-sm">Quick Links</h4>
          <div className="space-y-2">
            {[
              { to: "/", label: "Home" },
              { to: "/chat", label: "Chat" },
              { to: "/features", label: "Features" },
              { to: "/about", label: "About" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-foreground mb-3 text-sm">Connect</h4>
          <div className="flex gap-3">
            {[Github, Twitter, Mail].map((Icon, i) => (
              <a key={i} href="#" className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-border/50 text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} CodeAI Assistant. Built for learning. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
