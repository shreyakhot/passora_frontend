import React from "react";
import { ChevronRight } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
  answerHtml?: string;
}

interface FaqAccordionProps {
  faqs: FaqItem[];
  title?: string;
}

export default function FaqAccordion({ faqs, title }: FaqAccordionProps) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="mt-14 border-t border-ink-200 pt-12" id="faq" aria-label="Frequently Asked Questions">
      <div className="mb-8">
        <span className="eyebrow">FAQ</span>
        <h2 className="mt-3 text-2xl text-ink-950 sm:text-3xl">
          Frequently asked questions
        </h2>
        <p className="mt-2 text-sm text-ink-700 sm:text-base">
          Everything you need to know about {title || "passport photo"} requirements and specifications.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <details
            key={index}
            className="group overflow-hidden rounded-xl border border-ink-200 bg-white [&_summary::-webkit-details-marker]:hidden"
            open={index === 0}
          >
            <summary className="flex cursor-pointer select-none items-center justify-between gap-4 rounded-xl p-5 text-left text-base font-semibold text-ink-950 transition-colors hover:text-brand-700 focus-ring sm:text-lg">
              <span className="leading-snug">{faq.question}</span>
              <ChevronRight
                className="h-5 w-5 shrink-0 text-ink-700 transition-transform group-open:rotate-90"
                aria-hidden="true"
              />
            </summary>
            <div className="border-t border-ink-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
              {faq.answerHtml ? (
                <div
                  className="[&_a]:font-semibold [&_a]:text-brand-700 [&_a]:underline [&_a:hover]:text-brand-800 [&_li]:my-1 [&_p]:my-1.5 [&_ul]:list-disc [&_ul]:pl-5"
                  dangerouslySetInnerHTML={{ __html: faq.answerHtml }}
                />
              ) : (
                <p className="my-1.5">{faq.answer}</p>
              )}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
