import type { Metadata } from "next";
import Text from "@/src/components/text/Text";

export const metadata: Metadata = {
  title: "Privacy Policy | Skateboarding Slovenija",
};

const CONTACT_EMAIL = "Skateslovenija25@gmail.com";
const EFFECTIVE_DATE = "January 1, 2026"; // set this to your real date

const COLLECTED = [
  {
    label: "Personal information:",
    text: "Name, email, and other information you provide.",
  },
  {
    label: "Usage information:",
    text: "How you use our app, pages visited, interactions.",
  },
  {
    label: "Device information:",
    text: "IP address, browser, OS, device identifiers.",
  },
  {
    label: "Location information:",
    text: "If you enable location services.",
  },
  {
    label: "Third-party services:",
    text: "Analytics or payment providers (e.g., Google Analytics, Stripe).",
  },
];

const USES = [
  "Provide, maintain, and improve our services.",
  "Respond to inquiries or support requests.",
  "Send updates, newsletters, or marketing (if opted-in).",
  "Analyze usage trends and improve app functionality.",
  "Comply with legal obligations.",
];

const SHARED_WITH = [
  {
    label: "Service providers:",
    text: "Companies that help us operate the app.",
  },
  { label: "Legal authorities:", text: "When required by law." },
];

const RIGHTS = [
  "Access the information we hold about you.",
  "Request correction or deletion of your personal data.",
  "Opt-out of marketing communications.",
];

function Body({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Text
      name="D/14 Regular"
      mobile="M/14 Regular"
      color="text-[#888888]"
      className={`block ${className}`}
    >
      {children}
    </Text>
  );
}

function Strong({ children }: { children: React.ReactNode }) {
  return <strong className="text-[#e0e0e0]">{children}</strong>;
}

function Email() {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="font-semibold text-[#e8ff47] hover:underline"
    >
      {CONTACT_EMAIL}
    </a>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-6 flex flex-col">
      <h2 className="mb-2">
        <Text name="D/24 Medium" mobile="M/21" color="text-[#e8ff47]">
          {title}
        </Text>
      </h2>
      {children}
    </section>
  );
}

function BulletList({ children }: { children: React.ReactNode }) {
  return <ul className="ml-6 list-disc space-y-2">{children}</ul>;
}

export default function PrivacyPolicyPage() {
  return (
    <main className="flex w-full flex-col items-center bg-[#0f0f0f]">
      <div className="flex min-h-screen w-full max-w-[500px] flex-col items-start px-4 pb-20 pt-20 text-left">
        <h1 className="mb-6">
          <Text name="D/48 Semibold" mobile="M/33" color="text-[#e0e0e0]">
            Privacy Policy
          </Text>
        </h1>

        <Text
          name="D/16 Regular"
          mobile="M/16 Regular"
          color="text-[#888888]"
          className="mb-4 block"
        >
          <Strong>Effective date:</Strong> {EFFECTIVE_DATE}
        </Text>

        <Body className="mb-6">
          Skateboarding Slovenija values your privacy. This Privacy Policy
          explains how we collect, use, and protect your personal information
          when you use our app or website.
        </Body>

        <Section title="1. Information We Collect">
          <BulletList>
            {COLLECTED.map((item) => (
              <li key={item.label}>
                <Body>
                  <Strong>{item.label}</Strong> {item.text}
                </Body>
              </li>
            ))}
          </BulletList>
        </Section>

        <Section title="2. How We Use Your Information">
          <BulletList>
            {USES.map((item) => (
              <li key={item}>
                <Body>{item}</Body>
              </li>
            ))}
          </BulletList>
        </Section>

        <Section title="3. Sharing Your Information">
          <Body className="mb-2">
            We do <Strong>not sell your personal information</Strong>. We may
            share information with:
          </Body>
          <BulletList>
            {SHARED_WITH.map((item) => (
              <li key={item.label}>
                <Body>
                  <Strong>{item.label}</Strong> {item.text}
                </Body>
              </li>
            ))}
          </BulletList>
        </Section>

        <Section title="4. Data Retention">
          <Body>
            We retain your personal information only as long as necessary to
            provide our services or comply with legal obligations.
          </Body>
        </Section>

        <Section title="5. Your Rights">
          <Body className="mb-2">You have the right to:</Body>
          <BulletList>
            {RIGHTS.map((item) => (
              <li key={item}>
                <Body>{item}</Body>
              </li>
            ))}
          </BulletList>
          <Body className="mt-3">
            To exercise your rights, contact us at <Email />.
          </Body>
        </Section>

        <Section title="6. Security">
          <Body>
            We take reasonable measures to protect your information from
            unauthorized access, use, or disclosure.
          </Body>
        </Section>

        <Section title="7. Third-Party Links">
          <Body>
            Our app may contain links to other websites or services. We are not
            responsible for the privacy practices of third parties.
          </Body>
        </Section>

        <Section title="8. Changes to This Privacy Policy">
          <Body>
            We may update this Privacy Policy from time to time. We will notify
            you by posting the new Privacy Policy on this page.
          </Body>
        </Section>

        <Section title="Contact Us">
          <Body className="mb-1">
            If you have questions about this Privacy Policy, contact us at:
          </Body>
          <Body>
            Email: <Email />
          </Body>
        </Section>
      </div>
    </main>
  );
}
