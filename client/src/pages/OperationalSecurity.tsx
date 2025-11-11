import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Shield, Lock, AlertTriangle, FileCheck } from "lucide-react";

export default function OperationalSecurity() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-20">
        <div className="container">
          <h1 className="mb-6 text-foreground">Operativ säkerhet och driftsäkerhet</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            De lokala fibernätsoperatörerna i Sverige har en stark och växande roll i samhället. Allt fler kritiska samhällsfunktioner är beroende av deras nät, vilket gör operativ säkerhet och driftsäkerhet till en avgörande faktor.
          </p>
        </div>
      </section>

      {/* Importance */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ett systematiskt och kontinuerligt arbete med säkerhet och tillförlitlighet stärker operatörens förmåga att förebygga, hantera och återhämta sig vid incidenter eller kriser.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Genom ett strukturerat angreppssätt ökar både kvalitet och tillgänglighet, samtidigt som operatören uppfyller kraven i gällande lagstiftning och föreskrifter.
            </p>
            <p className="text-lg text-foreground font-medium leading-relaxed">
              Elivra | Consulting hjälper operatörer och tjänsteleverantörer att uppnå den förväntade nivån av driftsäkerhet genom att kombinera teknisk kompetens, processförbättring och AI-stödd övervakning. Resultatet är högre robusthet, snabbare incidenthantering och en tryggare nätverksmiljö över tid.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <h2 className="mb-12 text-center text-foreground">Managementkonsulting & Operativ säkerhet</h2>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-12 leading-relaxed">
            Elivra Consulting erbjuder rådgivning inom nätverkssäkerhet, tjänsteintegritet och dataskydd. Vi hjälper operatörer, stadsnät och tjänsteleverantörer att uppfylla kraven i NIS2, GDPR och motsvarande svenska regelverk.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Network Security */}
            <Card className="border-2">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">Säkerhet i nät och tjänster</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Enligt Artikel 13a ("Säkerhet och integritet") ska leverantörer:
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                    </div>
                    <span>Vidta lämpliga tekniska och organisatoriska åtgärder för att skydda nät och tjänster</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                    </div>
                    <span>Säkerställa integritet och driftsäkerhet i nätens funktion</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                    </div>
                    <span>Rapportera säkerhetsincidenter med betydande påverkan till tillsynsmyndigheten</span>
                  </li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Elivra stödjer detta arbete genom att etablera strukturer för incidenthantering, kontinuitet och redundans, samt genom rådgivning inom teknisk arkitektur och säker drift.
                </p>
              </CardContent>
            </Card>

            {/* Data Protection */}
            <Card className="border-2">
              <CardHeader>
                <Lock className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-2xl">Säkerhet vid behandling av personuppgifter</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Enligt Artikel 4 ("Säkerhet vid behandling") ska leverantörer:
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                    </div>
                    <span>Vidta tekniska och organisatoriska skyddsåtgärder för personuppgifter</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                    </div>
                    <span>Säkerställa säkerhet i hela behandlingskedjan</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                    </div>
                    <span>Anmäla personuppgiftsincidenter till tillsynsmyndighet, och vid behov informera berörda användare</span>
                  </li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Elivra hjälper verksamheter att skapa praktiska, mätbara och AI-stödda processer för dataskydd, med fokus på kontinuerlig övervakning, dokumentation och efterlevnad.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-12 text-center text-foreground">Vårt arbetssätt</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <AlertTriangle className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>Incidenthantering</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Vi etablerar strukturer för att snabbt identifiera, hantera och rapportera säkerhetsincidenter enligt gällande regelverk.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Shield className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>Kontinuitet och redundans</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Vi hjälper er att bygga robusta system med redundans och kontinuitetsplanering för att minimera driftstopp.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <FileCheck className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>Dokumentation och efterlevnad</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Kontinuerlig övervakning och dokumentation säkerställer att ni uppfyller kraven i NIS2, GDPR och svenska regelverk.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Lock className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>AI-stödd övervakning</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Med AI-baserad övervakning kan vi förutse och förebygga säkerhetsincidenter innan de påverkar driften.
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
          <h2 className="mb-6">Behöver ni stärka er säkerhet?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Kontakta oss för att diskutera hur vi kan hjälpa er att uppfylla säkerhetskrav och bygga en robust drift.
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
