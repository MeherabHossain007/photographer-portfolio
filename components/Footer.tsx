"use client";

export default function Footer() {
  return (
    <footer className="py-12 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <a href="#hero" className="font-serif text-xl font-semibold tracking-wide">
              LENS<span className="text-accent">CRAFT</span>
            </a>
            <p className="text-muted-foreground text-xs mt-2">
              © {new Date().getFullYear()} LensCraft Studio. All rights reserved.
            </p>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#corporate" className="hover:text-foreground transition-colors">Portfolio</a>
            <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
