export default function Footer() {
  return (
    <footer className="border-t border-border py-8 mt-20">
      <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm text-muted-foreground mb-4 md:mb-0">
          © {new Date().getFullYear()} Aspiring Product Manager. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a 
            href="https://www.linkedin.com/in/adhokshaja-srinivas" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
          <a 
            href="https://github.com/Adhok01" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a 
            href="https://wa.me/91XXXXXXXXXX" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
