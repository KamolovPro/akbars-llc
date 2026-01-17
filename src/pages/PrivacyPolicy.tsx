import { Layout } from "@/components/layout/Layout";
import { siteConfig } from "@/config/siteConfig";

const PrivacyPolicy = () => {
  const { company, contact } = siteConfig;

  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8">
              Privacy Policy
            </h1>

            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-sm text-muted-foreground mb-8">
                Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                1. Information We Collect
              </h2>
              <p>
                {company.name} collects information you provide directly to us, including:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Contact information (name, email, phone number, address)</li>
                <li>Business information (company name, shipping details)</li>
                <li>Employment application information (for driver applicants)</li>
                <li>Communication preferences</li>
              </ul>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                2. How We Use Your Information
              </h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide and improve our transportation services</li>
                <li>Process quotes and service requests</li>
                <li>Communicate with you about shipments and services</li>
                <li>Process employment applications</li>
                <li>Comply with legal obligations</li>
              </ul>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                3. Information Sharing
              </h2>
              <p>
                We do not sell your personal information. We may share your information with:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Service providers who assist in our operations</li>
                <li>Business partners involved in your shipment</li>
                <li>Legal authorities when required by law</li>
              </ul>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                4. Data Security
              </h2>
              <p>
                We implement appropriate security measures to protect your personal information 
                from unauthorized access, alteration, disclosure, or destruction.
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                5. Your Rights
              </h2>
              <p>
                You have the right to access, correct, or delete your personal information. 
                To exercise these rights, please contact us using the information below.
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                6. Cookies
              </h2>
              <p>
                Our website may use cookies to enhance your browsing experience. You can 
                control cookie settings through your browser preferences.
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                7. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of 
                any material changes by posting the new policy on this page.
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                8. Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy, please contact us at:
              </p>
              <p>
                <strong>Email:</strong> {contact.email}<br />
                <strong>Phone:</strong> {contact.phone}<br />
                <strong>Address:</strong> {contact.address.street}, {contact.address.city}, {contact.address.state} {contact.address.zip}
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;
