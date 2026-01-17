import { Link } from "react-router-dom";
import { CheckCircle, Truck, DollarSign, Heart, Calendar, ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

const DriveWithUs = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient py-20 md:py-28">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Drive With Us
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Join one of the most respected trucking companies in the industry. 
              We offer competitive pay, excellent benefits, and treat our drivers like family.
            </p>
            <Button 
              asChild 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8"
            >
              <a href={`mailto:${siteConfig.contact.email}?subject=Driver Application`}>
                Apply Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Driver Benefits
            </h2>
            <p className="text-muted-foreground text-lg">
              We invest in our drivers because they are the backbone of our company
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.driverBenefits.map((benefit, index) => (
              <div 
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border"
              >
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-foreground">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Why Drivers Choose {siteConfig.company.name}
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: DollarSign,
                    title: "Competitive Pay",
                    description: "Top-tier per-mile rates with performance bonuses and consistent miles to maximize your earnings."
                  },
                  {
                    icon: Truck,
                    title: "Modern Equipment",
                    description: "Drive late-model trucks (2022 and newer) equipped with the latest safety and comfort features."
                  },
                  {
                    icon: Calendar,
                    title: "Home Time",
                    description: "We understand family matters. Enjoy regular home time and flexible scheduling options."
                  },
                  {
                    icon: Heart,
                    title: "Great Benefits",
                    description: "Comprehensive health, dental, and vision insurance plus 401(k) with company match."
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="p-3 rounded-lg bg-accent/10">
                      <item.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-1">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card rounded-lg p-8 shadow-card">
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">
                Requirements
              </h3>
              <ul className="space-y-3 mb-8">
                {[
                  "Valid Class A CDL",
                  "Minimum 2 years OTR experience",
                  "Clean driving record",
                  "Pass DOT physical and drug screen",
                  "No DUI/DWI in last 5 years",
                  "Must be at least 23 years old",
                ].map((req, index) => (
                  <li key={index} className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
              <Button 
                asChild 
                size="lg" 
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <a href={`mailto:${siteConfig.contact.email}?subject=Driver Application`}>
                  Start Your Application
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Have Questions?
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              Our recruiting team is here to answer any questions you may have about 
              joining the {siteConfig.company.name} family.
            </p>
            <p className="text-xl font-semibold text-accent mb-8">
              Call us: {siteConfig.contact.phone}
            </p>
            <Button asChild variant="outline" size="lg">
              <Link to="/contacts">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DriveWithUs;
