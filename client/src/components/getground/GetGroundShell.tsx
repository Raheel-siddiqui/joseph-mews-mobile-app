import { ReactNode } from "react";
import { ChevronLeft, type LucideIcon } from "lucide-react";
import { GetGroundMark } from "@/components/getground/GetGroundMark";

export function GetGroundShell({
  step,
  steps,
  title,
  lede,
  onBack,
  children,
  footer,
}: {
  step: number;
  steps: number;
  title: string;
  lede: string;
  onBack: () => void;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="gg-app">
      <div className="gg-phone">
        <header className="gg-top">
          <button type="button" className="gg-back" onClick={onBack}>
            <ChevronLeft aria-hidden="true" />
            Back
          </button>
          <span className="gg-brand">
            <GetGroundMark />
            GetGround
          </span>
          <span className="gg-step">
            {step} of {steps}
          </span>
        </header>
        <div
          className="gg-meter"
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={steps}
          aria-label={`Step ${step} of ${steps}`}
        >
          {Array.from({ length: steps }, (_, index) => (
            <span key={index} className={index < step ? "is-on" : ""} />
          ))}
        </div>
        <div className="gg-body">
          <h1>{title}</h1>
          <p className="gg-lede">{lede}</p>
          {children}
          <p className="gg-standin">Stand-in. Not GetGround’s product.</p>
        </div>
        <div className="gg-footer">{footer}</div>
      </div>
    </div>
  );
}

export function GgField({
  label,
  defaultValue,
  type = "text",
}: {
  label: string;
  defaultValue: string;
  type?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <label className="gg-field" htmlFor={id}>
      <span>{label}</span>
      <input id={id} type={type} defaultValue={defaultValue} autoComplete="off" />
    </label>
  );
}

export function GgSheet({ children }: { children: ReactNode }) {
  return <div className="gg-sheet">{children}</div>;
}

export function GgReferral({ token }: { token: string }) {
  return (
    <p className="gg-ref">
      <span>Referred by Mews One</span>
      <strong>{token}</strong>
    </p>
  );
}

export function GgPlace({
  kicker,
  title,
  detail,
  note,
}: {
  kicker: string;
  title: string;
  detail?: string;
  note?: string;
}) {
  return (
    <div className="gg-plate">
      <p className="gg-kicker">{kicker}</p>
      <p className="gg-plate__title">{title}</p>
      {detail && <p className="gg-plate__detail">{detail}</p>}
      {note && <p className="gg-plate__note">{note}</p>}
    </div>
  );
}

export function GgCover({
  icon: Icon,
  title,
  detail,
  points,
}: {
  icon: LucideIcon;
  title: string;
  detail?: string;
  points: readonly string[];
}) {
  return (
    <section className="gg-cover">
      <div className="gg-cover__head">
        <span className="gg-cover__icon">
          <Icon strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h2>{title}</h2>
      </div>
      {detail && <p className="gg-cover__detail">{detail}</p>}
      {points.length > 0 && (
        <ul className="gg-points">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function GgButton({
  children,
  disabled,
  type = "submit",
}: {
  children: ReactNode;
  disabled?: boolean;
  type?: "submit" | "button";
}) {
  return (
    <button type={type} className="gg-btn" disabled={disabled}>
      {children}
    </button>
  );
}
