import { Link } from "wouter";
import {
  BookOpen,
  Building2,
  KeyRound,
  Landmark,
  Shield,
  UserRound,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { homePathForPersona } from "@/lib/session";

const ROUTES = [
  {
    href: "/getground/setup",
    kicker: "New account",
    title: "Set up with GetGround",
    detail:
      "You don’t have a GetGround company yet. Incorporate it on their site, agree what Mews One can see, then come back here.",
    action: "Set up with GetGround",
    tone: "primary" as const,
  },
  {
    href: "/getground/link",
    kicker: "Existing account",
    title: "I already use GetGround",
    detail:
      "You already run a company with them. Sign in, choose which companies to share, then come back here.",
    action: "Link your account",
    tone: "quiet" as const,
  },
];

const OFFER = [
  {
    title: "Limited company setup",
    detail:
      "A property company for long-term investing. Start fresh, or bring a company you already have.",
    points: [
      "A UK buy-to-let special purpose vehicle.",
      "Registered office, accounting, and company filings stay with it.",
      "Pay yourself a salary through the company.",
    ],
    icon: Building2,
  },
  {
    title: "Accounts",
    detail:
      "Property accounting, corporation tax, and company reporting in one place.",
    points: [
      "Rent, expenses, and company transactions, without spreadsheets.",
      "Self assessment, and HMRC-recognised Making Tax Digital.",
      "A business account for the limited company.",
      "Filing dates tracked, with a reminder before HMRC’s.",
    ],
    icon: BookOpen,
  },
  {
    title: "Lettings and management",
    detail:
      "Leaders Romans Group find the tenant. Branch managers local to the property look after it.",
    points: [
      "Photography, listings, viewings, and referencing.",
      "Contracts, deposit protection, and the first rent collection.",
      "Inspections and maintenance, coordinated with the accounts.",
    ],
    icon: KeyRound,
  },
  {
    title: "Landlord insurance",
    detail:
      "Protection for a rental property, the tenants, and operational risks.",
    points: [
      "Safeguards the investment from unprotected claims.",
      "Sits on Complete, with lettings and management.",
    ],
    icon: Shield,
  },
  {
    title: "Mortgage and refinancing",
    detail:
      "Specialist brokers for refinance and borrowing as the portfolio grows.",
    points: [
      "Free remortgage brokerage on Core.",
      "Help to refinance, restructure borrowing, and plan financing as the portfolio grows.",
    ],
    icon: Landmark,
  },
  {
    title: "Investment consultant",
    detail:
      "One named contact across accountants, brokers, lettings, and insurance.",
    points: [
      "They know the company structure, the portfolio, and the setup.",
      "Complete adds quarterly portfolio reviews.",
    ],
    icon: UserRound,
  },
];

const PLANS = [
  {
    name: "Free",
    price: "Free",
    per: "",
    badge: "",
    detail: "The platform, before a company plan.",
    points: [
      "Making Tax Digital software",
      "Portfolio analysis, including questions on deals, yields, and tax",
      "Personal financial account",
      "General Investment Account, accessing a BlackRock ICS Sterling Liquidity Fund. Capital at risk.",
    ],
  },
  {
    name: "Core",
    price: "£48",
    per: "/mo",
    badge: "Most popular",
    detail: "One property.",
    points: [
      "Ltd company incorporation",
      "Free remortgage brokerage",
      "Accounting and tax services",
      "Self assessments and Making Tax Digital filings",
      "Business account for the limited company",
    ],
  },
  {
    name: "Complete",
    price: "£198",
    per: "/mo",
    badge: "",
    detail: "Everything in Core, for one property, plus",
    points: [
      "Lettings and management",
      "Landlord insurance",
      "Dedicated investment consultant",
      "Quarterly portfolio reviews",
    ],
  },
];

export default function GetGroundPartner() {
  return (
    <AppShell backTo={homePathForPersona()}>
      <div className="page-px">
        <header className="page-intro animate-fade-up">
          <p className="label-eyebrow">Partner</p>
          <h1 className="sr-only">GetGround</h1>
          <div className="gg-intro">
            <img
              className="gg-intro__photo"
              src="/getground/aire-gardens.jpg"
              alt="A let apartment from GetGround"
            />
            <div className="gg-intro__brand">
              <img src="/getground/logo.svg" alt="" />
            </div>
          </div>
          <p className="page-intro__sub">
            Property investing, simplified. One platform to invest, manage, and
            grow a portfolio. You finish on GetGround, then see it here.
          </p>
          <p className="mt-3 text-[12px] leading-relaxed text-muted-foreground">
            Trusted by 30,000+ investors. £2bn+ in assets. 4.7 on Trustpilot.
          </p>
        </header>

        <p className="label-eyebrow mb-3">What GetGround covers</p>
        <div className="space-y-3 mb-8">
          {OFFER.map((item) => {
            const Icon = item.icon;
            return (
              <section key={item.title} className="glass glass--pad">
                <div className="flex items-center gap-3">
                  <span className="icon-well h-9 w-9">
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                  <h2 className="font-serif text-[1.35rem] leading-none tracking-tight">
                    {item.title}
                  </h2>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed">{item.detail}</p>
                <ul className="mt-3 space-y-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-[12px] leading-snug text-muted-foreground"
                    >
                      <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <p className="label-eyebrow mb-3">Their plans</p>
        <div className="glass-list mb-3">
          {PLANS.map((plan) => (
            <div key={plan.name} className="py-3.5">
              <div className="flex items-baseline justify-between gap-4">
                <div className="min-w-0">
                  {plan.badge && (
                    <p className="label-eyebrow mb-1.5 text-primary">
                      {plan.badge}
                    </p>
                  )}
                  <p className="text-sm">{plan.name}</p>
                  <p className="mt-1 text-[12px] leading-snug text-muted-foreground">
                    {plan.detail}
                  </p>
                </div>
                <p className="shrink-0 font-serif text-xl tabular-nums leading-none">
                  {plan.price}
                  {plan.per && (
                    <span className="ml-1 text-[11px] text-muted-foreground">
                      {plan.per}
                    </span>
                  )}
                </p>
              </div>
              <ul className="mt-3 space-y-1.5">
                {plan.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2 text-[12px] leading-snug text-muted-foreground"
                  >
                    <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mb-8 text-[12px] leading-relaxed text-muted-foreground">
          Prices include VAT. Core and Complete change as the portfolio grows.
          Mortgage brokerage is GetGround Commercial Finance Limited, an
          appointed representative of The Fiducia Network Ltd, authorised and
          regulated by the FCA (FRN 917537). Separate terms apply.
        </p>

        <p className="label-eyebrow mb-3">Choose how to connect</p>
        <div className="space-y-3">
          {ROUTES.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={`tap press block ${
                route.tone === "primary"
                  ? "glass-gold glass--pad"
                  : "glass glass--pad"
              }`}
            >
              <p className="label-eyebrow mb-2 text-primary">{route.kicker}</p>
              <p className="font-serif text-[1.65rem] leading-none tracking-tight">
                {route.title}
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                {route.detail}
              </p>
              <span
                className={`mt-4 ${
                  route.tone === "primary" ? "btn-gold" : "btn-line"
                }`}
              >
                {route.action}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
