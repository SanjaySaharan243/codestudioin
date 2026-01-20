import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-display text-4xl font-bold text-foreground mb-8">
          Terms and Conditions
        </h1>
        
        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Company Information</h2>
            <p>
              <strong>Company Name:</strong> SANJAY<br />
              <strong>Registered / Operational Address:</strong> Kharak Pandwa, Kalayat, Kaithal, Haryana – 136117, India
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Definitions</h2>
            <p>
              For the purpose of these Terms and Conditions, the term "we", "us", "our" shall mean SANJAY, 
              whose registered/operational office is Kharak Pandwa, Kalayat, Kaithal, Haryana – 136117.
            </p>
            <p>
              "You", "your", "user", "visitor" shall mean any natural or legal person who is visiting our 
              website and/or agreed to purchase from us.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Terms of Use</h2>
            <p className="mb-4">
              Your use of this website and/or purchase from us is governed by the following Terms and Conditions:
            </p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                The content of the pages of this website is subject to change without notice.
              </li>
              <li>
                We do not provide any warranty or guarantee regarding accuracy, performance, completeness, 
                or suitability of the information.
              </li>
              <li>
                Any use of information or materials is entirely at your own risk.
              </li>
              <li>
                Our website contains material owned or licensed by us including design, layout, graphics, 
                and appearance.
              </li>
              <li>
                Unauthorized reproduction or use may result in legal action.
              </li>
              <li>
                Unauthorized use of the website may give rise to a claim for damages and/or be a criminal offense.
              </li>
              <li>
                External website links are provided for convenience only.
              </li>
              <li>
                You may not create a link to this website without prior written consent from SANJAY.
              </li>
              <li>
                Any disputes shall be governed by the laws of India.
              </li>
              <li>
                We are not liable for any loss or damage arising from declined payment authorization due to 
                card limits or banking restrictions.
              </li>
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

export default TermsAndConditions;
