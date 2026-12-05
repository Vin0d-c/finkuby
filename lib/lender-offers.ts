export type LenderOffer = {
  slug: string;
  name: string;
  logo?: string;
  mark?: string;
  markColor?: string;
  badge?: string;
  loanType: string;
  amount: string;
  roi: string;
  /** Short rate line for the offer details banner, e.g. "11.75% p.a." */
  rateLabel: string;
  /** Tenure line for the banner, e.g. "Up to 5 yrs" */
  tenureLabel: string;
  tenure: string;
};

export const lenderOffers: LenderOffer[] = [
  {
    slug: "hdfc-bank",
    name: "HDFC Bank",
    logo: "/banks/hdfc.svg",
    badge: "Best Rate",
    loanType: "Personal Loan",
    amount: "Up to ₹23,72,479",
    roi: "10.49% p.a.",
    rateLabel: "10.49% p.a.",
    tenureLabel: "Up to 7 yrs",
    tenure: "12 – 84 Months",
  },
  {
    slug: "state-bank-of-india",
    name: "State Bank of India",
    logo: "/banks/sbi.svg",
    badge: "High Eligibility",
    loanType: "Personal Loan",
    amount: "Up to ₹15,00,000",
    roi: "10.75% p.a.",
    rateLabel: "10.75% p.a.",
    tenureLabel: "Up to 5 yrs",
    tenure: "12 – 60 Months",
  },
  {
    slug: "icici-bank",
    name: "ICICI Bank",
    logo: "/banks/icici.svg",
    badge: "Popular",
    loanType: "Personal Loan",
    amount: "Up to ₹6,00,000",
    roi: "10.85% p.a.",
    rateLabel: "10.85% p.a.",
    tenureLabel: "Up to 6 yrs",
    tenure: "12 – 72 Months",
  },
  {
    slug: "bajaj-finserv",
    name: "Bajaj Finserv",
    mark: "B",
    markColor: "#0056a4",
    loanType: "Personal Loan",
    amount: "Up to ₹5,00,000",
    roi: "11.25% p.a.",
    rateLabel: "11.25% p.a.",
    tenureLabel: "Up to 5 yrs",
    tenure: "12 – 60 Months",
  },
  {
    slug: "kotak-mahindra-bank",
    name: "Kotak Mahindra Bank",
    logo: "/banks/kotak.svg",
    loanType: "Personal Loan",
    amount: "Up to ₹4,00,000",
    roi: "11.75% p.a.",
    rateLabel: "11.75% p.a.",
    tenureLabel: "Up to 5 yrs",
    tenure: "12 – 60 Months",
  },
  {
    slug: "axis-bank",
    name: "Axis Bank",
    logo: "/banks/axis.svg",
    loanType: "Personal Loan",
    amount: "Up to ₹3,50,000",
    roi: "12.25% p.a.",
    rateLabel: "12.25% p.a.",
    tenureLabel: "Up to 5 yrs",
    tenure: "12 – 60 Months",
  },
  {
    slug: "bank-of-baroda",
    name: "Bank of Baroda",
    mark: "B",
    markColor: "#f57c00",
    loanType: "Personal Loan",
    amount: "Up to ₹5,50,000",
    roi: "11.10% p.a.",
    rateLabel: "11.10% p.a.",
    tenureLabel: "Up to 5 yrs",
    tenure: "12 – 60 Months",
  },
];

export function getLenderOffer(slug: string) {
  return lenderOffers.find((offer) => offer.slug === slug) ?? null;
}

export function offerDetailsPath(slug: string) {
  return `/offers/${slug}/`;
}
