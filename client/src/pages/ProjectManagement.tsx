import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Target, Search, Network, RefreshCw } from "lucide-react";

export default function ProjectManagement() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-20">
        <div className="container">
          <h1 className="mb-6 text-foreground">Projektledning</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Helhetsansvar för projekt inom telekom och digital infrastruktur – från idé till genomförande. Vi kombinerar teknisk kompetens med AI-stödd analys, vilket ger hög kvalitet, transparens och effektivitet genom hela projektcykeln.
          </p>
        </div>
      </section>

      {/* Project Types */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Feasibility Studies */}
            <Card className="border-2">
              <CardHeader>
                <Search className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">Förstudier & Pilotprojekt</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Genomförbarhetsanalyser, affärsnytta, proof-of-concept och pilotinföranden av nya nätverkstekniker eller digitala tjänster.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Tekniska och ekonomiska genomförbarhetsanalyser</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Affärsnyttoanalyser och ROI-beräkningar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Proof-of-concept för nya teknologier</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Pilotimplementationer med utvärdering</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* FTTH Planning */}
            <Card className="border-2">
              <CardHeader>
                <Network className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">FTTH-planering & Implementering</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Fältundersökningar, design, dokumentation, installation, testning och kravhantering – både Active Ethernet och PON-nät.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Fältundersökningar och behovsanalys</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Nätdesign för Active Ethernet och PON</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Teknisk dokumentation och ritningar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Installation, testning och driftsättning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Kravhantering och kvalitetssäkring</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Development Projects */}
            <Card className="border-2 lg:col-span-2">
              <CardHeader>
                <RefreshCw className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">Utvecklings- & förändringsprojekt (FTTH)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Modernisering, processförbättring och integration av OSS/BSS- och IoT-system. Vi hjälper operatörer och stadsnät att utvecklas mot en mer automatiserad och intelligent drift.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Modernisering</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Uppgradering av befintliga nät</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Migration till nya teknologier</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Systemintegration och konsolidering</span>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Processförbättring</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Automatisering av manuella processer</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>AI-driven övervakning och drift</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>IoT-integration för smartare nät</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Project Approach */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-12 text-center text-foreground">Vårt arbetssätt</h2>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Teknisk kompetens</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Våra projektledare har djup teknisk förståelse inom telekom och IT, vilket möjliggör effektiv kommunikation med både tekniska team och affärsledning.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI-stödd analys</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Vi använder AI-verktyg för projektanalys, riskbedömning och resursoptimering, vilket ger bättre beslutsunderlag och högre projektframgång.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Transparens och kvalitet</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Tydlig kommunikation, regelbunden rapportering och kvalitetssäkring i varje fas säkerställer att projektet levererar enligt plan och budget.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Effektivitet genom hela projektcykeln</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Från förstudie till driftsättning och uppföljning – vi säkerställer att projektet levererar värde i varje fas och att kunskapen överförs till er organisation.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="mb-6">Planerar ni ett projekt?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Kontakta oss för att diskutera hur vi kan leda ert projekt till framgång.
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
