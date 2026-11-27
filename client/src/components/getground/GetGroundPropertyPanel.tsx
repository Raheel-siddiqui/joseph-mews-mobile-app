import { fmt, type Property } from "@/lib/data";
import {
  formatLinkedAt,
  type GetGroundLink,
  type GetGroundProfile,
} from "@/lib/getground";

export function GetGroundPropertyPanel({
  property,
  link,
  profile,
}: {
  property: Property;
  link: GetGroundLink;
  profile: GetGroundProfile;
}) {
  const company = profile.matched;
  const other = link.sharedOther ? profile.other : null;

  return (
    <section id="section-getground" className="mb-8 animate-fade-up">
      <div className="flex items-baseline justify-between gap-3 mb-4">
        <h3 className="section-kicker mb-0">GetGround</h3>
        <p className="text-[11px] text-muted-foreground tabular-nums text-right">
          Synced from GetGround
          <span className="block">{formatLinkedAt(link.linkedAt)}</span>
        </p>
      </div>

      <div className="glass glass--pad">
        <p className="label-eyebrow mb-2">Company</p>
        <p className="font-serif text-xl leading-tight">{company.name}</p>
        <p className="text-[12px] text-muted-foreground mt-1 tabular-nums">
          {company.number}
        </p>
      </div>

      <div className="glass stat-grid mt-4">
        <div>
          <p className="label-eyebrow mb-2">Tenancy</p>
          <p className="font-serif text-lg leading-none">{company.tenancy}</p>
        </div>
        <div>
          <p className="label-eyebrow mb-2">Accounts due</p>
          <p className="font-serif text-lg leading-none tabular-nums">
            {company.accountsDue}
          </p>
        </div>
      </div>

      <div className="glass-list mt-4">
        <Row
          label="Rental value"
          hint="From GetGround"
          value={`${fmt.currency(company.rentalValue)}/mo`}
        />
        <Row
          label="Rent received"
          hint={company.rentMonth}
          value={fmt.currency(company.rentReceived)}
        />
        <Row
          label="Rent in Mews One"
          hint="Already on this property"
          value={`${fmt.currency(property.monthlyRent)}/mo`}
        />
      </div>

      {other && (
        <div className="glass glass--pad mt-4">
          <p className="label-eyebrow mb-2">Shared, not in the portfolio</p>
          <p className="text-sm">{other.name}</p>
          <p className="text-[12px] text-muted-foreground mt-1">
            {other.address}
          </p>
          <p className="text-[13px] leading-relaxed text-foreground/80 mt-3">
            Included in the share. Not a Joseph Mews purchase, so it stays off
            the portfolio in this prototype.
          </p>
        </div>
      )}

      <p className="label-eyebrow mt-6 mb-3">Documents filed</p>
      <div className="glass-list">
        {company.documents.map((doc) => (
          <div key={doc.name} className="py-3.5">
            <p className="text-sm">{doc.name}</p>
            <p className="text-[12px] text-muted-foreground mt-1">
              {doc.detail}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}

function Row({
  label,
  hint,
  value,
}: {
  label: string;
  hint: string;
  value: string;
}) {
  return (
    <div className="py-3.5 flex items-baseline justify-between gap-3">
      <div className="min-w-0">
        <p className="text-sm">{label}</p>
        <p className="text-[11px] text-muted-foreground mt-0.5">{hint}</p>
      </div>
      <p className="font-serif text-lg tabular-nums shrink-0">{value}</p>
    </div>
  );
}
