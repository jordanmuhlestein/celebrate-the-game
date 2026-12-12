import type { ConferenceInstitution, MembershipKind } from "./pilotMemberships";
import conferenceData from "./division-i-field-guides.json";

type Palette = NonNullable<ConferenceInstitution["colors"]>;

type MemberReference = {
  slug: string;
  name?: string;
  scope?: string;
  kind?: MembershipKind;
};

type ConferenceData = {
  name?: string;
  shortName: string;
  introduction: string;
  historySource: string;
  membershipSource: string;
  colors: (Palette & { accent?: string }) | null;
  colorsVerified?: boolean;
  colorSource?: string;
  colorNote?: string;
  membershipNote?: string;
  memberScope?: string;
  programCountLabel?: string;
  roster?: MemberReference[];
  additions?: MemberReference[];
  affiliates?: Array<MemberReference & { scope: string }>;
};

export const divisionIConferenceData: Partial<Record<string, ConferenceData>> = conferenceData.conferences as Record<string, ConferenceData>;
export const outsideProfiles: Partial<Record<string, { name: string; href: string; colors?: Palette }>> = conferenceData.outsideProfiles;
export const schoolPaletteOverrides: Partial<Record<string, Palette>> = conferenceData.schoolPaletteOverrides;
