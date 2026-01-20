import { Link } from "react-router-dom";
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
            <p className="mb-4">
              A cookie is a small file that asks permission to be placed on your computer's hard drive. 
              Once you agree, the file is added and the cookie helps analyze web traffic or lets you know 
              when you visit a particular site.
            </p>
            <p className="mb-4">
              We use cookies to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Analyze website traffic and user behavior</li>
              <li>Improve user experience and personalize content</li>
              <li>Remember your preferences and settings</li>
              <li>Track your consent preferences</li>
            </ul>
            <p className="mb-4">
              Cookies do not give us access to your computer or any personal data beyond what you choose 
              to share with us. You can choose to accept or decline cookies. Most web browsers automatically 
              accept cookies, but you can usually modify your browser settings to decline cookies if you prefer.
            </p>
            <p>
              When you first visit our website, you will be shown a cookie consent banner. By clicking 
              "Accept All", you consent to our use of cookies. You can change your preferences at any 
              time by clearing your browser cookies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Third-Party Services</h2>
            <p className="mb-4">
              We may use third-party services that collect, monitor, and analyze user data to improve our 
              service. These include:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Google Analytics:</strong> For tracking website usage and performance</li>
              <li><strong>Razorpay:</strong> For processing payments securely</li>
              <li><strong>Firebase:</strong> For authentication and data storage</li>
            </ul>
            <p className="mt-4">
              These third-party service providers have their own privacy policies addressing how they use 
              such information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Controlling Your Personal Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>You may restrict marketing communications anytime by contacting us or using the unsubscribe link in our emails.</li>
              <li>You can request access to the personal data we hold about you.</li>
              <li>You can request data correction or removal by emailing us.</li>
              <li>We will not sell, distribute, or lease your personal information to third parties unless required by law.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Data Retention</h2>
            <p>
              We retain your personal data only for as long as necessary to fulfill the purposes for which 
              it was collected, including to satisfy any legal, accounting, or reporting requirements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Your Rights</h2>
            <p className="mb-3">Under applicable data protection laws, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Request access to your personal data</li>
              <li>Request correction of your personal data</li>
              <li>Request erasure of your personal data</li>
              <li>Object to processing of your personal data</li>
              <li>Request restriction of processing your personal data</li>
              <li>Request transfer of your personal data</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. We will notify you of any changes by 
              posting the new privacy policy on this page and updating the "Last updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Contact Details</h2>
            <p>
              <strong>Address:</strong> Kharak Pandwa, Kalayat, Kaithal, Haryana – 136117, India<br />
              <strong>Phone:</strong> +91 9991359703<br />
              <strong>Email:</strong> codestudio124@gmail.com
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Related Policies</h2>
            <p>Please also review our:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li><Link to="/terms-and-conditions" className="text-primary hover:underline">Terms and Conditions</Link></li>
              <li><Link to="/refund-policy" className="text-primary hover:underline">Refund Policy</Link></li>
              <li><Link to="/disclaimer" className="text-primary hover:underline">Disclaimer</Link></li>
            </ul>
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
