import { Link } from "wouter";
import { BookOpen, Building2, KeyRound, Shield } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { GetGroundMark } from "@/components/getground/GetGroundMark";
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
      "A buy-to-let company for the property, not a general trading business.",
    points: [
      "A UK special purpose vehicle, built for property.",
      "Start a new company, or bring an existing one across.",
      "Registered office and company filings sit with the accounts.",
    ],
    icon: Building2,
  },
  {
    title: "Accounts",
    detail: "The books, the tax, and the company bank account, kept together.",
    points: [
      "Corporation tax, annual accounts, and company reporting.",
      "HMRC-recognised Making Tax Digital.",
      "A business account for the limited company.",
    ],
    icon: BookOpen,
  },
  {
    title: "Lettings and management",
    detail:
      "Leaders Romans Group find the tenant and look after the property.",
    points: [
      "Listing, viewings, referencing, and the tenancy contract.",
      "Deposit protection, inspections, and maintenance.",
      "Rent paid within five working days, with a monthly statement.",
    ],
    icon: KeyRound,
  },
  {
    title: "Landlord insurance",
    detail: "Cover written for a property that is let, not a home you live in.",
    points: [
      "The building, the tenants, and how the property is run.",
      "Sits with Complete, alongside lettings and management.",
    ],
    icon: Shield,
  },
];

const PLANS = [
  {
    name: "Core",
    price: "£48",
    detail: "Company, accounting, and tax.",
  },
  {
    name: "Complete",
    price: "£198",
    detail: "Core, plus lettings, management, and insurance.",
  },
];

export default function GetGroundPartner() {
  return (
    <AppShell backTo={homePathForPersona()}>
      <div className="page-px">
        <header className="page-intro animate-fade-up">
          <p className="label-eyebrow">Partner</p>
          <div className="partner-lockup">
            <GetGroundMark />
            <h1 className="page-intro__title">GetGround</h1>
          </div>
          <p className="page-intro__sub">
            The company, the books, and the property. You finish on GetGround,
            then see it here.
          </p>
        </header>

        <p className="label-eyebrow mb-3">Choose how to connect</p>
        <div className="space-y-3 mb-8">
          {ROUTES.map((route, index) => (
            <Link
              key={route.href}
              href={route.href}
              className={`tap press block animate-fade-up ${
                route.tone === "primary"
                  ? "glass-gold glass--pad"
                  : "glass glass--pad"
              }`}
              style={{ animationDelay: `${40 + index * 50}ms` }}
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
            <div
              key={plan.name}
              className="flex items-baseline justify-between gap-4 py-3.5"
            >
              <div className="min-w-0">
                <p className="text-sm">{plan.name}</p>
                <p className="mt-1 text-[12px] leading-snug text-muted-foreground">
                  {plan.detail}
                </p>
              </div>
              <p className="shrink-0 font-serif text-xl tabular-nums leading-none">
                {plan.price}
                <span className="ml-1 text-[11px] text-muted-foreground">
                  /mo
                </span>
              </p>
            </div>
          ))}
        </div>
        <p className="text-[12px] leading-relaxed text-muted-foreground">
          GetGround’s prices for one property, including VAT. They change as
          the portfolio grows.
        </p>
      </div>
    </AppShell>
  );
}
