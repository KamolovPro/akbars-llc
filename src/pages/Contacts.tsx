import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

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

const Contacts = () => {
  const { contact, workingHours, licenses } = siteConfig;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-primary pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="container relative z-10">
          <motion.div 
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.span variants={fadeInUp} className="badge-accent mb-6 inline-block">
              Get In Touch
            </motion.span>
            <motion.h1 variants={fadeInUp} className="text-primary-foreground mb-6">
              Contact Us
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl text-primary-foreground/80">
              Get in touch with our team. We're here to help with all your freight needs.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards Section */}
      <section className="relative -mt-16 z-20 pb-20">
        <div className="container">
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {/* Phone */}
            <motion.div 
              variants={fadeInUp}
              className="bg-card rounded-2xl p-6 shadow-card-lg border border-border/50 text-center hover:shadow-card-hover transition-shadow"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg mb-2">Phone</h3>
              <a 
                href={`tel:${contact.phoneRaw}`}
                className="text-accent hover:underline font-semibold text-lg"
              >
                {contact.phone}
              </a>
              <p className="text-sm text-muted-foreground mt-2">
                {workingHours.dispatch}
              </p>
            </motion.div>

            {/* Email */}
            <motion.div 
              variants={fadeInUp}
              className="bg-card rounded-2xl p-6 shadow-card-lg border border-border/50 text-center hover:shadow-card-hover transition-shadow"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg mb-2">Email</h3>
              <a 
                href={`mailto:${contact.email}`}
                className="text-accent hover:underline font-semibold break-all"
              >
                {contact.email}
              </a>
              <p className="text-sm text-muted-foreground mt-2">
                Dispatch: {contact.dispatchEmail}
              </p>
            </motion.div>

            {/* Address */}
            <motion.div 
              variants={fadeInUp}
              className="bg-card rounded-2xl p-6 shadow-card-lg border border-border/50 text-center hover:shadow-card-hover transition-shadow"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg mb-2">Address</h3>
              <p className="text-muted-foreground">
                {contact.address.street}<br />
                {contact.address.city}, {contact.address.state} {contact.address.zip}
              </p>
            </motion.div>

            {/* Hours */}
            <motion.div 
              variants={fadeInUp}
              className="bg-card rounded-2xl p-6 shadow-card-lg border border-border/50 text-center hover:shadow-card-hover transition-shadow"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg mb-2">Hours</h3>
              <p className="text-muted-foreground">
                {workingHours.weekdays}<br />
                {workingHours.weekend}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* License & Map Section */}
      <section className="section-padding bg-secondary">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* License Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span variants={fadeInUp} className="badge-accent mb-4 inline-block">
                Licensed & Insured
              </motion.span>
              <motion.h2 variants={fadeInUp} className="text-foreground mb-6">
                Trusted Carrier
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-muted-foreground text-lg mb-8">
                {siteConfig.company.name} is a fully licensed and insured motor carrier, registered with the Federal Motor Carrier Safety Administration (FMCSA).
              </motion.p>
              
              <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-6 rounded-2xl bg-card border border-border/50">
                  <p className="text-sm text-muted-foreground mb-1">USDOT Number</p>
                  <p className="text-2xl font-display font-bold text-foreground">{licenses.usdot}</p>
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border/50">
                  <p className="text-sm text-muted-foreground mb-1">MC Number</p>
                  <p className="text-2xl font-display font-bold text-foreground">{licenses.mc}</p>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Button 
                  asChild 
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                >
                  <Link to="/get-a-quote" className="flex items-center gap-2">
                    Get a Free Quote
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-muted rounded-3xl h-full min-h-[400px] flex items-center justify-center border border-border/50 overflow-hidden">
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <MapPin className="h-8 w-8 text-accent" />
                  </div>
                  <p className="text-foreground font-semibold text-lg mb-2">
                    {contact.address.city}, {contact.address.state}
                  </p>
                  <p className="text-muted-foreground mb-4">
                    {contact.address.street}, {contact.address.zip}
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-xl"
                  >
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${contact.address.street}, ${contact.address.city}, ${contact.address.state} ${contact.address.zip}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Google Maps
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
                Ready to Ship?
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
                Get started with your freight shipment today. Our team is standing by to help you get a competitive quote.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  asChild 
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 h-14 font-semibold"
                >
                  <Link to="/get-a-quote" className="flex items-center gap-2">
                    Get Free Quote
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button 
                  asChild 
                  size="lg"
                  className="bg-primary-foreground/10 backdrop-blur border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 h-14 font-semibold"
                >
                  <a href={`tel:${contact.phoneRaw}`}>
                    <Phone className="h-5 w-5 mr-2" />
                    Call Now
                  </a>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contacts;
