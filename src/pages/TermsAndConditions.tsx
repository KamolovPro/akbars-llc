import { Layout } from "@/components/layout/Layout";
import { siteConfig } from "@/config/siteConfig";

const TermsAndConditions = () => {
  const { company, contact } = siteConfig;

  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8">
              Terms and Conditions
            </h1>

            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-sm text-muted-foreground mb-8">
                Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                1. Agreement to Terms
              </h2>
              <p>
                By accessing and using the services provided by {company.name}, you agree to be bound 
                by these Terms and Conditions. If you do not agree with any part of these terms, 
                you may not use our services.
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                2. Services
              </h2>
              <p>
                {company.name} provides freight transportation and logistics services. All services 
                are subject to availability and the terms outlined in individual service agreements 
                and quotes provided to customers.
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                3. Rates and Payment
              </h2>
              <p>
                All rates are quoted based on information provided by the customer. Final rates may 
                vary based on actual shipment characteristics. Payment terms are net 30 days unless 
                otherwise agreed upon in writing.
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                4. Liability
              </h2>
              <p>
                {company.name} maintains cargo insurance as required by federal regulations. 
                Our liability for lost or damaged goods is limited to the terms of our insurance 
                policy and applicable federal regulations.
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                5. Prohibited Items
              </h2>
              <p>
                We reserve the right to refuse transportation of hazardous materials, illegal 
                substances, or any items prohibited by federal or state law. Customers are 
                responsible for accurate declaration of shipment contents.
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                6. Claims
              </h2>
              <p>
                Claims for lost or damaged freight must be submitted in writing within 9 months 
                of the delivery date. All claims will be processed in accordance with federal 
                regulations and our insurance policy terms.
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                7. Modifications
              </h2>
              <p>
                {company.name} reserves the right to modify these terms at any time. Continued 
                use of our services after any modifications constitutes acceptance of the updated terms.
              </p>

              <h2 className="text-xl font-display font-semibold text-foreground mt-8 mb-4">
                8. Contact Information
              </h2>
              <p>
                For questions regarding these Terms and Conditions, please contact us at:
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

export default TermsAndConditions;
