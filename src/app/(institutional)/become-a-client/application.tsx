"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { applicantTypes, applicationPrivacyVersion, emptyApplication, interests, stepFields, validateApplication,
  type Application, type Errors, type Field } from "@/lib/client-application/model";
import { root } from "@/institutional/routes";
import { admissionRequest, RequestError } from "./client";
import styles from "./admission.module.css";

const titles = ["Your Requirements", "Your Introduction", "Your Objectives"];
const contactFields = [
  ["fullName", "Full name", "text", "name", 120], ["email", "Email address", "email", "email", 254],
  ["telephone", "Telephone number, including country code", "tel", "tel", 35],
  ["country", "Country of residence or operation", "text", "country-name", 100],
  ["organisation", "Organisation (optional)", "text", "organization", 150]
] as const;

export function ApplicationForm() {
  const [application, setApplication] = useState<Application>(emptyApplication);
  const [hydrated, setHydrated] = useState(false);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const busy = useRef(false);
  const retry = useRef<{ key: string; fingerprint: string } | null>(null);
  const trap = useRef<HTMLInputElement>(null);
  useEffect(() => { setHydrated(true); }, []);
  const target = (field?: Field) => requestAnimationFrame(() => {
    if (field) document.getElementById(`admission-${field}`)?.focus();
    else heading.current?.focus();
  });
  function set<K extends Field>(field: K, value: Application[K]) {
    setApplication((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setProblem("");
  }
  function move(to: number) { setStep(to); setProblem(""); target(); }
  function error(field: Field) { return errors[field] && <p className={styles.error} id={`admission-error-${field}`}>{errors[field]}</p>; }
  function attributes(field: Field) {
    return { id: `admission-${field}`, "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `admission-error-${field}` : undefined };
  }
  function handleErrors(fields: Errors) {
    const first = stepFields.flat().find((field) => fields[field]);
    setErrors(fields);
    if (first) {
      setStep(stepFields.findIndex((fields) => fields.includes(first)));
      target(first);
    }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hydrated || busy.current) return;
    const { fields, errors: invalid } = validateApplication(application);
    const stageErrors = Object.fromEntries(stepFields[step].filter((field) => invalid[field]).map((field) => [field, invalid[field]]));
    if (Object.keys(stageErrors).length) { handleErrors(stageErrors); return; }
    if (step < 2) { move(step + 1); return; }
    if (Object.keys(invalid).length) { handleErrors(invalid); return; }
    busy.current = true; setSubmitting(true); setProblem("");
    const fingerprint = JSON.stringify(fields);
    if (!retry.current || retry.current.fingerprint !== fingerprint) retry.current = { key: crypto.randomUUID(), fingerprint };
    try {
      const receipt = await admissionRequest<{ reference: string }>({
        op: "apply", application: fields, key: retry.current.key, privacyVersion: applicationPrivacyVersion, trap: trap.current?.value
      });
      setReceipt(receipt.reference);
      setApplication(emptyApplication);
      retry.current = null;
      target();
    } catch (failure) {
      if (failure instanceof RequestError) {
        handleErrors(failure.fields);
        setProblem(failure.message);
      } else setProblem("We could not confirm receipt. Please try again.");
    } finally { busy.current = false; setSubmitting(false); }
  }
  if (receipt) return <div className={styles.receipt}>
    <h2 tabIndex={-1} ref={heading}>Thank you for your interest in MSTRY.</h2>
    <p className={styles.notice}><strong>Application reference: {receipt}</strong></p>
    <p>Your application has been received and will be considered by our team. Should your requirements align with our capabilities and current availability, a private consultation may be arranged.</p>
    <p>Submitting an application does not establish a client relationship.</p>
    <a className={styles.secondary} href={root}>Return to MSTRY</a>
  </div>;
  return <form className={styles.form} onSubmit={submit} noValidate aria-label="Client application">
    <ol className={styles.progress} aria-label="Application progress">{titles.map((title, index) => (
      <li key={title} aria-current={index === step ? "step" : undefined}>{index + 1}. {title}</li>
    ))}</ol>
    <h2 ref={heading} tabIndex={-1}>{titles[step]}</h2>
    {step === 0 && <>
      <label>Applicant type<select {...attributes("applicantType")} required value={application.applicantType} onChange={(e) => set("applicantType", e.target.value)}>
        <option value="">Choose one option</option>{applicantTypes.map((item) => <option key={item}>{item}</option>)}
      </select></label>{error("applicantType")}
      <fieldset {...attributes("areas")} tabIndex={-1}><legend>Principal areas of interest</legend>
        <p className={styles.quiet}>Choose one or more.</p>
        <div className={styles.choices}>{interests.map((item) => <label key={item} className={styles.choice}>
          <input type="checkbox" checked={application.areas.includes(item)} onChange={(e) => set("areas", e.target.checked ?
            [...application.areas, item] : application.areas.filter((area) => area !== item))} />{item}
        </label>)}</div>{error("areas")}
      </fieldset>
    </>}
    {step === 1 && contactFields.map(([field, label, type, autocomplete, max]) => <div key={field}>
      <label>{label}<input {...attributes(field)} required={field !== "organisation"} type={type} autoComplete={autocomplete} maxLength={max}
        value={application[field]} onChange={(e) => set(field, e.target.value)}
        onBlur={() => { if (application[field]) setErrors((current) => ({ ...current, [field]: validateApplication(application).errors[field] })); }} /></label>{error(field)}
    </div>)}
    {step === 2 && <>
      <label>In a few words, describe how you would like MSTRY to assist you.
        <textarea {...attributes("objectives")} required rows={4} maxLength={750} value={application.objectives} onChange={(e) => set("objectives", e.target.value)} />
      </label>{error("objectives")}
      <details id="application-privacy"><summary>Application privacy notice</summary>
        <p><Link href="/legal/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy (opens in a new tab)</Link></p>
        <p>MSTRY Management uses your contact details and brief objective to consider your application and respond. Your submission is sent to our company inbox for manual review. Do not submit identity documents, banking information or confidential financial or legal material.</p>
      </details>
      <label className={styles.choice}><input {...attributes("privacy")} required type="checkbox" checked={application.privacy}
        onChange={(e) => set("privacy", e.target.checked)} />I acknowledge the application privacy notice.</label>{error("privacy")}
    </>}
    <input className={styles.trap} aria-hidden="true" autoComplete="off" tabIndex={-1} ref={trap} />
    {problem && <p className={styles.error} role="alert">{problem}</p>}
    <div className={styles.actions}>
      {step > 0 && <button className={styles.secondary} type="button" disabled={submitting} onClick={() => move(step - 1)}>Back</button>}
      <button className={styles.primary} type="submit" disabled={!hydrated || submitting}>{submitting ? "Submitting…" : step < 2 ? "Continue" : "Submit Application"}</button>
    </div>
  </form>;
}
