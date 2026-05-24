import { Link, useLocation } from "wouter";
import { BookOpen, PlusCircle, Image as ImageIcon, MessageCircle, ArrowLeftRight, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/language-context";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/library", label: "Library", icon: BookOpen },
  { href: "/add", label: "Add Word", icon: PlusCircle },
  { href: "/quiz/image", label: "Image Quiz", icon: ImageIcon },
  { href: "/quiz/german", label: "Translation Quiz", icon: MessageCircle },
  { href: "/quiz/match", label: "Match Quiz", icon: ArrowLeftRight },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { selectedLanguage, setSelectedLanguage } = useLanguage();

  const isHome = location === "/";

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-accent/20">
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center font-serif text-xl font-bold text-primary">
            <span className="text-accent">Vöcab</span>Lab
          </Link>

          {!isHome && selectedLanguage && (
            <>
              <nav className="hidden md:flex items-center gap-1 mx-4 flex-1 justify-center">
                {links.map((link) => {
                  const Icon = link.icon;
                  const isActive = location === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                        isActive 
                          ? "bg-secondary text-secondary-foreground" 
                          : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
              
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-full">
                  <Globe className="w-4 h-4" />
                  <span className="font-medium">{selectedLanguage.name}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSelectedLanguage(null)} asChild>
                  <Link href="/">Change</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </header>
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>
      
      {/* Mobile nav */}
      {!isHome && selectedLanguage && (
        <nav className="md:hidden sticky bottom-0 z-50 w-full border-t border-border/50 bg-background/80 backdrop-blur pb-safe">
          <div className="flex items-center justify-around p-2">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = location === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex flex-col items-center gap-1 p-2 rounded-md text-xs font-medium transition-colors min-w-[4rem]",
                    isActive 
                      ? "text-accent" 
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{link.label.split(" ")[0]}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}