import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-xl font-bold text-primary">Elivra</span>
              <span className="text-xl font-light text-foreground">|consulting</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Nordisk systemintegratör inom telekom, IT och AI
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Snabblänkar</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/tjanster" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Tjänster
                </Link>
              </li>
              <li>
                <Link href="/konsultverksamhet" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Konsultverksamhet
                </Link>
              </li>
              <li>
                <Link href="/elivra-ai" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Elivra AI
                </Link>
              </li>
              <li>
                <Link href="/om-oss" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Om Oss
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Mail className="h-5 w-5 text-primary mt-0.5" />
                <span className="text-sm text-muted-foreground">info@elivra.se</span>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="h-5 w-5 text-primary mt-0.5" />
                <span className="text-sm text-muted-foreground">+46 (0)XX XXX XX XX</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <span className="text-sm text-muted-foreground">Sverige</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Elivra Consulting. Alla rättigheter förbehållna.
          </p>
        </div>
      </div>
    </footer>
  );
}
