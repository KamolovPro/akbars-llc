import { useState } from "react";
import { CheckCircle, Send } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/config/siteConfig";
import { useToast } from "@/hooks/use-toast";

const GetAQuote = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setSubmitted(true);
    toast({
      title: "Quote Request Received!",
      description: "Our team will contact you within 24 hours.",
    });
  };

  if (submitted) {
    return (
      <Layout>
        <section className="py-20 md:py-32">
          <div className="container">
            <div className="max-w-md mx-auto text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-accent" />
              </div>
              <h1 className="text-3xl font-display font-bold text-foreground mb-4">
                Thank You!
              </h1>
              <p className="text-muted-foreground mb-6">
                We've received your quote request. Our team will review your 
                information and get back to you within 24 hours.
              </p>
              <p className="text-foreground font-medium">
                Need immediate assistance? Call us at:
              </p>
              <a 
                href={`tel:${siteConfig.contact.phoneRaw}`}
                className="text-xl text-accent font-semibold hover:underline"
              >
                {siteConfig.contact.phone}
              </a>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient py-16 md:py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Get A Free Quote
            </h1>
            <p className="text-lg text-white/90">
              Tell us about your freight needs and we'll provide a competitive quote within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input id="firstName" required placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input id="lastName" required placeholder="Doe" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" required placeholder="john@company.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input id="phone" type="tel" required placeholder="(555) 123-4567" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company Name</Label>
                  <Input id="company" placeholder="Your Company Inc." />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="origin">Origin (City, State) *</Label>
                    <Input id="origin" required placeholder="Chicago, IL" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="destination">Destination (City, State) *</Label>
                    <Input id="destination" required placeholder="Los Angeles, CA" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="weight">Approximate Weight (lbs)</Label>
                    <Input id="weight" type="number" placeholder="40000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred Ship Date</Label>
                    <Input id="date" type="date" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="details">Additional Details</Label>
                  <Textarea 
                    id="details" 
                    placeholder="Please provide any additional information about your shipment (type of freight, special requirements, etc.)"
                    rows={4}
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full md:w-auto bg-accent hover:bg-accent/90 text-accent-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      Submit Quote Request
                      <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-secondary rounded-lg p-6 sticky top-24">
                <h3 className="text-xl font-display font-bold text-foreground mb-4">
                  Why Get a Quote?
                </h3>
                <ul className="space-y-3 mb-6">
                  {[
                    "Competitive pricing with no hidden fees",
                    "Fast response within 24 hours",
                    "No obligation to book",
                    "Expert freight consultation",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-muted-foreground">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="border-t border-border pt-6">
                  <p className="text-sm text-muted-foreground mb-2">
                    Need a quote faster?
                  </p>
                  <a 
                    href={`tel:${siteConfig.contact.phoneRaw}`}
                    className="text-lg font-semibold text-accent hover:underline"
                  >
                    {siteConfig.contact.phone}
                  </a>
                  <p className="text-sm text-muted-foreground mt-1">
                    {siteConfig.workingHours.dispatch}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GetAQuote;
