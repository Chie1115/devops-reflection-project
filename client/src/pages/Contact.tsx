import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    toast.success("Tack för ditt meddelande! Vi återkommer så snart som möjligt.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-20">
        <div className="container">
          <h1 className="mb-6 text-foreground">Kontakta Oss</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Har du frågor om våra tjänster eller vill diskutera ett projekt? Kontakta oss så återkommer vi så snart som möjligt.
          </p>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold mb-6 text-foreground">Kontaktinformation</h2>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <Mail className="h-8 w-8 text-primary mb-2" />
                      <CardTitle>E-post</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <a href="mailto:info@elivra.se" className="text-muted-foreground hover:text-primary transition-colors">
                        info@elivra.se
                      </a>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <Phone className="h-8 w-8 text-primary mb-2" />
                      <CardTitle>Telefon</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <a href="tel:+46XXXXXXXXX" className="text-muted-foreground hover:text-primary transition-colors">
                        +46 (0)XX XXX XX XX
                      </a>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <MapPin className="h-8 w-8 text-primary mb-2" />
                      <CardTitle>Plats</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Sverige
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle>Öppettider</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Måndag - Fredag:</span>
                    <span className="font-medium">08:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lördag - Söndag:</span>
                    <span className="font-medium">Stängt</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">Skicka ett meddelande</CardTitle>
                  <CardDescription>
                    Fyll i formuläret nedan så återkommer vi till dig så snart som möjligt.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Namn *</Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Ditt namn"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">E-post *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="din@email.se"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Telefon</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="+46 XX XXX XX XX"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Företag</Label>
                        <Input
                          id="company"
                          name="company"
                          placeholder="Ditt företag"
                          value={formData.company}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Meddelande *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Berätta om ditt projekt eller dina frågor..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full md:w-auto gap-2">
                      <Send className="h-5 w-5" />
                      Skicka meddelande
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map or Additional Info */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="mb-6 text-foreground">Vi ser fram emot att höra från dig</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Oavsett om du har frågor om våra tjänster, vill diskutera ett projekt eller bara vill veta mer om Elivra Consulting, är du välkommen att kontakta oss. Vi strävar efter att svara på alla förfrågningar inom 24 timmar.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <Card>
                <CardHeader>
                  <CardTitle>Snabb respons</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Vi svarar på förfrågningar inom 24 timmar
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Kostnadsfri konsultation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Första mötet är alltid kostnadsfritt
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Skräddarsydda lösningar</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Vi anpassar våra tjänster efter era behov
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
