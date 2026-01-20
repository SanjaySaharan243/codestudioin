import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AlertCircle, CheckCircle, Mail, Clock } from "lucide-react";

const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-display text-4xl font-bold text-foreground mb-8">
          Refund Policy
        </h1>
        
        <div className="prose prose-invert max-w-none space-y-8 text-muted-foreground">
          <section className="p-6 rounded-2xl bg-card border border-border">
            <p className="text-lg">
              At CodeStudio, we strive to provide high-quality digital content and services. 
              Please read our refund policy carefully before making a purchase.
            </p>
          </section>

          {/* Digital Products */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3">Digital Content Policy</h2>
                <p className="mb-4">
                  Due to the nature of digital products, <strong>all sales are final once you have 
                  accessed the digital content</strong>. This includes but is not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Premium DSA sheets and problem sets</li>
                  <li>Downloadable PDF resources and notes</li>
                  <li>Access to premium courses and videos</li>
                  <li>Interview preparation kits</li>
                  <li>Project source codes and repositories</li>
                  <li>Telegram group access</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Refund Eligibility */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3">Refund Eligibility</h2>
                <p className="mb-4">You may be eligible for a refund in the following cases:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Payment Error:</strong> If you were charged multiple times for the same purchase 
                    due to a technical error.
                  </li>
                  <li>
                    <strong>No Access Received:</strong> If you did not receive access to the purchased content 
                    within 24 hours of payment and the issue cannot be resolved.
                  </li>
                  <li>
                    <strong>Wrong Product:</strong> If you received access to a different product than what 
                    you purchased.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Non-Refundable */}
          <section className="p-6 rounded-2xl bg-destructive/10 border border-destructive/30">
            <h2 className="text-xl font-semibold text-foreground mb-3">Non-Refundable Conditions</h2>
            <p className="mb-4">Refunds will NOT be provided in the following cases:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>After accessing, downloading, or viewing any part of the digital content</li>
              <li>Change of mind after purchase</li>
              <li>Claim that the content was not useful or did not meet expectations</li>
              <li>Failure to use the content within the subscription period</li>
              <li>If the content was shared or transferred to others</li>
              <li>Technical issues on the user's end (internet, device compatibility, etc.)</li>
            </ul>
          </section>

          {/* Refund Timeline */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3">Refund Timeline</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Refund requests must be submitted within 7 days of purchase</li>
                  <li>All refund requests are reviewed within 3-5 business days</li>
                  <li>Approved refunds will be processed within 7-10 business days</li>
                  <li>Refunds will be credited to the original payment method</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How to Request */}
          <section className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-3">How to Request a Refund</h2>
                <p className="mb-4">To request a refund, please email us with the following details:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Your full name and registered email address</li>
                  <li>Transaction ID or payment receipt</li>
                  <li>Date of purchase</li>
                  <li>Product name</li>
                  <li>Detailed reason for the refund request</li>
                </ul>
                <p>
                  <strong>Contact Email:</strong>{" "}
                  <a href="mailto:sanjaysaharan243@gmail.com" className="text-primary hover:underline">
                    sanjaysaharan243@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* Disputes */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-3">Dispute Resolution</h2>
            <p>
              If you have any concerns about a purchase or believe you are entitled to a refund 
              that was denied, please contact us at{" "}
              <a href="mailto:sanjaysaharan243@gmail.com" className="text-primary hover:underline">
                sanjaysaharan243@gmail.com
              </a>. 
              We will work with you to resolve the issue fairly and promptly. All disputes shall 
              be governed by the laws of India.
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

export default RefundPolicy;
