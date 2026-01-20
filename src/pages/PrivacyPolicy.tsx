import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-display text-4xl font-bold text-foreground mb-8">
          Privacy Policy
        </h1>
        
        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <section>
            <p>
              This privacy policy explains how SANJAY uses and protects any information you provide 
              while using this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Information We Collect</h2>
            <p className="mb-3">We may collect the following information:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Name</li>
              <li>Contact information including email address</li>
              <li>Demographic information such as postcode, preferences, and interests</li>
              <li>Other information relevant to surveys or offers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">How We Use This Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Internal record keeping</li>
              <li>Improving products and services</li>
              <li>Sending promotional emails about new products or offers</li>
              <li>Market research and communication</li>
              <li>Customizing website experience</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Security</h2>
            <p>
              We are committed to ensuring your information is secure and have suitable safeguards in place.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Cookies</h2>
            <p>
              We use cookies to analyze website traffic and improve user experience. Cookies do not give 
              us access to your computer or personal data beyond what you choose to share.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Controlling Your Personal Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>You may restrict marketing communications anytime.</li>
              <li>You can request data correction or removal.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Contact Details</h2>
            <p>
              <strong>Address:</strong> Kharak Pandwa, Kalayat, Kaithal, Haryana – 136117, India<br />
              <strong>Phone:</strong> 9991359703<br />
              <strong>Email:</strong> codestudio124@gmail.com
            </p>
          </section>

          <section className="pt-8 border-t border-border">
            <p className="text-sm">
              Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
