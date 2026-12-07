export const applicantTypes = [
  "Private individual", "Family or family representative", "Family office representative", "Business owner or entrepreneur",
  "Corporate representative", "Governmental or institutional representative", "Other"
] as const;
export const interests = [
  "Private Office", "Corporate Advisory", "Capital & Assets", "Risk & Governance", "Global Intelligence", "Sports Management",
  "Multiple services", "Other or not yet determined"
] as const;
export type Contact = { fullName: string; email: string; telephone: string; country: string; organisation: string };
export type Application = Contact & { applicantType: string; areas: string[]; objectives: string; privacy: boolean };
export type Field = keyof Application;
export type Errors = Partial<Record<Field, string>>;
export const stepFields: readonly (readonly Field[])[] = [
  ["applicantType", "areas"], ["fullName", "email", "telephone", "country", "organisation"], ["objectives", "privacy"]
];
export const applicationPrivacyVersion = "email-v1";
export const emptyApplication: Application = {
  applicantType: "", areas: [], fullName: "", email: "", telephone: "", country: "", organisation: "", objectives: "", privacy: false
};
export const has = <T extends string>(choices: readonly T[], value: unknown): value is T =>
  typeof value === "string" && choices.some((item) => item === value);

export function valuesOf(input: unknown): Record<string, unknown> {
  return input && typeof input === "object" && !Array.isArray(input) ? input as Record<string, unknown> : {};
}

export function normaliseContact(input: unknown): Contact {
  const data = valuesOf(input);
  const string = (key: string) => typeof data[key] === "string" ? data[key].trim() : "";
  return { fullName: string("fullName"), email: string("email").toLowerCase(), telephone: string("telephone"),
    country: string("country"), organisation: string("organisation") };
}

export function contactErrors(contact: Contact): Errors {
  const errors: Errors = {};
  if (!contact.fullName || contact.fullName.length > 120) errors.fullName = "Enter a name of up to 120 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email) || contact.email.length > 254) errors.email = "Enter a valid email address.";
  const digits = contact.telephone.replace(/[^\d]/g, "");
  if (!/^\+[1-9][\d\s().-]+$/.test(contact.telephone) || digits.length < 7 || digits.length > 15 || contact.telephone.length > 35) {
    errors.telephone = "Enter a telephone number with its international code, for example +1 202 555 0147.";
  }
  if (!contact.country || contact.country.length > 100) errors.country = "Enter your country of residence or operation.";
  if (contact.organisation.length > 150) errors.organisation = "Enter an organisation name of up to 150 characters.";
  return errors;
}

export function validateApplication(input: unknown) {
  const data = valuesOf(input);
  const fields: Application = {
    ...normaliseContact(data),
    applicantType: typeof data.applicantType === "string" ? data.applicantType : "",
    areas: Array.isArray(data.areas) ? interests.filter((area) => data.areas instanceof Array && data.areas.includes(area)) : [],
    objectives: typeof data.objectives === "string" ? data.objectives.trim() : "",
    privacy: data.privacy === true
  };
  const errors = contactErrors(fields);
  if (!has(applicantTypes, fields.applicantType)) errors.applicantType = "Choose the option that best describes you.";
  if (!fields.areas.length || !Array.isArray(data.areas) || data.areas.length !== fields.areas.length) errors.areas = "Choose at least one area of interest.";
  if (!fields.objectives || fields.objectives.length > 750) errors.objectives = "Give a brief description, up to 750 characters. It is fine to say you are unsure.";
  if (!fields.privacy) errors.privacy = "Acknowledge the privacy notice before submitting.";
  return { fields, errors };
}
