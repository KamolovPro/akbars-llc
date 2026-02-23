// Site Configuration File
// Edit this file to update company information across the entire website

export const siteConfig = {
  // Company Information
  company: {
    name: "Fair and Fast Logistics",
    tagline: "Cost-effective logistics solutions",
    description: "We've built a reputation for providing reliable, efficient, and cost-effective logistics solutions to businesses of all sizes.",
  },

  // Contact Information
  contact: {
    phone: "331-258-8880",
    phoneRaw: "+13312588880",
    email: "mail@fairandfastlogistics.com",
    dispatchEmail: "email@fairandfastlogistics.com",
    address: {
      street: "123 W Washington St, Ste 323",
      city: "Oswego",
      state: "IL",
      zip: "60543",
      country: "USA",
    },
  },

  // License Numbers
  licenses: {
    usdot: "4152133",
    mc: "1604573",
  },

  // Social Media Links
  social: {
    facebook: "https://facebook.com/fairandfastlogistics",
    linkedin: "https://linkedin.com/company/fairandfastlogistics",
    twitter: "https://twitter.com/fairfastlogis",
    instagram: "https://instagram.com/fairandfastlogistics",
  },

  // Working Hours
  workingHours: {
    weekdays: "Mon - Fri: 6:00 AM - 10:00 PM",
    weekend: "Sat - Sun: 8:00 AM - 6:00 PM",
    dispatch: "24/7 Dispatch Available",
  },

  // ===========================================
  // COLOR SCHEME CONFIGURATION
  // All values in HSL format: "hue saturation% lightness%"
  // Example: "215 55% 18%" = Deep Navy Blue
  // ===========================================
colors: {
    // Light Mode
    light: {
      // Основной цвет бренда - Глубокий темно-синий из логотипа
      primary: "220 45% 15%", 
      primaryForeground: "0 0% 100%",

      // Акцентный цвет - Насыщенный красный из кабины грузовика
      accent: "0 100% 45%",
      accentForeground: "0 0% 100%",

      // Фон - Чистый белый или очень светло-серый
      background: "0 0% 98%",
      foreground: "220 45% 10%",

      // Карточки
      card: "0 0% 100%",
      cardForeground: "220 45% 15%",

      // Вторичные/Приглушенные тона (на базе синего)
      secondary: "220 15% 94%",
      secondaryForeground: "220 45% 20%",
      muted: "220 10% 90%",
      mutedForeground: "220 20% 45%",

      // Границы
      border: "220 20% 88%",
    },

    // Dark Mode
    dark: {
      // В темной теме основной акцент можно сделать на красный
      primary: "0 100% 45%",
      primaryForeground: "0 0% 100%",

      // Акцент (кнопки, выделение)
      accent: "0 100% 45%",
      accentForeground: "0 0% 100%",

      // Фон - Очень темный синий (почти черный)
      background: "220 45% 6%",
      foreground: "0 0% 95%",

      // Карточки
      card: "220 40% 10%",
      cardForeground: "0 0% 95%",

      // Вторичные тона для темной темы
      secondary: "220 30% 15%",
      secondaryForeground: "0 0% 90%",
      muted: "220 25% 12%",
      mutedForeground: "220 10% 60%",

      // Границы
      border: "220 30% 18%",
    },
  },

  // Driver Benefits (for Drive With Us page)
  driverBenefits: [
    "Competitive pay per mile",
    "Clean inspection bonuses",
    "Health, dental & vision insurance",
    "401(k) retirement plan",
    "Paid vacation & holidays",
    "Modern equipment (newest trucks)",
    "Fuel card provided",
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
    { value: "6+", label: "Years of Experience" },
    { value: "10000+", label: "Cargos Delivered" },
    { value: "99%", label: "US ZIP Codes Covered" },
    { value: "100+", label: "Newest Trucks in Fleet" },
  ],

  // FAQ items
  faq: [
    {
      question: "What incentives do you offer for drivers?",
      answer: "We provide bonuses to each driver for maintaining a clean inspection record, on-time delivery performance, and safe driving habits."
    },
    {
      question: "What kind of support do drivers receive?",
      answer: "Our dedicated dispatch team is available 24/7 to assist with any inquiries or issues. We provide real-time support to ensure your operations run smoothly."
    },
    {
      question: "What types of trucks are in the Fair and Fast Logistics fleet?",
      answer: "Our fleet consists of modern, well-maintained trucks including dry vans, refrigerated trailers, and flatbeds. All trucks are equipped with the latest safety and tracking technology."
    },
    {
      question: "What discounts are available for owner-operators?",
      answer: "We offer competitive fuel discounts, maintenance program discounts, and insurance rate benefits for our owner-operators."
    },
    {
      question: "What are the qualifications required for hiring drivers?",
      answer: "We require a valid Class A CDL, clean driving record, ability to pass DOT physical and drug screen, and must be at least 23 years old."
    },
    {
      question: "What if a driver lacks experience?",
      answer: "We welcome new drivers! While experience is preferred, we offer training programs for drivers with valid CDL who are eager to learn and grow with our company."
    },
    {
      question: "What types of loads do you handle?",
      answer: "We handle a wide variety of freight including dry goods, refrigerated cargo, oversized loads, and specialized shipments across all 48 continental states."
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
