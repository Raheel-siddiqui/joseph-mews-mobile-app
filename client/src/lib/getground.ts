// GetGround partnership prototype.
// Figures, field lists, and consent copy are walkthrough assumptions —
// they are labelled on the screens, not treated as a real integration.

import { getPersona, type Persona } from "@/lib/session";

export type GetGroundPath = "setup" | "link";

export type GetGroundDocument = {
  name: string;
  detail: string;
};

export type GetGroundCompany = {
  id: string;
  name: string;
  number: string;
  address: string;
  /** Set when this company is the one we match onto a Mews One holding. */
  propertyId?: string;
  rentalValue: number;
  rentReceived: number;
  rentMonth: string;
  tenancy: string;
  documents: GetGroundDocument[];
  accountsDue: string;
};

export type GetGroundProfile = {
  referralToken: string;
  matched: GetGroundCompany;
  /** A company on the GetGround account that was not bought through JM. */
  other: GetGroundCompany;
};

const investorProfile: GetGroundProfile = {
  referralToken: "JM-REF-AW26",
  matched: {
    id: "gg-whitfield-property",
    name: "Whitfield Property Ltd",
    number: "14822190",
    address: "14 Mount Street, Mayfair, London W1K 2HQ",
    propertyId: "JM-001",
    rentalValue: 6500,
    rentReceived: 6500,
    rentMonth: "November 2026",
    tenancy: "Tenanted",
    documents: [
      { name: "Confirmation statement", detail: "Filed 12 Mar 2026" },
      { name: "Annual accounts FY2025", detail: "Filed" },
    ],
    accountsDue: "31 Dec 2026",
  },
  other: {
    id: "gg-whitfield-holdings",
    name: "Whitfield Holdings Ltd",
    number: "13200441",
    address: "8 Canal Street, Manchester M1 3HE",
    rentalValue: 2100,
    rentReceived: 2100,
    rentMonth: "November 2026",
    tenancy: "Tenanted",
    documents: [
      { name: "Confirmation statement", detail: "Filed 2 Jun 2026" },
    ],
    accountsDue: "30 Jun 2027",
  },
};

const singleProfile: GetGroundProfile = {
  referralToken: "JM-REF-CA22",
  matched: {
    id: "gg-ashford-homes",
    name: "Ashford Homes Ltd",
    number: "13991004",
    address: "Penny Place, Wolverhampton WV1 3AE",
    propertyId: "JM-PENNY",
    rentalValue: 1650,
    rentReceived: 1650,
    rentMonth: "November 2026",
    tenancy: "Available",
    documents: [
      { name: "Confirmation statement", detail: "Filed 4 Sep 2026" },
      { name: "Annual accounts FY2025", detail: "Filed" },
    ],
    accountsDue: "30 Sep 2026",
  },
  other: {
    id: "gg-ashford-lettings",
    name: "Ashford Lettings Ltd",
    number: "12883310",
    address: "19 Chapel Ash, Wolverhampton WV3 0TZ",
    rentalValue: 895,
    rentReceived: 895,
    rentMonth: "November 2026",
    tenancy: "Tenanted",
    documents: [
      { name: "Confirmation statement", detail: "Filed 18 Jan 2026" },
    ],
    accountsDue: "31 Jan 2027",
  },
};

const PROFILES: Partial<Record<Persona, GetGroundProfile>> = {
  investor: investorProfile,
  single: singleProfile,
};

export function getGroundProfile(): GetGroundProfile | null {
  return PROFILES[getPersona()] ?? null;
}

/** Fields we are guessing GetGround can send back. Listed on the consent screen. */
export const ASSUMED_SHARE_FIELDS = [
  "Company name and number",
  "Property address",
  "Rental value",
  "Rent received",
  "Tenancy status",
  "Documents filed",
  "Accounts",
] as const;

const LINK_KEY = "jm_getground_link";

export type GetGroundLink = {
  path: GetGroundPath;
  linkedAt: string;
  referralToken: string;
  /** The company that matches a Mews One property was included. */
  sharedMatched: boolean;
  /** The non-JM company was included in the share. */
  sharedOther: boolean;
};

export function readGetGroundLink(): GetGroundLink | null {
  try {
    const raw = sessionStorage.getItem(LINK_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GetGroundLink;
    if (!parsed?.referralToken || !parsed.linkedAt) return null;
    return {
      ...parsed,
      sharedMatched: parsed.sharedMatched !== false,
      sharedOther: Boolean(parsed.sharedOther),
    };
  } catch {
    return null;
  }
}

export function writeGetGroundLink(link: GetGroundLink) {
  sessionStorage.setItem(LINK_KEY, JSON.stringify(link));
}

export function getGroundLinkForProperty(
  propertyId: string
): { link: GetGroundLink; profile: GetGroundProfile } | null {
  const link = readGetGroundLink();
  const profile = getGroundProfile();
  if (!link || !profile) return null;
  if (!link.sharedMatched) return null;
  if (profile.matched.propertyId !== propertyId) return null;
  if (link.referralToken !== profile.referralToken) return null;
  return { link, profile };
}

export function formatLinkedAt(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}
