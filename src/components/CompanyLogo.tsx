import { useState } from "react";

const LOGO_TOKEN = import.meta.env.VITE_LOVABLE_CONNECTOR_LOGO_DEV_API_KEY as string | undefined;

/**
 * Known slug → domain overrides where the slug does not map cleanly to
 * "<slug>.com". Everything else falls back to the heuristic below.
 */
const DOMAIN_OVERRIDES: Record<string, string> = {
  meta: "meta.com",
  facebook: "meta.com",
  "meta-facebook": "meta.com",
  google: "google.com",
  alphabet: "google.com",
  amazon: "amazon.com",
  "amazon-web-services": "aws.amazon.com",
  aws: "aws.amazon.com",
  microsoft: "microsoft.com",
  apple: "apple.com",
  netflix: "netflix.com",
  uber: "uber.com",
  adobe: "adobe.com",
  linkedin: "linkedin.com",
  walmart: "walmart.com",
  "walmart-labs": "walmart.com",
  "walmart-global-tech": "walmart.com",
  salesforce: "salesforce.com",
  flipkart: "flipkart.com",
  paytm: "paytm.com",
  zoho: "zoho.com",
  tcs: "tcs.com",
  "tata-consultancy-services": "tcs.com",
  infosys: "infosys.com",
  wipro: "wipro.com",
  accenture: "accenture.com",
  capgemini: "capgemini.com",
  cognizant: "cognizant.com",
  virtusa: "virtusa.com",
  "goldman-sachs": "goldmansachs.com",
  goldmansachs: "goldmansachs.com",
  "de-shaw": "deshaw.com",
  deshaw: "deshaw.com",
  oracle: "oracle.com",
  samsung: "samsung.com",
  swiggy: "swiggy.com",
  zomato: "zomato.com",
  cred: "cred.club",
  meesho: "meesho.com",
  phonepe: "phonepe.com",
  razorpay: "razorpay.com",
  freshworks: "freshworks.com",
  thoughtworks: "thoughtworks.com",
  atlassian: "atlassian.com",
  nvidia: "nvidia.com",
  intel: "intel.com",
  qualcomm: "qualcomm.com",
  ibm: "ibm.com",
  sap: "sap.com",
  vmware: "vmware.com",
  cisco: "cisco.com",
  dell: "dell.com",
  hp: "hp.com",
  "hpe": "hpe.com",
  paypal: "paypal.com",
  stripe: "stripe.com",
  visa: "visa.com",
  mastercard: "mastercard.com",
  twitter: "x.com",
  x: "x.com",
  snapchat: "snap.com",
  snap: "snap.com",
  airbnb: "airbnb.com",
  doordash: "doordash.com",
  lyft: "lyft.com",
  dropbox: "dropbox.com",
  spotify: "spotify.com",
  twilio: "twilio.com",
  databricks: "databricks.com",
  snowflake: "snowflake.com",
  palantir: "palantir.com",
  bloomberg: "bloomberg.com",
  "morgan-stanley": "morganstanley.com",
  jpmorgan: "jpmorgan.com",
  "jp-morgan": "jpmorgan.com",
  "american-express": "americanexpress.com",
  ola: "olacabs.com",
  olacabs: "olacabs.com",
  oyo: "oyorooms.com",
  myntra: "myntra.com",
  nykaa: "nykaa.com",
  sharechat: "sharechat.com",
  unacademy: "unacademy.com",
  byjus: "byjus.com",
  "browserstack": "browserstack.com",
  postman: "postman.com",
  zeta: "zeta.tech",
  groww: "groww.in",
  zerodha: "zerodha.com",
  urbancompany: "urbancompany.com",
  "urban-company": "urbancompany.com",
  dunzo: "dunzo.com",
  hike: "hike.in",
  "juspay": "juspay.in",
  "gojek": "gojek.io",
};

/** Best-effort domain for a company slug (e.g. "goldman-sachs" → "goldmansachs.com"). */
export function companyDomain(slug: string): string {
  const key = slug.toLowerCase();
  if (DOMAIN_OVERRIDES[key]) return DOMAIN_OVERRIDES[key];
  return `${key.replace(/[^a-z0-9]/g, "")}.com`;
}

interface CompanyLogoProps {
  /** Company slug, used to derive the logo domain. */
  slug: string;
  /** Display name — used for alt text and the initial fallback. */
  name: string;
  size?: number;
  className?: string;
}

/**
 * Company logo via Logo.dev, with a graceful initial-letter fallback when the
 * domain has no logo or the key is missing.
 */
export function CompanyLogo({ slug, name, size = 40, className = "" }: CompanyLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !LOGO_TOKEN) {
    return (
      <div
        style={{ width: size, height: size, fontSize: size * 0.42 }}
        className={`shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold ${className}`}
        aria-hidden="true"
      >
        {name.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={`https://img.logo.dev/${companyDomain(slug)}?token=${LOGO_TOKEN}&size=${size * 2}&format=png&retina=true`}
      alt={`${name} logo`}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-lg object-contain bg-white p-1 border border-border ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

export default CompanyLogo;
