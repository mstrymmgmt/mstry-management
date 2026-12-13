import type { Metadata } from "next";
import { EditorialProse, EditorialSection } from "@/components/institutional/editorial";
import institutional from "@/components/institutional/institutional.module.css";
import { FeeSchedule } from "@/institutional/fees-2027";
import { feesHtml, feesPdf } from "@/institutional/legal";

export const metadata: Metadata = {
  title: "Standard Schedule of Fees 2027",
  description: "MSTRY professional fees and engagement terms, effective 1 January 2027.",
  alternates: { canonical: feesHtml }
};

export default function FeesPage() {
  return <EditorialSection id="fees-2027">
    <p className={institutional.kicker}>2027 fee schedule</p>
    <h1 className={institutional.sectionTitle}>Standard Schedule of Fees</h1>
    <EditorialProse>
      <p><a href={feesPdf}>View approved PDF (4 pages)</a> · <a href={feesPdf} download>Download PDF</a></p>
      <FeeSchedule />
    </EditorialProse>
  </EditorialSection>;
}
