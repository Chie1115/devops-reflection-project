import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { MessageSquare, Zap, Shield, Network, ArrowRight } from "lucide-react";

export default function ElivraAI() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent/10 via-background to-primary/5 py-20">
        <div className="container">
          <h1 className="mb-6 text-foreground">Elivra AI: Prata med din verksamhet dygnet alla timmar</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Elivra AI har API och gränssnitt mot administrativa system samt aktivering via ESM. En intelligent lösning som integrerar med era befintliga system för automatiserad drift och övervakning.
          </p>
        </div>
      </section>

      {/* System Diagram */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="mb-12 text-center text-foreground">Systemarkitektur</h2>
            <div className="bg-white rounded-lg shadow-xl p-6 md:p-8">
              <img 
                src="/elivra-ai-diagram.png" 
                alt="Elivra AI System Architecture Diagram" 
                className="w-full h-auto rounded"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <h2 className="mb-12 text-center text-foreground">Nyckelfunktioner</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2">
              <CardHeader>
                <MessageSquare className="h-12 w-12 text-accent mb-4" />
                <CardTitle>Intelligent Kommunikation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Möjlighet att ställa frågor som drift, nät, ekonomi etc direkt i Elivra AI APP/Webb. Få svar dygnet runt baserat på er verksamhetsdata.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <Zap className="h-12 w-12 text-accent mb-4" />
                <CardTitle>Auto NOC</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Elivra AI auto NOC. Dynamisk kontroll av larm och händelser med automatisk respons. Prediktivt underhåll och intelligent felhantering.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <Shield className="h-12 w-12 text-accent mb-4" />
                <CardTitle>ESM Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  ESM hanterar aktivering/deaktivering av tjänsterna. Centraliserad kontroll och automatiserad provisionering av nättjänster.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <Network className="h-12 w-12 text-accent mb-4" />
                <CardTitle>Systemintegrationer</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  API och gränssnitt mot administrativa system (CRM, administrativa system) samt aktivering via ESM. Sömlös integration med befintliga system.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 md:col-span-2">
              <CardHeader>
                <CardTitle>Nätverkshantering</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Elivra AI hanterar olika typer av nätverksinfrastruktur:
                </p>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="bg-muted/50 p-4 rounded text-center">
                    <p className="font-medium text-foreground">Switchar</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded text-center">
                    <p className="font-medium text-foreground">DSL</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded text-center">
                    <p className="font-medium text-foreground">PON</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded text-center">
                    <p className="font-medium text-foreground">Extreme</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded text-center">
                    <p className="font-medium text-foreground">Övr. nät</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Integration Details */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-12 text-center text-foreground">Systemintegration</h2>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>NETadmin Integration</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Elivra AI integrerar med NETadmin för central hantering av nätverksresurser och aktivering av tjänster genom ESM.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>CRM System</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Direkt integration med CRM-system för att hantera kunddata, abonnemang och tjänsteaktivering.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Administrativa System</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    API och gränssnitt mot administrativa system för ekonomi, fakturering och rapportering.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Nokia SR/ESS</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Integration med Nokia SR/ESS för hantering av PON-nät och fiber-infrastruktur.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="mb-6">Intresserad av Elivra AI?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Kontakta oss för att diskutera hur Elivra AI kan transformera er verksamhet med intelligent automation.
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
