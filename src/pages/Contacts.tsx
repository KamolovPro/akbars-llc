import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { siteConfig } from "@/config/siteConfig";

const Contacts = () => {
  const { contact, workingHours, licenses } = siteConfig;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient py-16 md:py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Contact Us
            </h1>
            <p className="text-lg text-white/90">
              Get in touch with our team. We're here to help with all your freight needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Phone */}
            <div className="bg-card rounded-lg p-6 border border-border shadow-card text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">Phone</h3>
              <a 
                href={`tel:${contact.phoneRaw}`}
                className="text-accent hover:underline font-medium"
              >
                {contact.phone}
              </a>
              <p className="text-sm text-muted-foreground mt-1">
                {workingHours.dispatch}
              </p>
            </div>

            {/* Email */}
            <div className="bg-card rounded-lg p-6 border border-border shadow-card text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">Email</h3>
              <a 
                href={`mailto:${contact.email}`}
                className="text-accent hover:underline font-medium break-all"
              >
                {contact.email}
              </a>
              <p className="text-sm text-muted-foreground mt-2">
                Dispatch: {contact.dispatchEmail}
              </p>
            </div>

            {/* Address */}
            <div className="bg-card rounded-lg p-6 border border-border shadow-card text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">Address</h3>
              <p className="text-muted-foreground">
                {contact.address.street}<br />
                {contact.address.city}, {contact.address.state} {contact.address.zip}
              </p>
            </div>

            {/* Hours */}
            <div className="bg-card rounded-lg p-6 border border-border shadow-card text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">Hours</h3>
              <p className="text-muted-foreground">
                {workingHours.weekdays}<br />
                {workingHours.weekend}
              </p>
            </div>
          </div>

          {/* License Info */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-8 bg-secondary rounded-lg px-8 py-4">
              <div>
                <span className="text-sm text-muted-foreground">USDOT Number:</span>
                <p className="font-semibold text-foreground">{licenses.usdot}</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <span className="text-sm text-muted-foreground">MC Number:</span>
                <p className="font-semibold text-foreground">{licenses.mc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-16 bg-secondary">
        <div className="container">
          <div className="bg-muted rounded-lg h-[400px] flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {contact.address.street}, {contact.address.city}, {contact.address.state} {contact.address.zip}
              </p>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${contact.address.street}, ${contact.address.city}, ${contact.address.state} ${contact.address.zip}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline mt-2 inline-block"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contacts;
