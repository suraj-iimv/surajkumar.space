import { generatePageMetadata } from "@/lib/metadata";
import LabPageClient from "./LabPageClient";

export const metadata = generatePageMetadata({
  title: "Lab",
  description:
    "Early prototypes and small experiments.",
});

export default function LabPage() {
  return <LabPageClient />;
}
