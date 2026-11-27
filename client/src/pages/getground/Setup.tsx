import { useState } from "react";
import { useLocation } from "wouter";
import { BookOpen, Building2 } from "lucide-react";
import {
  GetGroundShell,
  GgButton,
  GgCover,
  GgField,
  GgPlace,
  GgReferral,
  GgSheet,
} from "@/components/getground/GetGroundShell";
import {
  ASSUMED_SHARE_FIELDS,
  getGroundProfile,
  writeGetGroundLink,
} from "@/lib/getground";
import { getActiveUser } from "@/lib/session";

const STEPS = 3;

function street(address: string) {
  return address.split(", ")[0] ?? address;
}

function locality(address: string) {
  return address.split(", ").slice(1).join(", ");
}

export default function GetGroundSetup() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const user = getActiveUser();
  const profile = getGroundProfile();

  if (!profile) return null;

  const back = () => {
    if (step === 1) setLocation("/getground");
    else setStep((current) => current - 1);
  };

  const finish = () => {
    writeGetGroundLink({
      path: "setup",
      linkedAt: new Date().toISOString(),
      referralToken: profile.referralToken,
      sharedMatched: true,
      sharedOther: false,
    });
    setLocation("/getground/return?path=setup");
  };

  const next = () => {
    if (step < STEPS) setStep((current) => current + 1);
    else finish();
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        next();
      }}
    >
      {step === 1 && (
        <GetGroundShell
          step={1}
          steps={STEPS}
          title="Create your account"
          lede="Opened from Mews One. Your name is already here, so GetGround doesn’t start from a blank form."
          onBack={back}
          footer={<GgButton>Continue</GgButton>}
        >
          <GgSheet>
            <GgField label="Full name" defaultValue={user.name} />
            <GgField label="Email" type="email" defaultValue={user.email} />
          </GgSheet>
          <GgReferral token={profile.referralToken} />
          <div className="gg-covers">
            <GgCover
              icon={Building2}
              title="Then the company"
              detail={`GetGround incorporates a buy-to-let company for ${street(profile.matched.address)}.`}
              points={[
                "You name the company. The property is already known.",
                "Accounting, tax, and a business account come with it.",
                "You agree what Mews One can see, then return.",
              ]}
            />
          </div>
        </GetGroundShell>
      )}

      {step === 2 && (
        <GetGroundShell
          step={2}
          steps={STEPS}
          title="Company for this property"
          lede="GetGround incorporates a UK buy-to-let company for the holding you already have in Mews One."
          onBack={back}
          footer={<GgButton>Continue</GgButton>}
        >
          <GgPlace
            kicker="Property"
            title={street(profile.matched.address)}
            detail={locality(profile.matched.address)}
          />
          <GgSheet>
            <GgField label="Company name" defaultValue={profile.matched.name} />
          </GgSheet>
          <div className="gg-covers">
            <GgCover
              icon={BookOpen}
              title="Included"
              detail="The books, the tax, and a business account come with this company."
              points={[
                "Corporation tax, annual accounts, and Making Tax Digital.",
                "A business account in the company’s name.",
                "A company number, once incorporation is complete.",
              ]}
            />
          </div>
          <p className="gg-hint">
            Lettings, management, and landlord insurance are on GetGround
            Complete, not this step.
          </p>
        </GetGroundShell>
      )}

      {step === 3 && (
        <GetGroundShell
          step={3}
          steps={STEPS}
          title="Share it back"
          lede="Mews One sees this company only, and only after you agree."
          onBack={back}
          footer={<GgButton>Agree and return to Mews One</GgButton>}
        >
          <GgPlace
            kicker="This company"
            title={profile.matched.name}
            detail={profile.matched.address}
            note="UK buy-to-let company"
          />
          <div className="gg-covers">
            <GgCover
              icon={BookOpen}
              title="Mews One will see"
              points={ASSUMED_SHARE_FIELDS}
            />
          </div>
        </GetGroundShell>
      )}
    </form>
  );
}
