import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { CheckCircle, Sparkles, ArrowRight, Loader2 } from "lucide-react";

const PaymentSuccess = () => {
  const { user, loading, refreshUserProfile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Refresh user profile to get updated plan
    if (user) {
      refreshUserProfile();
    }
  }, [user]);

  useEffect(() => {
    // If not logged in, redirect to auth with payment success flag
    if (!loading && !user) {
      navigate("/auth?payment=success");
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Processing your payment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/20 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/20 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: "1s" }}></div>

      <div className="max-w-lg mx-auto px-4 text-center relative z-10">
        {/* Success Icon */}
        <div className="mb-8 relative">
          <div className="w-24 h-24 mx-auto bg-green-500/20 rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle className="w-12 h-12 text-green-400" />
          </div>
          <div className="absolute inset-0 w-24 h-24 mx-auto rounded-full border-4 border-green-400/30 animate-ping" />
        </div>

        {/* Content */}
        <div className="glass-panel rounded-2xl p-8 border border-border/50">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Payment Successful
          </div>

          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Welcome to Premium! 🎉
          </h1>

          <p className="text-muted-foreground mb-8">
            Your payment has been processed successfully. You now have full access to all premium resources, courses, and exclusive content.
          </p>

          <div className="space-y-4">
            <Link
              to="/dashboard"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
            >
              Go to Dashboard
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/resources"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-full border border-border text-foreground font-medium hover:border-primary hover:text-primary transition-all"
            >
              Browse Resources
            </Link>
          </div>
        </div>

        {/* Support Note */}
        <p className="mt-8 text-sm text-muted-foreground">
          Need help? Contact us on{" "}
          <a href="https://t.me/your_telegram" className="text-primary hover:underline">
            Telegram
          </a>
        </p>
      </div>
    </div>
  );
};

export default PaymentSuccess;
