import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Network, Code, Shield, Lightbulb } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 md:py-32">
        <div className="container">
          <div className="max-w-4xl">
            <h1 className="mb-6 text-foreground">
              Nordisk systemintegratör inom telekom, IT och AI
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Elivra consulting är en nordisk systemintegratör med expertis inom telekommunikation, IT och AI-driven automation.
            </p>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl leading-relaxed">
              Genom att kombinera partnerskap med marknadsledande tillverkare, kundnära samarbete och egen innovation inom intelligenta systemlösningar levererar vi projekt som spänner från strategi till drift.
            </p>
            <p className="text-lg text-muted-foreground mb-10 max-w-3xl leading-relaxed">
              Våra konsulter utvecklar och anpassar system med fokus på funktion, säkerhet och flexibilitet – alltid med målet att tillföra mervärde och överföra kompetens till våra kunder.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/tjanster">
                <Button size="lg" className="gap-2">
                  Våra Tjänster
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/kontakt">
                <Button size="lg" variant="outline">
                  Kontakta Oss
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-foreground">Våra tjänster</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Vi erbjuder ett brett spektrum av tjänster inom telekom, IT och AI-automation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <Network className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Projektledning</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Helhetsansvar för projekt inom telekom och digital infrastruktur – från idé till genomförande.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <Code className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Utveckling</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  OSS/BSS-system, integration och modernisering med fokus på AI-driven automation.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Teknik och support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Expertis inom nätverksdesign, konfiguration och drift av telekommunikationsnät.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <Lightbulb className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Utbildning</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Kunskapsöverföring och utbildning inom telekom, IT-system och AI-lösningar.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/tjanster">
              <Button variant="outline" size="lg" className="gap-2">
                Se alla tjänster
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Elivra AI Highlight */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6 text-foreground">Elivra AI: Prata med din verksamhet dygnet alla timmar</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Elivra AI har API och gränssnitt mot administrativa system samt aktivering via ESM.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                  </div>
                  <p className="text-muted-foreground">
                    Möjlighet att ställa frågor som drift, nät, ekonomi etc direkt i Elivra AI APP/Webb
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                  </div>
                  <p className="text-muted-foreground">
                    Elivra AI auto NOC. Dynamisk kontroll larm och händelser med respons
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                  </div>
                  <p className="text-muted-foreground">
                    ESM hanterar aktivering/deaktivering av tjänsterna
                  </p>
                </li>
              </ul>
              <Link href="/elivra-ai">
                <Button size="lg" className="gap-2">
                  Läs mer om Elivra AI
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-4">
              <img 
                src="/elivra-ai-diagram.png" 
                alt="Elivra AI System Architecture" 
                className="w-full h-auto rounded"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="mb-6">Redo att transformera er verksamhet?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Kontakta oss idag för att diskutera hur vi kan hjälpa er med telekom, IT och AI-lösningar.
          </p>
          <Link href="/kontakt">
            <Button size="lg" variant="secondary" className="gap-2">
              Kontakta Oss
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
