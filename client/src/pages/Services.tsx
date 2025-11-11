import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Network, Code, Shield, GraduationCap, Package } from "lucide-react";

export default function Services() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-20">
        <div className="container">
          <h1 className="mb-6 text-foreground">Våra tjänster</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Vi erbjuder ett komplett utbud av tjänster inom telekommunikation, IT och AI-automation. Från projektledning till systemutveckling och teknisk support.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Projektledning */}
            <Card className="border-2">
              <CardHeader>
                <Network className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">Projektledning</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Helhetsansvar för projekt inom telekom och digital infrastruktur – från idé till genomförande.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Vi kombinerar teknisk kompetens med AI-stödd analys, vilket ger hög kvalitet, transparens och effektivitet genom hela projektcykeln.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Förstudier & Pilotprojekt</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>FTTH-planering & Implementering</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Utvecklings- & förändringsprojekt</span>
                  </li>
                </ul>
                <Link href="/projektledning">
                  <Button variant="outline" className="gap-2 mt-4">
                    Läs mer
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Utveckling */}
            <Card className="border-2">
              <CardHeader>
                <Code className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">Utveckling</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Systemutveckling & Förvaltning med fokus på OSS/BSS-system, design, integration och modernisering.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Vi utvecklar anpassade lösningar som kopplar samman digitala processer med realtidsdata från nätet.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>OSS / BSS-system</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Elivra Service Manager (ESM)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>AI-driven automation och övervakning</span>
                  </li>
                </ul>
                <Link href="/konsultverksamhet">
                  <Button variant="outline" className="gap-2 mt-4">
                    Läs mer
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Teknik och support */}
            <Card className="border-2">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">Teknik och support</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Teknisk konsultation med expertis inom nätverksdesign och konfiguration, både aktiv och passiv (Ethernet, PON, 5G).
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Vi bygger och optimerar telekomnätverk, implementerar intelligent trafikanalys och säkerhet samt access hantering.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Nätverksdesign och konfiguration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Second line NOC och beredskapstjänst</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>AI-stödd nätverksövervakning</span>
                  </li>
                </ul>
                <Link href="/konsultverksamhet">
                  <Button variant="outline" className="gap-2 mt-4">
                    Läs mer
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Utbildning */}
            <Card className="border-2">
              <CardHeader>
                <GraduationCap className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">Utbildning</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Kunskapsöverföring och utbildning inom telekom, IT-system och AI-lösningar.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Vi hjälper er att bygga intern kompetens och förstå era system bättre genom skräddarsydda utbildningar.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Telekom och nätverksteknik</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>OSS/BSS-system</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>AI-automation och intelligenta system</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Produkter */}
            <Card className="border-2 lg:col-span-2">
              <CardHeader>
                <Package className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">Produkter</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Vi utvecklar egna produkter och plattformar som kan användas av flera kunder för att effektivisera drift och automation.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">ESM – Elivra Service Manager</h4>
                    <p className="text-sm text-muted-foreground">
                      Modulär plattform för drift och automation
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Elivra AI</h4>
                    <p className="text-sm text-muted-foreground">
                      Central hantering av access styrning, integration och app för samtal med verksamheten
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">EDM – Elivra Device Manager</h4>
                    <p className="text-sm text-muted-foreground">
                      Säker konfiguration och provisionering av enheter
                    </p>
                  </div>
                </div>
                <Link href="/elivra-ai">
                  <Button variant="outline" className="gap-2 mt-4">
                    Läs mer om Elivra AI
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Provisioning Solutions Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <h2 className="mb-12 text-center text-foreground">Provisioneringslösningar</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Tekniker beroende, ingen lösning</CardTitle>
                <CardDescription>Första steget</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  I detta skede är verksamheten helt beroende av enskilda tekniker för att hantera provisionering och konfiguration.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Utvecklarberoende, egen lösning</CardTitle>
                <CardDescription>Andra steget</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  En egen lösning har utvecklats, men verksamheten är fortfarande beroende av specifika utvecklare för underhåll och vidareutveckling.
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary border-2">
              <CardHeader>
                <CardTitle>OSS system som är hanterbart</CardTitle>
                <CardDescription>Bästa lösningen</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Ett professionellt OSS-system som minskar beroenden och ger flexibilitet:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Stödjer ny hårdvara</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Stödjer nya abonnemangsformer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Stödjer förändrade processer</span>
                  </li>
                </ul>
                <p className="text-foreground font-medium mt-4">
                  Bästa lösningen är ofta att se till att nätdesignen och provisioneringslösningen samverkar.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container text-center">
          <h2 className="mb-6 text-foreground">Vill du veta mer?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Kontakta oss för att diskutera hur våra tjänster kan hjälpa er verksamhet.
          </p>
          <Link href="/kontakt">
            <Button size="lg" className="gap-2">
              Kontakta Oss
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
