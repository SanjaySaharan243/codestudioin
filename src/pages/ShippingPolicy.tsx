import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Package, Mail, MapPin } from "lucide-react";

export default function ShippingPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <Package className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-display font-bold text-foreground mb-4">
            Shipping Policy
          </h1>
          <p className="text-muted-foreground">
            Last updated: {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <div className="bg-card border border-border rounded-xl p-8 mb-8">
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">
              Digital Product Platform
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              This is a <strong>digital product–based platform</strong>.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              All products and services offered on CodeStudio are delivered digitally.
              There is <strong>no physical shipping involved</strong>.
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-8 mb-8">
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">
              Instant Digital Access
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Upon successful payment, users get <strong>instant access</strong> to the purchased digital resources, 
              premium content, or services through their account dashboard.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              No physical goods are shipped to any address.
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-8">
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">
              Need Help?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              If you face any issues accessing purchased content, please contact us:
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <a 
                  href="mailto:codestudio124@gmail.com" 
                  className="text-primary hover:underline"
                >
                  codestudio124@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-muted-foreground">Haryana, India</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
