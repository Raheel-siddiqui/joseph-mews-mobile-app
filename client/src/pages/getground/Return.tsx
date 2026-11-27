import { Link, Redirect } from "wouter";
import { Building2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { fmt, getProperty } from "@/lib/data";
import {
  formatLinkedAt,
  getGroundProfile,
  readGetGroundLink,
} from "@/lib/getground";

export default function GetGroundReturn() {
  const link = readGetGroundLink();
  const profile = getGroundProfile();

  if (!link || !profile || link.referralToken !== profile.referralToken) {
    return <Redirect to="/getground" />;
  }

  const property =
    link.sharedMatched && profile.matched.propertyId
      ? getProperty(profile.matched.propertyId)
      : undefined;
  const fromSetup = link.path === "setup";
  const company = link.sharedMatched ? profile.matched : profile.other;

  return (
    <AppShell backTo="/getground">
      <div className="page-px">
        <header className="page-intro animate-fade-up">
          <p className="label-eyebrow">Linked</p>
          <h1 className="page-intro__title">You’re back in Mews One</h1>
          <p className="page-intro__sub">
            {fromSetup
              ? "The company is set up. These figures came back with the link."
              : link.sharedMatched
                ? "Your account is linked. These figures came back with you."
                : "The link worked. This company is not a Joseph Mews purchase, so it stays off the portfolio."}
          </p>
        </header>

        <section
          className="glass glass--pad mb-4 animate-fade-up"
          style={{ animationDelay: "60ms" }}
        >
          <div className="flex items-center gap-3">
            <span className="icon-well h-9 w-9">
              <Building2 className="w-4 h-4" strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <p className="label-eyebrow text-primary">
                {link.sharedMatched ? "Company" : "Not in the portfolio"}
              </p>
              <h2 className="font-serif text-[1.45rem] leading-none tracking-tight">
                {company.name}
              </h2>
            </div>
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
            {company.address}
          </p>
          <p className="mt-2 text-[12px] tabular-nums text-muted-foreground">
            {company.number}
          </p>
        </section>

        <div
          className="glass-list mb-4 animate-fade-up"
          style={{ animationDelay: "100ms" }}
        >
          <div className="flex items-baseline justify-between gap-4 py-3.5">
            <div className="min-w-0">
              <p className="text-sm">Tenancy</p>
            </div>
            <p className="shrink-0 font-serif text-xl leading-none">
              {company.tenancy}
            </p>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-3.5">
            <div className="min-w-0">
              <p className="text-sm">Rent</p>
              <p className="mt-1 text-[12px] leading-snug text-muted-foreground">
                From GetGround
              </p>
            </div>
            <p className="shrink-0 font-serif text-xl tabular-nums leading-none">
              {fmt.currency(company.rentReceived)}
              <span className="ml-1 text-[11px] text-muted-foreground">/mo</span>
            </p>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-3.5">
            <div className="min-w-0">
              <p className="text-sm">Accounts due</p>
            </div>
            <p className="shrink-0 font-serif text-xl tabular-nums leading-none">
              {company.accountsDue}
            </p>
          </div>
        </div>

        <ul className="mb-5 space-y-2 animate-fade-up" style={{ animationDelay: "120ms" }}>
          {company.documents.map((doc) => (
            <li
              key={doc.name}
              className="flex gap-2 text-[12px] leading-snug text-muted-foreground"
            >
              <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-primary" />
              <span>
                {doc.name}. {doc.detail}.
              </span>
            </li>
          ))}
        </ul>

        <p
          className="mb-4 text-[12px] tabular-nums text-muted-foreground animate-fade-up"
          style={{ animationDelay: "140ms" }}
        >
          Referral {link.referralToken} · {formatLinkedAt(link.linkedAt)}
        </p>

        {property && (
          <Link
            href={`/property/${property.id}?from=getground`}
            className="tap press btn-gold mb-6 animate-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            See it on {property.name}
          </Link>
        )}

        {link.sharedOther && link.sharedMatched && (
          <div
            className="glass glass--pad mb-6 animate-fade-up"
            style={{ animationDelay: "180ms" }}
          >
            <p className="label-eyebrow mb-2">Also shared</p>
            <p className="text-sm">{profile.other.name}</p>
            <p className="mt-1 text-[12px] leading-snug text-muted-foreground">
              {profile.other.address}. Not a Joseph Mews purchase, so it stays
              off the portfolio.
            </p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
