import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Users, Code2, TrendingUp } from "lucide-react";

export default function Consulting() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-20">
        <div className="container">
          <h1 className="mb-6 text-foreground">Konsultverksamhet</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Elivra Consulting är uppdelat i tre huvudområden: Teknik, Utveckling och Managementkonsulting. Tillsammans täcker dessa områden hela kedjan – från nätverksteknik och design, till systemutveckling, affärs- och organisationsutveckling samt tillförlitlighet och säkerhetsstyrning.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Vi kombinerar djup teknisk erfarenhet med affärsmässig förståelse. Genom att integrera AI-driven automation, dataanalys och systemintegration hjälper vi operatörer, stadsnät och tjänsteleverantörer att utveckla smartare, mer effektiva verksamheter.
            </p>
          </div>
        </div>
      </section>

      {/* Main Areas */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <h2 className="mb-12 text-center text-foreground">Våra kompetensområden</h2>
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
                  Management- och strategi-konsulting med bred och djup erfarenhet inom affärs- och organisationsutveckling, projektledning och driftsäkerhet.
                </p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Kompetensområden:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Projektledning och säkerhet för nät och tjänster</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Dataskydd (GDPR, EU AI Act)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Intelligent processautomation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>FTTH- och IoT-integration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Affärsutveckling och effektivisering</span>
                    </li>
                  </ul>
                </div>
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
                  Systemutveckling & Förvaltning med många års erfarenhet av utveckling av driftkritiska system inom telekom och digital infrastruktur.
                </p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Expertis:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>OSS / BSS-system – design, integration och modernisering</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Elivra Service Manager (ESM)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Agila metoder (Scrum, TDD)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>AI-baserad insikt och automation</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-primary/5 p-4 rounded-lg mt-4">
                  <h4 className="font-semibold text-foreground mb-2">Produkter:</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• ESM – Elivra Service Manager</li>
                    <li>• Elivra AI – Access styrning och integration</li>
                    <li>• EDM – Elivra Device Manager</li>
                  </ul>
                </div>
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
                  Teknisk konsultation med expertis inom nätverksdesign och konfiguration, både aktiv och passiv (Ethernet, PON, 5G).
                </p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Kompetens:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Nätverksdesign och konfiguration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>PON, CWDM, MPLS, IPv6</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Second line NOC och beredskapstjänst</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>AI-stödd nätverksövervakning</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Prediktivt underhåll</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-primary/5 p-4 rounded-lg mt-4">
                  <h4 className="font-semibold text-foreground mb-2">Utrustning:</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Switchar: ZTE, Alcatel</li>
                    <li>• CPE:er: Icotera, Inteno</li>
                    <li>• PON-system: Nokia</li>
                    <li>• Brandväggar: Fortinet, Cisco</li>
                    <li>• OSS/BSS: Netadmin, Flow, MSM</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* OSS/BSS Experience */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-8 text-foreground">Erfarenhet från OSS/BSS och systemutveckling</h2>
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

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="mb-6">Behöver ni konsultstöd?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Våra konsulter kombinerar teknisk expertis med affärsmässig förståelse för att leverera resultat.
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
