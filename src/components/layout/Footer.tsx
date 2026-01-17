import { Link } from "react-router-dom";
import { Truck, Phone, Mail, MapPin, Facebook, Linkedin, Twitter, Instagram } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

const socialIcons = {
  facebook: Facebook,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
};

export function Footer() {
  const { contact, licenses, social, company, workingHours } = siteConfig;

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Truck className="h-8 w-8 text-accent" />
              <span className="font-display text-xl font-bold">{company.name}</span>
            </div>
            <p className="text-primary-foreground/80 mb-4">
              {company.description}
            </p>
            <div className="flex gap-4">
              {Object.entries(social).map(([key, url]) => {
                const Icon = socialIcons[key as keyof typeof socialIcons];
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/drive-with-us" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Drive With Us
                </Link>
              </li>
              <li>
                <Link to="/get-a-quote" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Get A Quote
                </Link>
              </li>
              <li>
                <Link to="/contacts" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Contacts
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${contact.phoneRaw}`}
                  className="flex items-center gap-2 text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2 text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-primary-foreground/80">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-1" />
                <span>
                  {contact.address.street}<br />
                  {contact.address.city}, {contact.address.state} {contact.address.zip}
                </span>
              </li>
            </ul>
          </div>

          {/* Hours & Licenses */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Business Hours</h3>
            <ul className="space-y-2 text-primary-foreground/80 mb-4">
              <li>{workingHours.weekdays}</li>
              <li>{workingHours.weekend}</li>
              <li className="text-accent font-medium">{workingHours.dispatch}</li>
            </ul>
            <div className="pt-4 border-t border-primary-foreground/20">
              <p className="text-sm text-primary-foreground/70">
                USDOT: {licenses.usdot} | MC: {licenses.mc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/20">
        <div className="container py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/terms-and-conditions" className="hover:text-accent transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/privacy-policy" className="hover:text-accent transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
