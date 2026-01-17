// Site Configuration File
// Edit this file to update company information across the entire website

export const siteConfig = {
  // Company Information
  company: {
    name: "TransLogix",
    tagline: "Reliable Freight Solutions",
    description: "Professional trucking and logistics services across the United States. Safe, reliable, and on-time delivery.",
  },

  // Contact Information
  contact: {
    phone: "+1 (800) 555-0199",
    phoneRaw: "+18005550199",
    email: "info@translogix.com",
    dispatchEmail: "dispatch@translogix.com",
    address: {
      street: "1234 Industrial Blvd",
      city: "Chicago",
      state: "IL",
      zip: "60601",
      country: "USA",
    },
  },

  // License Numbers
  licenses: {
    usdot: "1234567",
    mc: "987654",
  },

  // Social Media Links
  social: {
    facebook: "https://facebook.com/translogix",
    linkedin: "https://linkedin.com/company/translogix",
    twitter: "https://twitter.com/translogix",
    instagram: "https://instagram.com/translogix",
  },

  // Working Hours
  workingHours: {
    weekdays: "Mon - Fri: 6:00 AM - 10:00 PM",
    weekend: "Sat - Sun: 8:00 AM - 6:00 PM",
    dispatch: "24/7 Dispatch Available",
  },

  // Driver Benefits (for Drive With Us page)
  driverBenefits: [
    "Competitive pay per mile",
    "Weekly home time",
    "Health, dental & vision insurance",
    "401(k) retirement plan",
    "Paid vacation & holidays",
    "Modern equipment (2022+ trucks)",
    "Fuel card & EZ-Pass provided",
    "Direct deposit every Friday",
  ],

  // Services offered
  services: [
    {
      title: "Full Truckload (FTL)",
      description: "Dedicated truck for your shipment with direct delivery.",
    },
    {
      title: "Less Than Truckload (LTL)",
      description: "Cost-effective shipping for smaller loads.",
    },
    {
      title: "Expedited Freight",
      description: "Time-critical deliveries with guaranteed transit times.",
    },
    {
      title: "Dedicated Trucking",
      description: "Consistent capacity with dedicated drivers and equipment.",
    },
  ],

  // Stats for homepage
  stats: [
    { value: "15+", label: "Years Experience" },
    { value: "500+", label: "Trucks in Fleet" },
    { value: "48", label: "States Covered" },
    { value: "99.2%", label: "On-Time Delivery" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
