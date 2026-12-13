import { siteConfig } from "@/config/site";

export const feesHtml = "/documents/mstry-standard-schedule-of-fees-2027";
export const feesPdf = feesHtml + ".pdf";

export const legalDocuments = {
  privacy: { title: "Privacy Policy", sections: [
    ["Who is responsible", `MSTRY Management, ${siteConfig.businessAddress}, operates this website and is the data controller for website enquiries, applications and bookings. You can write to us at this address or use the email below.`],
    ["Visiting the website", "When you visit MSTRY Management, our hosting provider, Vercel, handles your request. Technical information such as your IP address and the pages requested helps deliver the site and prevent abuse."],
    ["Enquiries and applications", "We use the contact details and information you provide to reply, consider an application or arrange a call. We need enough information to identify your request and respond. Applications are reviewed by people. Please do not send identity documents, passwords, bank details or confidential client material."],
    ["Email and appointments", "Messages may be sent through Resend to MSTRY mailboxes. Booking a call creates a separate record in Redis, including your contact details, selected time and any note. Email correspondence and appointment records are stored separately. If Zoom is used, the meeting request includes the time and a general agenda, not your note. Adding a meeting to an external calendar shares event details with that provider."],
    ["Preventing abuse", "To limit repeated submissions, the website counts attempts over a ten-minute window. It uses a temporary code derived from the form address and your IP address rather than keeping the IP address in the counter."],
    ["Why we use this information", "Our legitimate interests are to operate and secure the website, prevent abuse and respond to business enquiries. When you ask us to take steps necessary to enter into a contract with you, we process the information needed for those steps. You can object to processing based on legitimate interests."],
    ["Keeping your information", "The need to keep correspondence and booking details depends on whether your request, appointment or follow-up is still open, whether a dispute remains unresolved and whether a legal record-keeping duty applies. Booking records do not expire automatically when a call ends. To request deletion of correspondence or appointment records, contact us with the date of your enquiry or appointment."],
    ["International processing", "Our providers may process data outside the UK. Resend stores email data in the United States. For transfers not covered by UK adequacy regulations, provider terms include safeguards such as standard contractual clauses with the UK Addendum. Contact us to request a copy of the safeguards relevant to your information."],
    ["Your rights", "Depending on the applicable law, you may ask to access, correct, erase, restrict or transfer your information, object to its use or withdraw consent where it applies. Acknowledging this policy is not consent to marketing."],
    ["Questions and complaints", "Use the email below to raise a concern, exercise your rights or report a security issue. Identify the request or page involved without including sensitive records. You may also complain to the relevant data protection authority."]
  ] },
  "website-terms": { title: "Website Terms of Use", sections: [
    ["Using the site", "Use this website lawfully. Do not interfere with security, attempt to access restricted areas or submit false information. Only share another person’s details if you have authority to do so."],
    ["Enquiries and fees", "An application or appointment does not guarantee acceptance or authorise work. A written agreement sets the scope, fees and responsibilities for an engagement. The 2027 schedule lists minimum fees in USD from 1 January 2027. Confirm the total, including applicable taxes and expenses, before agreeing to work."],
    ["Client communications", "Online sign-in and document exchange are not available on this website. Existing clients should use the channels agreed with their representative. Verify unexpected requests for information before responding."],
    ["External services and rights", "External websites have their own terms and privacy policies. Nothing here replaces an existing engagement agreement or limits rights or liability that cannot lawfully be limited."]
  ] },
  cookies: { title: "Cookie Policy", sections: [
    ["Cookies and tracking", "The public website does not set optional advertising or analytics cookies or load tracking pixels. There are no optional cookie categories to switch on or off."],
    ["Browser features", "The site reads your device’s reduced-motion preference when displaying the landscape film. Form entries and menu selections are held on the page while you use it. Web servers may record technical requests even when cookies are blocked."],
    ["Your choices", "Your browser’s privacy settings let you view, block or clear stored website data. If you follow an external link, that provider’s own cookie policy applies."]
  ] },
  disclaimer: { title: "Legal Disclaimer", sections: [
    ["General information", "This website provides general information, not financial, investment, legal or tax advice. It does not offer an investment product, recommend a transaction or promise a particular outcome."],
    ["Professional scope", "Capital & Assets describes commercial assessment, coordination and oversight. It does not offer discretionary investment management, brokerage, custody, regulated capital raising or licensed financial advice."],
    ["International work", "Service availability depends on the mandate and local requirements. References to international work do not imply regulatory permission in any jurisdiction. Where specialist advice is needed, consult a suitably qualified professional."]
  ] },
  accessibility: { title: "Accessibility Statement", sections: [
    ["Accessibility approach", "We use WCAG 2.2 Level AA as a testing benchmark. This is not a claim of full conformance. You can skip to the main content, navigate by keyboard and use the Escape key to close navigation menus."],
    ["Documents and motion", "The original fee PDF is untagged. The HTML schedule provides the same information with table headings and linked notes. The cinematic landscape on the homepage can be paused and supports reduced motion. Contact us if you need another format."],
    ["Reporting a barrier", "Tell us which page or document you were using and what prevented access. Sharing your browser or assistive technology is optional. Do not include medical or other sensitive personal information."]
  ] },
  "intellectual-property": { title: "Intellectual Property and Copyright Notice", sections: [
    ["Website materials", "Rights in text, branding, film, graphics and software remain with their respective rights holders. The architectural studies and mountain film use AI-generated imagery for illustration. They do not represent ownership of property, investments or client assets."],
    ["Reuse and enquiries", "Except where permitted by law or an applicable licence, obtain permission from the rights holder before reproducing or distributing material. For a rights enquiry, identify the page, the material and your interest in it."]
  ] }
} as const;
