import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Upload,
  Shield,
  Printer,
  Zap,
  Lock,
  Globe,
  ArrowRight,
  Crop,
  RefreshCw,
  BookOpenCheck,
  Users,
  AlertCircle,
  Baby,
  FileText,
  Check,
  CheckCircle,
  ChevronRight,
  UserCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PhotoMakerStudio from "@/components/PhotoMakerStudio";
import OfficialPhotoNotice from "@/components/OfficialPhotoNotice";
import { LOGO_URL, SITE_DISCLAIMER, SITE_NAME, SITE_URL } from "@/lib/site";
import { PRICING, getPlanPricing } from "@/lib/config/pricing";
import { COUNTRY_COUNT, countryFlag, getCountryByCode } from "@/config/countries";

const standardPlan = getPlanPricing("standard");
const expertPlan = getPlanPricing("expert_edit");

const PAGE_TITLE = "Passport & Visa Photo Online for 50+ Countries";
const PAGE_DESCRIPTION = `Make passport and visa photos online for the US, UK, Canada, India, the Schengen Area and 50+ countries. Upload a phone photo, get it sized and checked, and download for ${standardPlan.amountFormatted}.`;
const OG_DESCRIPTION =
  "Turn a phone photo into a passport or visa photo for 50+ countries. Sized and checked against published photo rules, ready to upload or print.";

/** Pixel size for a country from config, e.g. "600×600", so copy never drifts from the spec. */
function pixelSize(code: string): string {
  return getCountryByCode(code)?.dimensions.replace("x", "×") ?? "";
}

