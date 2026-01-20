import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AlertTriangle, BookOpen, Shield, Scale } from "lucide-react";

const Disclaimer = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-display text-4xl font-bold text-foreground mb-8">
          Disclaimer
        </h1>
        
        <div className="prose prose-invert max-w-none space-y-8 text-muted-foreground">
          <section className="p-6 rounded-2xl bg-card border border-border">
            <p className="text-lg">
              Please read this disclaimer carefully before using the CodeStudio website and services.
            </p>
          </section>

          {/* Educational Purpose */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3">Educational Purpose Only</h2>
                <p className="mb-4">
                  All content provided on CodeStudio, including but not limited to articles, tutorials, 
                  DSA problem solutions, notes, interview preparation materials, and resources, is 
                  for <strong>educational and informational purposes only</strong>.
                </p>
                <p>
                  The information is provided to help students prepare for technical interviews and 
                  improve their programming skills. It should be used as a learning resource and not 
                  as a substitute for formal education or professional training.
                </p>
              </div>
            </div>
          </section>

          {/* No Guarantee */}
          <section className="p-6 rounded-2xl bg-destructive/10 border border-destructive/30">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-destructive/20 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3">No Placement or Job Guarantee</h2>
                <p className="mb-4">
                  <strong>CodeStudio does NOT guarantee any job placement, internship offer, or interview success.</strong>
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Success in interviews depends on multiple factors including individual preparation, 
                  skills, performance, and opportunities available.</li>
                  <li>Using our resources does not guarantee selection in any company or passing any interview.</li>
                  <li>We provide tools and resources to help you prepare; the outcome depends on your 
                  efforts and various external factors.</li>
                  <li>Any testimonials or success stories shared are individual experiences and do not 
                  guarantee similar results.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* User Responsibility */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3">User Responsibility</h2>
                <p className="mb-4">By using CodeStudio, you acknowledge and agree that:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>You are solely responsible for how you use the information and resources provided.</li>
                  <li>You should verify any information before relying on it for important decisions.</li>
                  <li>You will not hold CodeStudio or its team liable for any outcomes resulting from 
                  the use of our resources.</li>
                  <li>You understand that technology and interview patterns change, and some content 
                  may become outdated.</li>
                  <li>You will use the platform and its resources ethically and not for any unlawful purposes.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* External Links */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-3">External Links</h2>
            <p className="mb-4">
              Our website may contain links to external websites and resources, including LeetCode, 
              GitHub, and other third-party platforms. Please note:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>We have no control over the content, availability, or practices of external websites.</li>
              <li>Inclusion of a link does not imply endorsement or recommendation.</li>
              <li>We are not responsible for any content, products, or services on linked websites.</li>
              <li>Users should review the terms and privacy policies of external sites before using them.</li>
            </ul>
          </section>

          {/* Accuracy */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-3">Accuracy of Information</h2>
            <p>
              While we strive to provide accurate and up-to-date information, we make no warranties 
              or representations about the completeness, accuracy, reliability, or suitability of 
              the content. Any reliance you place on the information is strictly at your own risk. 
              We reserve the right to modify, update, or remove content at any time without notice.
            </p>
          </section>

          {/* Legal */}
          <section className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Scale className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3">Limitation of Liability</h2>
                <p className="mb-4">
                  To the maximum extent permitted by applicable law, CodeStudio and its owner, SANJAY, 
                  shall not be liable for:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Any direct, indirect, incidental, or consequential damages</li>
                  <li>Loss of profits, data, or business opportunities</li>
                  <li>Any damages arising from the use or inability to use our services</li>
                  <li>Any issues caused by third-party services or content</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Governing Law */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-3">Governing Law</h2>
            <p>
              This disclaimer and your use of CodeStudio are governed by the laws of India. 
              Any disputes shall be subject to the exclusive jurisdiction of the courts in 
              Kaithal, Haryana, India.
            </p>
          </section>

          {/* Contact */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-3">Contact</h2>
            <p>
              If you have any questions about this disclaimer, please contact us at{" "}
              <a href="mailto:sanjaysaharan243@gmail.com" className="text-primary hover:underline">
                sanjaysaharan243@gmail.com
              </a>.
            </p>
          </section>

          <section className="pt-4 border-t border-border">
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

export default Disclaimer;
