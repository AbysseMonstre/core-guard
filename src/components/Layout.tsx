import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { ROUTE_PATHS } from '@/lib/index';
import { IMAGES } from '@/assets/images';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        const height = headerRef.current.offsetHeight;
        setHeaderHeight(height);
        document.documentElement.style.setProperty('--header-height', `${height}px`);
      }
    };

    updateHeight();
    const resizeObserver = new ResizeObserver(updateHeight);
    if (headerRef.current) {
      resizeObserver.observe(headerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { label: 'Accueil', path: ROUTE_PATHS.HOME },
    { label: 'Qui sommes-nous', path: ROUTE_PATHS.ABOUT },
    { label: 'Notre métier', path: ROUTE_PATHS.SERVICES },
    { label: 'Notre mission', path: ROUTE_PATHS.MISSION },
    { label: 'PCA', path: ROUTE_PATHS.PCA },
    { label: 'PRA', path: ROUTE_PATHS.PRA },
    { label: 'Cadre réglementaire', path: ROUTE_PATHS.REGULATORY },
    { label: 'Cadre juridique', path: ROUTE_PATHS.LEGAL },
    { label: 'Notre équipe', path: ROUTE_PATHS.TEAM },
    { label: 'Nos domaines', path: ROUTE_PATHS.DOMAINS },
    { label: 'Contact', path: ROUTE_PATHS.CONTACT },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-md'
            : 'bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link to={ROUTE_PATHS.HOME} className="flex items-center gap-2 group">
              <img 
                src={IMAGES.LOGO} 
                alt="Core Guard Logo" 
                className="h-12 w-auto transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navigationItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="relative">
                  {mobileMenuOpen ? (
                    <X className="h-6 w-6" />
                  ) : (
                    <Menu className="h-6 w-6" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-2 mt-8">
                  {navigationItems.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                          isActive
                            ? 'bg-primary text-primary-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main style={{ paddingTop: `${headerHeight}px` }} className="flex-1">
        {children}
      </main>

      <footer className="bg-card border-t border-border mt-24">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={IMAGES.LOGO} 
                  alt="Core Guard Logo" 
                  className="h-10 w-auto"
                />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Expert en Plan de Continuité d'Activité (PCA) et Plan de Reprise d'Activité (PRA).
                Plus de 20 ans d'expérience au service de la continuité de votre activité.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                Navigation
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to={ROUTE_PATHS.SERVICES}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Notre métier
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTE_PATHS.PCA}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    PCA
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTE_PATHS.PRA}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    PRA
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTE_PATHS.CONTACT}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                Contact
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Email : contact@coreguard.fr</li>
                <li>Téléphone : 07 80 87 63 77</li>
                <li>Adresse : Paris, France</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-muted-foreground">
                © 2026 Core Guard. Tous droits réservés.
              </p>
              <div className="flex gap-6">
                <Link
                  to="#"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Mentions légales
                </Link>
                <Link
                  to="#"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Politique de confidentialité
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
