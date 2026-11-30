import { useState } from "react";
import { useLocation } from "wouter";
import { Building2 } from "lucide-react";
import {
  GetGroundShell,
  GgButton,
  GgCover,
  GgField,
  GgReferral,
  GgSheet,
} from "@/components/getground/GetGroundShell";
import { fmt, getProperty } from "@/lib/data";
import { getGroundProfile, writeGetGroundLink } from "@/lib/getground";
import { getActiveUser } from "@/lib/session";

const STEPS = 2;

export default function GetGroundLink() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const user = getActiveUser();
  const profile = getGroundProfile();
  const [shared, setShared] = useState<string[]>(() =>
    profile ? [profile.matched.id] : []
  );

  if (!profile) return null;

  const companies = [profile.matched, profile.other];
  const home = profile.matched.propertyId
    ? getProperty(profile.matched.propertyId)
    : undefined;

  const toggle = (id: string) => {
    setShared((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const back = () => {
    if (step === 1) setLocation("/getground");
    else setStep(1);
  };

  const finish = () => {
    writeGetGroundLink({
      path: "link",
      linkedAt: new Date().toISOString(),
      referralToken: profile.referralToken,
      sharedMatched: shared.includes(profile.matched.id),
      sharedOther: shared.includes(profile.other.id),
    });
    setLocation("/getground/return?path=link");
  };

  const count =
    shared.length === 0
      ? "Select at least one company."
      : shared.length === 1
        ? "1 company will be shared."
        : `${shared.length} companies will be shared.`;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (step === 1) setStep(2);
        else if (shared.length > 0) finish();
      }}
    >
      {step === 1 && (
        <GetGroundShell
          step={1}
          steps={STEPS}
          title="Log in"
          lede="The GetGround account you already use, opened from Mews One."
          onBack={back}
          footer={<GgButton>Log in</GgButton>}
        >
          <GgSheet>
            <GgField label="Email" type="email" defaultValue={user.email} />
            <GgField label="Password" type="password" defaultValue="prototype" />
          </GgSheet>
          <GgReferral token={profile.referralToken} />
          <div className="gg-covers">
            <GgCover
              icon={Building2}
              title="Then your companies"
              detail="You choose which ones Mews One can see."
              points={[
                `${profile.matched.name} matches ${home?.name ?? "this property"}.`,
                `${profile.other.name} is not a Joseph Mews purchase.`,
                "Only the companies you leave ticked are shared.",
              ]}
            />
          </div>
        </GetGroundShell>
      )}

      {step === 2 && (
        <GetGroundShell
          step={2}
          steps={STEPS}
          title="Choose companies"
          lede="Mews One only receives the companies you leave ticked."
          onBack={back}
          footer={
            <GgButton disabled={shared.length === 0}>
              Allow and return to Mews One
            </GgButton>
          }
        >
          <div className="gg-choices">
            {companies.map((company) => {
              const on = shared.includes(company.id);
              const matches = Boolean(company.propertyId);
              return (
                <label
                  key={company.id}
                  className={`gg-choice${on ? " gg-choice--on" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => toggle(company.id)}
                  />
                  {matches && (
                    <img
                      className="gg-choice__photo"
                      src="/getground/aire-gardens.jpg"
                      alt=""
                    />
                  )}
                  <span className="gg-choice__main">
                    <span className="gg-tick" aria-hidden="true" />
                    <span className="gg-choice__body">
                      <span className="gg-kicker">
                        {matches ? "This property" : "Another company"}
                      </span>
                      <span className="gg-choice__name">{company.name}</span>
                      <span className="gg-choice__role">
                        {matches
                          ? `Shows on ${home?.name ?? "this Mews One property"}.`
                          : "Stays off the portfolio."}
                      </span>
                      <ul className="gg-points">
                        <li>{company.address}</li>
                        <li>
                          {company.tenancy} · {fmt.currency(company.rentReceived)}
                          /mo · {company.number}
                        </li>
                      </ul>
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
          <p className="gg-count">{count}</p>
          <p className="gg-hint">
            Each ticked company sends back its name, address, rent, tenancy,
            accounts, and filed documents.
          </p>
        </GetGroundShell>
      )}
    </form>
  );
}
