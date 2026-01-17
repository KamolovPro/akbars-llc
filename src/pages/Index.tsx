import { Link } from "react-router-dom";
import { ArrowRight, Shield, Clock, TrendingUp, CheckCircle, Truck, Package, Timer, Award, Phone, Play } from "lucide-react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";
import heroImage from "@/assets/hero-truck-new.jpg";
import fleetImage from "@/assets/fleet.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const serviceIcons = [Package, Truck, Timer, Award];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 hero-overlay" />
        </div>
        
        <div className="container relative z-10 pt-32 pb-20">
          <motion.div 
            className="max-w-3xl"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div 
              variants={fadeInUp}
              className="mb-6"
            >
              <span className="badge-accent">
                Trusted by 500+ businesses nationwide
              </span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="text-white mb-6"
            >
              Your Freight,{" "}
              <span className="text-gradient">Delivered On Time.</span>{" "}
              Every Time.
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-xl md:text-2xl text-white/80 mb-10 leading-relaxed max-w-2xl"
            >
              {siteConfig.company.description}
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button 
                asChild 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 h-14 shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 transition-all font-semibold"
              >
                <Link to="/get-a-quote" className="flex items-center gap-2">
                  Get Free Quote
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg"
                className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white hover:text-primary text-lg px-8 h-14 font-semibold"
              >
                <a href={`tel:${siteConfig.contact.phoneRaw}`} className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Call {siteConfig.contact.phone}
                </a>
              </Button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div 
              variants={fadeInUp}
              className="mt-16 flex flex-wrap items-center gap-8"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
                  <Shield className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-white font-semibold">Fully Insured</p>
                  <p className="text-white/60 text-sm">Licensed & Bonded</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-white font-semibold">24/7 Support</p>
                  <p className="text-white/60 text-sm">Always Available</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-white font-semibold">99.2% On-Time</p>
                  <p className="text-white/60 text-sm">Delivery Rate</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-white/50 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-24 z-20 pb-12">
        <div className="container">
          <motion.div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            {siteConfig.stats.map((stat, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="bg-card rounded-2xl p-6 lg:p-8 shadow-card-lg border border-border/50 text-center"
              >
                <p className="stat-number text-accent">
                  {stat.value}
                </p>
                <p className="text-muted-foreground font-medium mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="container">
          <motion.div 
            className="text-center max-w-2xl mx-auto mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.span variants={fadeInUp} className="badge-accent mb-4 inline-block">
              Our Services
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-foreground mb-4">
              Comprehensive Freight Solutions
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg">
              From full truckload to expedited shipping, we've got you covered with reliable, cost-effective logistics solutions.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {siteConfig.services.map((service, index) => {
              const Icon = serviceIcons[index] || Package;
              return (
                <motion.div 
                  key={index}
                  variants={fadeInUp}
                  className="premium-card p-8 accent-border group cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all">
                    <Icon className="h-7 w-7 text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* About / Fleet Section */}
      <section className="section-padding bg-secondary">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span variants={fadeInUp} className="badge-accent mb-4 inline-block">
                About Us
              </motion.span>
              <motion.h2 variants={fadeInUp} className="text-foreground mb-6">
                Why Choose {siteConfig.company.name}?
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-muted-foreground text-lg mb-8 leading-relaxed">
                With over 15 years of experience in the freight industry, we've built 
                a reputation for reliability, safety, and exceptional customer service.
                Our modern fleet and dedicated team ensure your cargo arrives safely and on schedule.
              </motion.p>

              <motion.div variants={stagger} className="space-y-4">
                {[
                  { icon: Shield, text: "Fully insured and licensed carrier (USDOT: " + siteConfig.licenses.usdot + ")" },
                  { icon: Clock, text: "24/7 dispatch and real-time GPS tracking" },
                  { icon: TrendingUp, text: "Competitive rates with transparent pricing" },
                  { icon: CheckCircle, text: "Experienced, safety-certified drivers" },
                ].map((item, index) => (
                  <motion.div 
                    key={index} 
                    variants={fadeInUp}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-5 w-5 text-accent" />
                    </div>
                    <span className="text-foreground font-medium">{item.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-card-lg">
                <img 
                  src={fleetImage} 
                  alt="Our fleet of modern trucks"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-6 shadow-card-lg border border-border/50 max-w-xs">
                <p className="text-4xl font-display font-black text-accent mb-1">500+</p>
                <p className="text-foreground font-semibold">Trucks in Fleet</p>
                <p className="text-muted-foreground text-sm">Modern, well-maintained equipment</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0 bg-primary" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="container relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeInUp} className="text-primary-foreground mb-6">
              Ready to Ship Your Freight?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-primary-foreground/80 text-xl mb-10">
              Get a competitive quote for your freight needs in minutes. 
              Our team is ready to help you move your cargo safely and on time.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-10 h-14 shadow-lg font-semibold"
              >
                <Link to="/get-a-quote" className="flex items-center gap-2">
                  Get Your Free Quote
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg"
                className="bg-primary-foreground/10 backdrop-blur border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-10 h-14 font-semibold"
              >
                <Link to="/drive-with-us">Join Our Team</Link>
              </Button>
            </motion.div>
            <motion.p variants={fadeInUp} className="text-primary-foreground/60 text-sm mt-6">
              Or call us directly: <a href={`tel:${siteConfig.contact.phoneRaw}`} className="text-accent font-semibold hover:underline">{siteConfig.contact.phone}</a>
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Drivers CTA Section */}
      <section className="section-padding">
        <div className="container">
          <motion.div 
            className="bg-secondary rounded-3xl p-8 md:p-12 lg:p-16 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.span variants={fadeInUp} className="badge-accent mb-4 inline-block">
              Now Hiring
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-foreground mb-4">
              Join Our Team of Drivers
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              We're always looking for experienced, safety-conscious drivers. 
              Enjoy competitive pay, great benefits, and a supportive team environment.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Button 
                asChild 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-lg px-8 h-14 font-semibold"
              >
                <Link to="/drive-with-us" className="flex items-center gap-2">
                  View Open Positions
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