export const metadata: Metadata = {
  title: {
    absolute: `${PAGE_TITLE} | ${SITE_NAME}`,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title: `${PAGE_TITLE} — ${SITE_NAME}`,
    description: OG_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: LOGO_URL,
        width: 640,
        height: 640,
        alt: `${SITE_NAME} — passport and visa photo maker`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${PAGE_TITLE} — ${SITE_NAME}`,
    description: OG_DESCRIPTION,
    images: [LOGO_URL],
  },
};

const SHOWCASE_COUNTRY_CODES = ["US", "GB", "CA", "AU", "IN", "EU", "DE", "FR", "AE", "SG", "NZ", "JP"];
const showcaseCountries = SHOWCASE_COUNTRY_CODES.map((code) => getCountryByCode(code)).filter(
  (c): c is NonNullable<typeof c> => Boolean(c)
);

const heroStats = [
  { value: `${COUNTRY_COUNT}+`, label: "countries & regions" },
  { value: "~10s", label: "to process a photo" },
  { value: standardPlan.amountFormatted, label: "one-off, no subscription" },
];

const steps = [
  {
    icon: Globe,
    step: 1,
    title: "Select Your Country",
    description:
      "Pick the US, UK, Canada, Australia, India, the Schengen Area, or one of 50+ countries. We load the photo size for that passport or visa automatically.",
  },
  {
    icon: Crop,
    step: 2,
    title: "Upload and Auto-Crop",
    description:
      "Upload any digital photo for your passport application. Our passport picture cropping tool centres your face, straightens your head position, and resizes the image to the exact pixel dimensions required.",
  },
  {
    icon: Zap,
    step: 3,
    title: "Preview and Download",
    description:
      "In under 10 seconds you get a digital photo plus a print-ready 6×4″ sheet, ready to upload or take to a photo shop for professional printing.",
  },
];

const features = [
  {
    icon: Globe,
    title: "50+ Global Passport Formats",
    description: `Create a passport picture online for the US (${pixelSize("US")}), UK (${pixelSize("GB")}), Australia (${pixelSize("AU")}), Schengen Area (${pixelSize("EU")}), and dozens more country formats.`,
  },
  {
    icon: Crop,
    title: "Passport Picture Cropping Tool",
    description:
      "Our built-in cropping tool detects your face and eye line, then aligns and trims your photo to match strict head-size and centring rules automatically.",
  },
  {
    icon: Shield,
    title: "Biometric AI Verification",
    description:
      "Every upload is checked for head height, eye position, background colour, and lighting, so you can fix problems before you submit your application.",
  },
  {
    icon: RefreshCw,
    title: "Built for Passport Renewal",
    description:
      "Renewing a passport or visa? Generate a fresh digital photo for passport renewal that meets the same rules as a first-time application, without a studio visit.",
  },
  {
    icon: Printer,
    title: "Print Passport Photo Online",
    description:
      "Download a high-resolution file, then take the ready-made 6×4″ sheet to a pharmacy or photo shop. Many passport offices require prints on professional-quality photo paper, so check your country's rules before printing.",
  },
  {
    icon: Lock,
    title: "Instant Download & Complete Privacy",
    description:
      "No subscriptions, instant high-resolution download, and no watermark. Create compliant photos for the whole family safely and securely.",
  },
];

const standardBenefits = [
  "Official photo dimensions for 50+ countries",
  "Automatic passport picture cropping and resizing",
  "Smart in-browser compression to ≤ 3 MB",
  "High-resolution single digital passport photo",
  "Standard 6×4″ (10×15 cm) multi-photo print sheet",
  "Instant download with no registration or subscriptions needed",
];

const expertBenefits = [
  "Everything in the Standard photo",
  "Manual review of your photo by a person",
  "Hand fixes for shadows, tilt, glare and background",
  "Updated photo delivered to your email",
];

const trustPoints = [
  {
    icon: Users,
    title: "Built Around Real Applications",
    description:
      "Head size, spacing, and background checks are tuned to the published photo specifications for US, UK, Canadian, Indian, Schengen and other passport and visa applications.",
  },
  {
    icon: BookOpenCheck,
    title: "Rules Sourced From Official Guidance",
    description:
      "Every country profile is based on published government passport office and visa authority specifications, and we review them when an issuing authority updates its rules.",
  },
  {
    icon: Shield,
    title: "Automated Compliance Checks",
    description:
      "Each photo runs through automated biometric checks before download, so you can see exactly why a photo passes or fails instead of guessing.",
  },
  {
    icon: Lock,
    title: "Your Photo Stays Private",
    description:
      "Photos are processed for your session only and are never sold, shared, or used to train other tools. You control the download, start to finish.",
  },
];

const qualityRules = [
  "clear and in focus",
  "in colour",
  "not retouched or filtered to change your appearance",
  "the pixel size your country requires",
  "within the file-size limits of the service you are uploading to",
];

const showRules = [
  "contain no other objects or people",
  "be taken against a plain background in the colour your country requires (usually white or light-coloured)",
  "be in clear contrast to the background",
  "not have ‘red eye’",
];

const poseRules = [
  "be facing forwards and looking straight at the camera",
  "have a plain expression and your mouth closed",
  "have your eyes open and visible",
  "not have hair in front of your eyes",
  "not have a head covering (unless it’s for religious or medical reasons)",
  "not have anything covering your face",
  "not have any shadows on your face or behind you",
];

const childRules = [
  "Children must be on their own in the picture. Babies must not be holding toys or using pacifiers (dummies).",
  "Many countries relax the expression and eye-line rules for young children. Check the age limits that apply in your country.",
  "Some countries allow babies to have their eyes closed. If you support their head with your hand, your hand must not be visible in the photo.",
  "For a baby, an easy option is to lay them on a plain white or light-coloured sheet and take the photo from above.",
];

const faqs = [
  {
    question: "How do I make a passport photo online?",
    answer:
      "Ask someone to take a photo of you facing a window, in front of a plain light-coloured wall. Choose your country, upload the photo, and the tool sizes it and checks it against that country's published photo rules in about 10 seconds. You get a digital photo plus a 6×4″ print sheet for paper forms.",
  },
  {
    question: "Can I take my passport photo on my phone?",
    answer:
      "Yes, for most countries. Ask someone to take the photo for you rather than taking a selfie, and include your head, shoulders and upper body so the tool has room to crop. Some passport offices and online application services have their own upload rules, so check with your issuing authority before you apply.",
  },
  {
    question: "What size is a passport photo?",
    answer:
      "It depends on the country. For example, US passport photos are 2×2 inches (51×51 mm), the UK and Schengen Area use 35×45 mm, and Canada uses 50×70 mm. When you choose a country, the tool loads the pixel dimensions for that document automatically.",
  },
  {
    question: "Can I use this for a passport renewal photo?",
    answer:
      "Yes. Most passport offices require a new, recent photo for every renewal, even if your appearance has not changed. Our tool creates a fresh digital photo for passport renewal that meets the same rules as a first-time application. Check how recent your country requires the photo to be.",
  },
  {
    question: "How does the passport picture cropping tool work?",
    answer:
      "The cropping tool detects your face, eyes, and shoulders, then aligns your head to the correct height and position before trimming the image to your chosen country's exact dimensions, so nothing is cropped by hand.",
  },
  {
    question: "How do I get my passport photo printed?",
    answer:
      "Download the print-ready 6×4″ sheet and take it to a pharmacy or photo shop, or upload it to an online print service. Many countries require printed photos to be in colour, on professional-quality photo paper, with no border, so confirm the print rules with your issuing authority.",
  },
  {
    question: "Which countries do you support?",
    answer: `${SITE_NAME} supports ${COUNTRY_COUNT} countries and regions, including the US, UK, Canada, Australia, India and the Schengen Area, for passport and visa photos.`,
  },
  {
    question: `Is ${SITE_NAME} an official government service?`,
    answer: `No. ${SITE_DISCLAIMER} We size and check your photo against published rules, but your issuing authority makes the final decision on whether a photo is accepted.`,
  },
  {
    question: "What file formats can I upload?",
    answer:
      "JPEG, PNG, and WebP files up to 20 MB are accepted, including high-resolution photos straight from a modern smartphone camera.",
  },
  {
    question: "How long does processing take?",
    answer:
      "Around 10 seconds. The tool checks eye level, face centring, and background uniformity before producing your high-resolution digital photo and printable sheet.",
  },
];

function SectionHeader({
  eyebrow,
  title,
  description,
  neutral = false,
  id,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  neutral?: boolean;
  id?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className={`eyebrow ${neutral ? "eyebrow-neutral" : ""}`}>{eyebrow}</span>
      <h2 id={id} className="display-2 mt-3 text-ink-950">
        {title}
      </h2>
      {description && <p className="lead mt-3">{description}</p>}
    </div>
  );
}

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

function PlanItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd
        siteUrl={SITE_URL}
        siteName={SITE_NAME}
        price={standardPlan.amount.toFixed(2)}
        priceCurrency={PRICING.currency}
        faqItems={faqs}
        pageUrl={`${SITE_URL}/`}
        pageName={PAGE_TITLE}
        pageDescription={PAGE_DESCRIPTION}
      />

      <Navbar ctaText="Upload Photo" ctaHref="#studio" />

      <main className="flex-1 bg-white text-ink-950" id="main-content">
        {/* ================================================================
            1. HERO
           ================================================================ */}
        <section
          className="border-b border-ink-200"
          id="hero"
          aria-label="Introduction and photo maker overview"
        >
          <div className="container-narrow py-10 sm:py-16 lg:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Copy */}
              <div className="max-w-2xl lg:col-span-7">
                <Link
                  href="#studio"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-bold tracking-wide text-brand-800 transition-colors hover:border-brand-400 focus-ring"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
                  Passport &amp; visa photos for 50+ countries
                </Link>

                <h1 className="display-1 mt-5 text-ink-950">
                  Passport &amp; Visa Photos <span className="marker">Online</span>, in seconds.
                </h1>

                <p className="lead mt-4 max-w-xl">
                  Take a photo on your phone, upload it, and get a passport or visa photo sized and checked against
                  your country&apos;s published photo rules in under 10 seconds. Use it for an online application, or
                  print it for a paper form, for new applications and renewals.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href="#studio" className="btn-brand btn-lg">
                    Create My Passport Photo
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#how-it-works" className="btn-outline-brand btn-lg">
                    See how it works
                  </a>
                </div>

                <dl className="mt-7 flex flex-wrap gap-2.5">
                  {heroStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="inline-flex items-baseline gap-1.5 rounded-lg border border-ink-200 bg-ink-100 px-3 py-2 text-xs text-ink-800"
                    >
                      <dt className="order-2 font-medium">{stat.label}</dt>
                      <dd className="order-1 font-bold text-ink-950">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Product visual */}
              <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                  <Image
                    src="/images/digital-passport-photo_example.webp"
                    alt="Example passport photo with a plain light grey background"
                    fill
                    priority
                    sizes="(max-width: 1024px) 384px, 448px"
                    className="object-cover"
                  />
                </div>
                <ul className="m-0 mt-4 flex list-none flex-wrap justify-center gap-x-5 gap-y-2 p-0 text-xs font-semibold text-ink-700 sm:text-sm">
                  {["Background replaced", "Face centred", "Head size checked"].map((label) => (
                    <li key={label} className="flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-brand-600" aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Country strip */}
            <div className="mt-10 flex flex-col items-center gap-3 border-t border-ink-200 pt-6 sm:mt-14 lg:flex-row lg:items-start lg:gap-5">
              <p className="shrink-0 text-xs font-bold uppercase tracking-wider text-ink-700 lg:pt-2">Sized for:</p>
              <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-2 p-0 lg:justify-start">
                {showcaseCountries.map((c) => (
                  <li
                    key={c.country_code}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-ink-200 bg-ink-100 px-3 py-1.5 text-xs font-semibold text-ink-800"
                  >
                    <span aria-hidden="true">{countryFlag(c.country_code)}</span>
                    {c.country_name}
                  </li>
                ))}
                <li className="inline-flex items-center rounded-lg border border-brand-200 bg-brand-100 px-3 py-1.5 text-xs font-bold text-brand-800">
                  +{Math.max(COUNTRY_COUNT - showcaseCountries.length, 0)} more
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================================================================
            2. PHOTO STUDIO
           ================================================================ */}
        <section className="border-b border-ink-200 bg-ink-50 py-10 sm:py-16" id="studio" aria-labelledby="studio-heading">
          <div className="container-narrow">
            <div className="mx-auto max-w-4xl">
              <div className="mx-auto mb-7 max-w-2xl text-center">
                <h2 id="studio-heading" className="display-2 text-ink-950">
                  Create your passport or visa photo
                </h2>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-700">
                  Upload a recent photo and we will size it and check it against the photo rules for your country.
                  Check the country matches the passport or visa you are applying for.
                </p>
              </div>
              <PhotoMakerStudio defaultDocumentType="passport" />
              <ul className="m-0 mt-5 flex list-none flex-col gap-2 p-0 text-sm font-medium text-ink-800 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
                <CheckItem>Preview the finished photo before you pay</CheckItem>
                <CheckItem>Digital file plus a 6×4″ print sheet</CheckItem>
                <CheckItem>Your upload is used only to make your photo</CheckItem>
              </ul>
              <OfficialPhotoNotice className="mt-5" />
            </div>
          </div>
        </section>

        {/* ================================================================
            3. HOW IT WORKS
           ================================================================ */}
        <section className="border-b border-ink-200 bg-ink-50 section-padding" id="how-it-works" aria-labelledby="how-heading">
          <div className="container-narrow">
            <SectionHeader
              id="how-heading"
              eyebrow="3 simple steps"
              title="How to Make a Passport Photo Online"
              description="Three steps take you from a regular phone photo to a correctly sized, checked passport or visa photo for 50+ countries."
            />

            <ol className="m-0 mt-12 grid list-none gap-6 p-0 sm:mt-16 md:grid-cols-3 lg:gap-8">
              {steps.map(({ icon: Icon, step, title, description }) => (
                <li key={step} className="surface surface-hover p-6 sm:p-8">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="icon-tile h-12 w-12" aria-hidden="true">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="rounded-md bg-ink-100 px-2.5 py-1 font-mono text-xs font-bold text-ink-800" aria-hidden="true">
                      Step 0{step}
                    </span>
                  </div>
                  <h3 className="text-xl text-ink-950 sm:text-2xl">
                    <span className="sr-only">Step {step}: </span>
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{description}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 text-center sm:mt-12">
              <a href="#studio" className="btn-brand btn-lg w-full sm:w-auto">
                <Upload className="h-5 w-5" aria-hidden="true" />
                Upload &amp; Create Photo Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* ================================================================
            4. FEATURES
           ================================================================ */}
        <section className="border-b border-ink-200 section-padding" id="features" aria-labelledby="features-heading">
          <div className="container-narrow">
            <SectionHeader
              id="features-heading"
              neutral
              eyebrow="Engineered for acceptance"
              title="Everything You Need From a Passport Photo Maker"
              description="Create, crop, verify, and print biometric passport photos from any device, for a first application or a renewal."
            />

            <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, description }) => (
                <div key={title} className="surface surface-hover p-6 sm:p-7">
                  <span className="icon-tile" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-xl text-ink-950 sm:text-2xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{description}</p>
                </div>
              ))}
            </div>

            <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-2.5 p-0 sm:grid-cols-3 lg:grid-cols-6" aria-label="Example photo sizes">
              {showcaseCountries.slice(0, 6).map((c) => (
                <li
                  key={c.country_code}
                  className="flex items-center justify-between gap-2 rounded-lg border border-ink-200 bg-ink-50 px-3 py-2"
                >
                  <span className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-ink-900">
                    <span aria-hidden="true">{countryFlag(c.country_code)}</span>
                    <span className="truncate">{c.country_code}</span>
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-ink-700">{pixelSize(c.country_code)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================================================================
            5. TRUST
           ================================================================ */}
        <section className="border-b border-ink-200 bg-ink-50 section-padding" id="trust" aria-labelledby="trust-heading">
          <div className="container-narrow">
            <SectionHeader
              id="trust-heading"
              neutral
              eyebrow={`Why trust ${SITE_NAME}`}
              title="Photo Rules You Can Verify, Not Just Trust"
              description={`${SITE_NAME} is built around published passport and visa photo specifications, and we keep every country profile under review. We are independent and not affiliated with any government.`}
            />

            <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:mt-16 sm:grid-cols-2">
              {trustPoints.map(({ icon: Icon, title, description }) => (
                <div key={title} className="surface rounded-xl p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="icon-tile h-10 w-10" aria-hidden="true">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg text-ink-950 sm:text-xl">{title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-700">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            6. PHOTO RULES
           ================================================================ */}
        <section className="border-b border-ink-200 section-padding" id="photo-rules" aria-labelledby="rules-heading">
          <div className="container-narrow">
            <SectionHeader
              id="rules-heading"
              eyebrow="Common photo rules"
              title="Rules & Guidance for Digital Passport Photos"
              description="Most countries follow similar biometric photo standards. These are the common rules for online applications, phone photos, and child photos. Always confirm the exact requirements with your country's issuing authority."
            />

            <div className="mx-auto mt-12 max-w-4xl space-y-6 sm:mt-16">
              {/* Digital photos overview */}
              <div className="surface p-6 sm:p-8">
                <h3 className="flex items-center gap-2.5 text-xl text-ink-950 sm:text-2xl">
                  <FileText className="h-6 w-6 shrink-0 text-brand-600" aria-hidden="true" />
                  Digital photos
                </h3>
                <p className="mt-3 text-sm font-medium text-ink-800 sm:text-base">
                  Many countries accept or require a digital photo when you apply for a passport or visa online.
                </p>
                <ul className="m-0 mt-5 list-none space-y-3 p-0 text-sm text-ink-700 sm:text-base">
                  <CheckItem>
                    Most passport offices ask for a new photo when you get a new passport, even if your appearance has
                    not changed.
                  </CheckItem>
                  <CheckItem>Your photo must be recent. Check how recently your country requires it to have been taken.</CheckItem>
                </ul>
                <p className="mt-3 flex items-start gap-2.5 text-sm font-semibold text-amber-950 sm:text-base">
                  <AlertCircle className="mt-1 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  Your application may be delayed or refused if your photos do not meet the rules.
                </p>
                <p className="mt-5 border-t border-ink-100 pt-4 text-sm text-ink-800">
                  If a disability or medical condition makes these rules hard to meet, contact the authority that
                  issues your document. Many offer help or exceptions.
                </p>
              </div>

              {/* Quality + what it must show */}
              <div className="surface p-6 sm:p-8">
                <h3 className="flex items-center gap-2.5 text-xl text-ink-950 sm:text-2xl">
                  <Shield className="h-6 w-6 shrink-0 text-brand-600" aria-hidden="true" />
                  Rules for digital photos
                </h3>

                <h4 className="mt-6 text-base font-bold text-ink-950 sm:text-lg">The quality of your digital photo</h4>
                <p className="mt-1 text-sm text-ink-700">Your photo must be:</p>
                <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
                  {qualityRules.map((rule) => (
                    <li
                      key={rule}
                      className="flex items-start gap-2 rounded-lg border border-ink-200 bg-ink-50 px-3.5 py-2.5 text-sm text-ink-800 sm:last:odd:col-span-2"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                      {rule}
                    </li>
                  ))}
                </ul>

                <h4 className="mt-6 border-t border-ink-100 pt-6 text-base font-bold text-ink-950 sm:text-lg">What your digital photo must show</h4>
                <p className="mt-1 text-sm text-ink-700">The digital photo must:</p>
                <ul className="m-0 mt-3 list-none space-y-2.5 p-0 text-sm text-ink-700 sm:text-base">
                  {showRules.map((rule) => (
                    <CheckItem key={rule}>{rule}</CheckItem>
                  ))}
                </ul>

                <p className="mt-6 rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm font-medium text-brand-900">
                  If you’re using a photo taken on your own device, include your head, shoulders and upper body. Do not
                  crop your photo - it will be done for you. Choose your country in our{" "}
                  <Link
                    href="/passport-size-photo-maker"
                    className="font-bold text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-2 hover:text-brand-800"
                  >
                    passport size photo maker
                  </Link>{" "}
                  and it applies that country’s photo size automatically.
                </p>
              </div>

              {/* Pose */}
              <div className="surface p-6 sm:p-8">
                <h3 className="flex items-center gap-2.5 text-xl text-ink-950 sm:text-2xl">
                  <UserCheck className="h-6 w-6 shrink-0 text-brand-600" aria-hidden="true" />
                  In your photo you must
                </h3>
                <ul className="m-0 mt-5 grid list-none gap-3 p-0 text-sm text-ink-700 sm:grid-cols-2 sm:text-base">
                  {poseRules.map((rule) => (
                    <CheckItem key={rule}>{rule}</CheckItem>
                  ))}
                </ul>
                <div className="mt-6 rounded-xl border border-ink-200 bg-ink-50 p-4 text-sm text-ink-800">
                  <strong className="text-ink-950">Glasses:</strong> Many countries do not allow glasses in passport
                  photos, so remove them unless your country permits them. Where glasses are allowed, they cannot be
                  sunglasses or tinted glasses, and you must make sure your eyes are not covered by the frames or any
                  glare, reflection or shadow.
                </div>
              </div>

              {/* Babies & children */}
              <div className="surface p-6 sm:p-8">
                <h3 className="flex items-center gap-2.5 text-xl text-ink-950 sm:text-2xl">
                  <Baby className="h-6 w-6 shrink-0 text-brand-600" aria-hidden="true" />
                  Photos of babies and children
                </h3>
                <ul className="m-0 mt-5 list-none space-y-3 p-0 text-sm text-ink-700 sm:text-base">
                  {childRules.map((rule) => (
                    <CheckItem key={rule}>{rule}</CheckItem>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            7. PRICING
           ================================================================ */}
        <section className="border-b border-ink-200 section-padding" id="pricing" aria-labelledby="pricing-heading">
          <div className="container-narrow">
            <SectionHeader
              id="pricing-heading"
              eyebrow="Transparent pricing"
              title="Passport Photo Maker Package"
              description="One-off payment for your complete digital photo and printable sheet. See your photo first, pay only if you like it."
            />

            <div className="mx-auto mt-12 grid max-w-4xl items-stretch gap-6 md:grid-cols-2">
              {/* Standard */}
              <div className="flex flex-col rounded-2xl border-2 border-brand-600 bg-white p-6 sm:p-8">
                <div className="border-b border-ink-200 pb-6 text-center">
                  <span className="inline-block rounded-md bg-brand-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-800">
                    Most popular
                  </span>
                  <h3 className="mt-3 text-lg text-ink-950">{standardPlan.title}</h3>
                  <p className="mt-2 flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-extrabold tracking-tight text-ink-950">{standardPlan.amountFormatted}</span>
                    <span className="text-base font-medium text-ink-700">/photo</span>
                  </p>
                  <p className="mt-2 text-sm text-ink-700">Ready-to-submit digital photo and 6×4″ printable sheet</p>
                </div>
                <ul className="m-0 list-none space-y-3 p-0 py-6 text-sm text-ink-800">
                  {standardBenefits.map((benefit) => (
                    <PlanItem key={benefit}>{benefit}</PlanItem>
                  ))}
                </ul>
                <a href="#studio" className="btn-brand btn-lg mt-auto w-full">
                  Create Your Passport Photo Now
                </a>
              </div>

              {/* Expert */}
              <div className="flex flex-col rounded-2xl border-2 border-ink-200 bg-white p-6 sm:p-8">
                <div className="border-b border-ink-200 pb-6 text-center">
                  <span className="inline-block rounded-md bg-ink-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink-800">
                    Expert review
                  </span>
                  <h3 className="mt-3 text-lg text-ink-950">{expertPlan.title}</h3>
                  <p className="mt-2 flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-extrabold tracking-tight text-ink-950">{expertPlan.amountFormatted}</span>
                    <span className="text-base font-medium text-ink-700">/photo</span>
                  </p>
                  <p className="mt-2 text-sm text-ink-700">Your photo, plus a careful check by a person</p>
                </div>
                <ul className="m-0 list-none space-y-3 p-0 py-6 text-sm text-ink-800">
                  {expertBenefits.map((benefit) => (
                    <PlanItem key={benefit}>{benefit}</PlanItem>
                  ))}
                </ul>
                <p className="mb-6 mt-auto text-xs text-ink-600">Choose Expert Edit on the preview page after your photo is processed.</p>
                <a href="#studio" className="btn-outline-brand btn-lg w-full">
                  Start with my photo
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            8. FAQ
           ================================================================ */}
        <section className="bg-ink-50 section-padding" id="faq" aria-labelledby="faq-heading">
          <div className="container-narrow">
            <SectionHeader
              id="faq-heading"
              neutral
              eyebrow="Got questions?"
              title="Frequently Asked Questions"
              description="Common questions about country rules, renewals, cropping, and printing."
            />

            <div className="mx-auto mt-12 max-w-3xl space-y-3 sm:mt-16">
              {faqs.map(({ question, answer }, index) => (
                <details
                  key={index}
                  className="group overflow-hidden rounded-xl border border-ink-200 bg-white [&_summary::-webkit-details-marker]:hidden"
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer select-none items-center justify-between gap-4 rounded-xl p-5 text-base font-semibold text-ink-950 transition-colors hover:text-brand-700 focus-ring sm:text-lg">
                    <span>{question}</span>
                    <ChevronRight
                      className="h-5 w-5 shrink-0 text-ink-700 transition-transform group-open:rotate-90"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="border-t border-ink-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                    {answer}
                  </div>
                </details>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link href="/contact-us" className="btn-outline-brand">
                Still stuck? Contact us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
