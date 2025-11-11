import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Users, Code2, TrendingUp, Award } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-20">
        <div className="container">
          <h1 className="mb-6 text-foreground">Om Elivra Consulting</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Elivra Consulting är uppdelat i tre huvudområden: Teknik, Utveckling och Managementkonsulting. Tillsammans täcker dessa områden hela kedjan – från nätverksteknik och design, till systemutveckling, affärs- och organisationsutveckling samt tillförlitlighet och säkerhetsstyrning.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="text-foreground mb-6">Översikt</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Vi kombinerar djup teknisk erfarenhet med affärsmässig förståelse. Genom att integrera AI-driven automation, dataanalys och systemintegration hjälper vi operatörer, stadsnät och tjänsteleverantörer att utveckla smartare, mer effektiva verksamheter.
            </p>
          </div>
        </div>
      </section>

      {/* Teams */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <h2 className="mb-12 text-center text-foreground">Våra team</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Management Consulting */}
            <Card className="border-2">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">Managementkonsulting</CardTitle>
                <CardDescription>3 seniora konsulter</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Inom Management Consultancy arbetar tre seniora konsulter med bred och djup erfarenhet inom affärs- och organisationsutveckling, projektledning och driftsäkerhet.
                </p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Kompetensområden:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Kravställning och teknisk lösningsutveckling</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Offentlig upphandling</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Ledarskap och förändringsledning</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Strategisk planering och digital transformation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Business Process Management</span>
                    </li>
                  </ul>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Vi stödjer kommuner, myndigheter och operatörer i strategisk planering, digital transformation och förändringsarbete. Våra konsulter hanterar även avtalsförhandlingar, styrningsmodeller och riskanalyser.
                </p>
              </CardContent>
            </Card>

            {/* Development */}
            <Card className="border-2">
              <CardHeader>
                <Code2 className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">Utveckling</CardTitle>
                <CardDescription>7 personer inkl. chef (Ø 48 år)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Inom Development-enheten arbetar sju personer inklusive chef. Med en genomsnittsålder på 48 år har teamet många års erfarenhet av utveckling av driftkritiska system inom telekom och digital infrastruktur.
                </p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Expertis:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Komplexa applikationer och stora databaser</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Agila metoder (Scrum, TDD)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>System- och lösningsutveckling</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>AI-baserad insikt och automation</span>
                    </li>
                  </ul>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Enheten utvecklar nya lösningar som ofta leder till standardiserade produkter och plattformar som kan användas av flera kunder.
                </p>
              </CardContent>
            </Card>

            {/* Technology */}
            <Card className="border-2">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">Teknik</CardTitle>
                <CardDescription>3 konsulter inkl. chef (Ø 43 år)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Inom Teknik arbetar tre konsulter inklusive ansvarig chef. Trots en relativt ung genomsnittsålder på 43 år är den samlade kompetensen och erfarenhetsnivån mycket hög.
                </p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Kompetens:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>PON, CWDM, MPLS, IPv6</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Design, konfiguration och drift av fibernät</span>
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
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Den höga kompetensen har gett Elivra ett gott internationellt rykte och lett till uppdrag även utanför Sverige.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* OSS/BSS Heritage */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-4 mb-8">
              <Award className="h-12 w-12 text-accent flex-shrink-0" />
              <div>
                <h2 className="mb-4 text-foreground">Erfarenhet från OSS/BSS och systemutveckling</h2>
              </div>
            </div>
            <Card className="border-2 border-primary">
              <CardContent className="pt-6 space-y-4">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Elivras kompetens inom stödsystem (OSS/BSS) är unik. En av våra nyckelpersoner var med och grundade Netadmin System Sweden AB, och två av våra nyckelpersoner har utvecklat NETadmin-systemet från första versionen till version 9.3.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  NETadmin används idag av de flesta svenska stadsnät och av kunder i 19 länder.
                </p>
                <p className="text-lg text-foreground font-medium leading-relaxed">
                  Denna erfarenhet är grunden för Elivras arbete med nästa generations OSS/BSS, IoT-integration och AI-baserad övervakning – en kombination av beprövad kompetens och nytänkande teknologi.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-8 text-center text-foreground">Våra produkter</h2>
            <p className="text-lg text-muted-foreground text-center mb-12 leading-relaxed">
              Enheten utvecklar nya lösningar som ofta leder till standardiserade produkter och plattformar som kan användas av flera kunder.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>ESM</CardTitle>
                  <CardDescription>Elivra Service Manager</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Modulär plattform för drift och automation
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Elivra AI</CardTitle>
                  <CardDescription>AI-driven automation</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Central hantering av access styrning, integration, app för samtal med verksamheten och autentisering
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>EDM</CardTitle>
                  <CardDescription>Elivra Device Manager</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Säker konfiguration och provisionering av enheter
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-8 text-center text-foreground">Utrustning och mjukvara</h2>
            <p className="text-lg text-muted-foreground text-center mb-12 leading-relaxed">
              Bland den utrustning och mjukvara vi arbetar med – och behärskar på djupet:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Switchar</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">ZTE, Alcatel</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>CPE:er</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Icotera, Inteno</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>PON-system</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Nokia</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Brandväggar</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Fortinet, Cisco</p>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>OSS/BSS-system</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Netadmin, Flow, MSM</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="mb-6">Vill du veta mer om oss?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Kontakta oss för att diskutera hur vi kan hjälpa er verksamhet.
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
