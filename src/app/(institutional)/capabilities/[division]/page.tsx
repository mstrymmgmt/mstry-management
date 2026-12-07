import { notFound } from "next/navigation";
import { isDivision } from "@/institutional/capabilities";
import { Practice } from "@/institutional/practice";
import { serviceScope } from "@/institutional/services";
type Props = { params: Promise<{ division: string }> };
export async function generateMetadata({ params }: Props) {
  const { division } = await params;
  return isDivision(division) ? { title: serviceScope[division].name, description: serviceScope[division].intro
    , alternates: { canonical: "https://www.themstry.com/capabilities/" + division } } : {};
}
export default async function Page({ params }: Props) {
  const { division } = await params;
  if (!isDivision(division)) notFound();
  return <Practice slug={division} />;
}
