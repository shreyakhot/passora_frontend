import { Info } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

export interface OfficialPhotoNoticeProps {
  /** Country or area the photo is for, e.g. "Canada". Omit for a general notice. */
  countryName?: string;
  className?: string;
}

/**
 * Reminder shown beside the photo maker: rules vary by country and application
 * route, so applicants should confirm them with the issuing authority.
 */
export default function OfficialPhotoNotice({
  countryName,
  className = "",
}: OfficialPhotoNoticeProps) {
  const authority = countryName
    ? `the ${countryName} authority that issues your document`
    : "the authority that issues your document";

  return (
    <aside
      className={`rounded-xl border border-ink-200 bg-white p-4 text-xs leading-relaxed text-ink-800 sm:text-sm ${className}`}
      aria-label="Official photo guidance"
    >
      <p className="mb-2 flex items-center gap-2 font-semibold text-ink-950">
        <Info className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
        Before you apply
      </p>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong className="text-ink-900">Online applications:</strong> some services ask for an uncropped photo of
          your head, shoulders and upper body and crop it themselves. Follow the upload instructions on the official
          application site.
        </li>
        <li>
          <strong className="text-ink-900">Paper forms:</strong> you usually need identical printed photos at the exact
          size, printed to a professional standard on photographic paper.
        </li>
      </ul>
      <p className="mt-2 text-ink-600">
        Photo rules change and can differ between online, paper, embassy and visa applications. Always check the current
        requirements with {authority}. {SITE_NAME} is independent and not affiliated with any government, passport
        office, embassy or consulate.
      </p>
    </aside>
  );
}
