import { Link } from "react-router-dom";
import { CheckCircle, Truck, DollarSign, Heart, Calendar, ArrowRight, Shield, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";
import driverImage from "@/assets/driver-portrait.jpg";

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

const DriveWithUs = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="container relative z-10 pt-32 pb-20">
          <motion.div 
            className="max-w-3xl"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.span variants={fadeInUp} className="badge-accent mb-6 inline-block">
              Now Hiring Drivers
            </motion.span>
            <motion.h1 variants={fadeInUp} className="text-primary-foreground mb-6">
              Build Your Career With{" "}
              <span className="text-accent">{siteConfig.company.name}</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-primary-foreground/80 mb-10 max-w-2xl leading-relaxed">
              Join one of the most respected trucking companies in the industry. 
              We offer competitive pay, excellent benefits, and treat our drivers like family.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 h-14 shadow-lg shadow-accent/30 font-semibold"
              >
                <a href={`mailto:${siteConfig.contact.email}?subject=Driver Application`} className="flex items-center gap-2">
                  Apply Now
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
              <Button 
                asChild 
                size="lg"
                className="bg-primary-foreground/10 backdrop-blur border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 h-14 font-semibold"
              >
                <a href={`tel:${siteConfig.contact.phoneRaw}`}>
                  Call Recruiting
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="relative -mt-16 z-20 pb-16">
        <div className="container">
          <motion.div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {[
              { icon: DollarSign, value: "Top Pay", label: "Competitive CPM" },
              { icon: Calendar, value: "Weekly", label: "Home Time" },
              { icon: Truck, value: "2022+", label: "Model Trucks" },
              { icon: Heart, value: "Full", label: "Benefits Package" },
            ].map((stat, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="bg-card rounded-2xl p-6 shadow-card-lg border border-border/50 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="h-6 w-6 text-accent" />
                </div>
                <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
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
              Driver Benefits
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-foreground mb-4">
              We Invest In Our Drivers
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg">
              Because they are the backbone of our company. Here's what you'll enjoy when you join our team.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {siteConfig.driverBenefits.map((benefit, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border/50 shadow-card hover:shadow-card-hover transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-5 w-5 text-accent" />
                </div>
                <span className="text-foreground font-medium">{benefit}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="section-padding bg-secondary">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="order-2 lg:order-1"
            >
              <motion.span variants={fadeInUp} className="badge-accent mb-4 inline-block">
                Why Join Us
              </motion.span>
              <motion.h2 variants={fadeInUp} className="text-foreground mb-6">
                Why Drivers Choose {siteConfig.company.name}
              </motion.h2>
              
              <motion.div variants={stagger} className="space-y-6">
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
                  <motion.div 
                    key={index} 
                    variants={fadeInUp}
                    className="flex gap-5 p-5 rounded-2xl bg-card border border-border/50 shadow-card"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-7 w-7 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-foreground mb-1">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <div className="bg-card rounded-3xl p-8 shadow-card-lg border border-border/50">
                <div className="rounded-2xl overflow-hidden mb-6">
                  <img 
                    src={driverImage} 
                    alt="Professional truck driver"
                    className="w-full h-auto"
                  />
                </div>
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
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="h-4 w-4 text-accent" />
                      </div>
                      {req}
                    </li>
                  ))}
                </ul>
                <Button 
                  asChild 
                  size="lg" 
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-14 text-lg font-semibold"
                >
                  <a href={`mailto:${siteConfig.contact.email}?subject=Driver Application`} className="flex items-center justify-center gap-2">
                    Start Your Application
                    <ArrowRight className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-padding">
        <div className="container">
          <motion.div 
            className="bg-primary rounded-3xl p-8 md:p-12 lg:p-16 text-center relative overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />
            </div>
            <div className="relative z-10">
              <motion.h2 variants={fadeInUp} className="text-primary-foreground mb-4">
                Have Questions?
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
                Our recruiting team is here to answer any questions you may have about 
                joining the {siteConfig.company.name} family.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  asChild 
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 h-14 font-semibold"
                >
                  <a href={`tel:${siteConfig.contact.phoneRaw}`} className="flex items-center gap-2">
                    Call {siteConfig.contact.phone}
                  </a>
                </Button>
                <Button 
                  asChild 
                  size="lg"
                  className="bg-primary-foreground/10 backdrop-blur border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 h-14 font-semibold"
                >
                  <Link to="/contacts">Contact Us</Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default DriveWithUs;
