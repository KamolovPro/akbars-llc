import { Link } from "react-router-dom";
import { ArrowRight, Shield, Clock, TrendingUp, CheckCircle } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";
import heroImage from "@/assets/hero-truck.jpg";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        
        <div className="container relative z-10">
          <div className="max-w-2xl animate-slide-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              {siteConfig.company.tagline}
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              {siteConfig.company.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8"
              >
                <Link to="/get-a-quote">
                  Get Free Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button 
                asChild 
                variant="outline" 
                size="lg"
                className="bg-transparent border-white text-white hover:bg-white hover:text-primary text-lg px-8"
              >
                <Link to="/drive-with-us">Join Our Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-secondary">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {siteConfig.stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p className="text-3xl md:text-4xl font-display font-bold text-accent">
                  {stat.value}
                </p>
                <p className="text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive freight solutions tailored to your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.services.map((service, index) => (
              <div 
                key={index}
                className="p-6 rounded-lg bg-card border border-border shadow-card hover:shadow-card-hover transition-shadow"
              >
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Why Choose {siteConfig.company.name}?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8">
                With over 15 years of experience in the freight industry, we've built 
                a reputation for reliability, safety, and exceptional customer service.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Shield, text: "Fully insured and licensed carrier" },
                  { icon: Clock, text: "24/7 dispatch and tracking available" },
                  { icon: TrendingUp, text: "Competitive rates with no hidden fees" },
                  { icon: CheckCircle, text: "Experienced, professional drivers" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <item.icon className="h-6 w-6 text-accent flex-shrink-0" />
                    <span className="text-primary-foreground/90">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary-foreground/10 rounded-lg p-8">
              <h3 className="text-2xl font-display font-bold mb-4">
                Ready to Ship?
              </h3>
              <p className="text-primary-foreground/80 mb-6">
                Get a competitive quote for your freight needs in minutes. 
                Our team is ready to help you move your cargo safely and on time.
              </p>
              <Button 
                asChild 
                size="lg" 
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <Link to="/get-a-quote">Request Free Quote</Link>
              </Button>
              <p className="text-center text-primary-foreground/60 text-sm mt-4">
                Or call us: {siteConfig.contact.phone}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Join Our Team of Drivers
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              We're always looking for experienced, safety-conscious drivers. 
              Enjoy competitive pay, great benefits, and a supportive team environment.
            </p>
            <Button 
              asChild 
              size="lg" 
              className="bg-primary hover:bg-primary/90"
            >
              <Link to="/drive-with-us">
                View Open Positions
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
