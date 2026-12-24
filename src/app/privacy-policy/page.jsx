import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "What Axiowntech collects through its contact form, why, and how to have it deleted.",
  path: "/privacy-policy",
});

const EMAIL = "info@axiowntech.com";

const mail = (
  <a href={`mailto:${EMAIL}`} className="text-[#222222] underline underline-offset-4">
    {EMAIL}
  </a>
);

const sections = [
  {
    title: "What we collect",
    body: [
      "When you send our contact form, we receive the details you enter: your name, email address, phone number, state and the service you are interested in.",
      "We do not ask for payment details or passwords on this website.",
    ],
  },
  {
    title: "Why we use it",
    body: [
      "We use your details to reply to your enquiry, talk about your project and prepare a quote. We do not sell them.",
    ],
  },
  {
    title: "Who handles it",
    body: [
      "Your message is sent to our inbox through Resend, an email delivery service, and our inbox is provided by Zoho. They process your details so that we can receive your message, and may store them outside your country.",
      "The company that hosts this website may also keep basic technical records, such as your IP address and the time of your visit, to keep the site running and secure.",
      "We may share information if the law requires it.",
    ],
  },
  {
    title: "Cookies",
    body: [
      "We do not use advertising or analytics cookies on this website. If that changes, we will update this page.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "We keep your details for as long as we need them to answer your enquiry or, if you become a client, to manage your project and meet our legal duties. You can ask us to delete them sooner.",
    ],
  },
  {
    title: "Your choices",
    body: [
      <>
        You can ask to see, correct or delete the details we hold about you, or tell us to stop
        contacting you. Email {mail} and we will help.
      </>,
    ],
  },
  {
    title: "Links to other websites",
    body: [
      "Our site links to social media pages such as Instagram and Facebook. Their own privacy policies apply once you leave our site.",
    ],
  },
  {
    title: "Changes and contact",
    body: [
      <>
        If we change this policy, we will update the date at the top of this page. For any question
        or complaint about your privacy, write to {mail}.
      </>,
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="bg-[#F5F5F5] text-[#222222]">
      <header className="bg-[#222222] text-[#F5F5F5] px-6 pt-[8.5rem] pb-[4.236rem] text-center">
        <h1 className="text-phi-2 md:text-phi-3 font-semibold tracking-[-0.02em]">Privacy Policy</h1>
        <p className="mt-[1rem] text-phi-base text-[#F5F5F5]/70">
          Last updated: <time dateTime="2026-12-19">19 December 2026</time>
        </p>
      </header>

      <div className="max-w-[44.5rem] mx-auto px-6 py-[4.236rem]">
        <p className="text-phi-base md:text-phi-root">
          This page explains what Axiowntech collects when you use this website, why we collect it,
          and what you can ask us to do with it.
        </p>

        {sections.map(({ title, body }) => (
          <section key={title} className="mt-[2.618rem]">
            <h2 className="text-phi-1 font-semibold tracking-[-0.02em]">{title}</h2>
            {body.map((text, i) => (
              <p key={i} className="mt-[0.618rem] text-phi-base text-[#222222]/80">
                {text}
              </p>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
