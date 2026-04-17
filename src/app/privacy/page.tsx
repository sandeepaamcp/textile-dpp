import { Container } from "@/components/ui/container";
import { SectionCard } from "@/components/ui/section-card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function PrivacyPage() {
  return (
    <Container className="space-y-8 py-10 sm:py-14">
      <SectionHeading
        eyebrow="Privacy Policy"
        title="Privacy Policy"
        description="This Privacy Policy explains how MBP Systems handles information in connection with the Textile Digital Product Passport platform."
      />
      <SectionCard className="space-y-8 text-sm leading-7 text-ink-700">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ink-500">
            Last Updated
          </p>
          <p className="mt-2">April 4, 2026</p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">1. Who we are</h2>
          <p>
            The Textile Digital Product Passport platform is a product of MBP Systems. MBP
            Systems is responsible for the operation of this website and for handling personal
            information collected through it.
          </p>
          <p>
            If you have any questions about this Privacy Policy or about the way your information
            is handled, you can contact:
          </p>
          <p>
            Bart, MBP Systems
            <br />
            <a
              href="mailto:bart@mbpsystems.com"
              className="font-medium text-forest-700 transition hover:text-forest-900"
            >
              bart@mbpsystems.com
            </a>
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">2. Information we collect</h2>
          <p>Depending on how you interact with the platform, we may collect the following categories of information:</p>
          <p>
            Product and passport data:
            Information associated with textile products, including materials, supply chain stages,
            certifications, care information, and other product passport content.
          </p>
          <p>
            Contact information:
            Information you provide when contacting us, such as your name, company, email address,
            phone number, and the content of your message.
          </p>
          <p>
            Account and authentication information:
            Information used to administer access to protected areas of the platform, such as
            usernames and login session data.
          </p>
          <p>
            Technical and usage information:
            Information such as IP address, browser type, device information, operating system,
            referral data, access timestamps, pages visited, and interactions with the platform.
          </p>
          <p>
            Cookies and similar technologies:
            We may use cookies or similar technologies to maintain sessions, improve performance,
            support security, and understand how the platform is used.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">3. How we use information</h2>
          <p>We may use information collected through the platform to:</p>
          <p>Operate, maintain, and improve the Textile Digital Product Passport platform.</p>
          <p>Provide product transparency, traceability, and lifecycle information to users.</p>
          <p>Respond to inquiries, support requests, and business communications.</p>
          <p>Authenticate users and protect administrative areas of the platform.</p>
          <p>Monitor performance, diagnose technical issues, and enhance usability.</p>
          <p>Protect the platform against misuse, unauthorized access, fraud, or security threats.</p>
          <p>Comply with legal, regulatory, contractual, and compliance obligations.</p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">4. Legal bases for processing</h2>
          <p>Where applicable under data protection law, we process personal information on one or more of the following bases:</p>
          <p>To perform a contract or take steps requested before entering into a contract.</p>
          <p>To pursue our legitimate interests in operating, securing, and improving the platform.</p>
          <p>To comply with legal obligations.</p>
          <p>With your consent, where consent is required.</p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">5. Sharing of information</h2>
          <p>We do not sell personal information.</p>
          <p>We may share information with trusted service providers that support hosting, infrastructure, analytics, security, communications, or technical operations.</p>
          <p>We may also disclose information when required to comply with law, enforce our rights, protect the security of the platform, or respond to lawful requests from public authorities.</p>
          <p>If the platform is provided on behalf of a customer or brand owner, certain data may also be accessible to authorized customer representatives or implementation partners involved in operating the service.</p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">6. Cookies and analytics</h2>
          <p>
            The platform may use cookies or similar technologies for session management, login
            persistence, security, and performance monitoring. We may also use analytics tools to
            understand traffic patterns, product passport usage, and overall platform performance.
          </p>
          <p>
            Where required by applicable law, cookie consent or preference controls should be
            implemented before non-essential cookies are activated.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">7. Data retention</h2>
          <p>
            We retain personal information only for as long as necessary for the purposes described
            in this Privacy Policy, including to operate the platform, provide services, maintain
            records, resolve disputes, enforce agreements, and comply with legal obligations.
          </p>
          <p>
            Retention periods may differ depending on the nature of the information, the context in
            which it was collected, and applicable legal or contractual requirements.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">8. Security</h2>
          <p>
            We use reasonable technical and organizational measures designed to protect information
            against unauthorized access, loss, misuse, alteration, or disclosure. These measures may
            include authentication controls, access restrictions, infrastructure protections,
            monitoring, and secure development practices.
          </p>
          <p>
            No internet-based system can be guaranteed to be completely secure, and we therefore
            encourage users to take appropriate precautions when using online services.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">9. International transfers</h2>
          <p>
            Depending on the hosting or service providers used, information may be processed in
            countries other than the country in which you are located. Where required, MBP Systems
            will take appropriate steps to ensure that such transfers are subject to suitable
            safeguards under applicable law.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">10. Your rights</h2>
          <p>
            Subject to applicable law, you may have the right to request access to personal
            information, correction of inaccurate information, deletion, restriction of processing,
            objection to certain processing activities, or data portability.
          </p>
          <p>
            You may also have the right to withdraw consent where processing is based on consent,
            without affecting the lawfulness of processing that took place before withdrawal.
          </p>
          <p>
            To exercise your rights, please contact{" "}
            <a
              href="mailto:bart@mbpsystems.com"
              className="font-medium text-forest-700 transition hover:text-forest-900"
            >
              bart@mbpsystems.com
            </a>
            .
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">11. Children’s privacy</h2>
          <p>
            The platform is intended for general business, product, and consumer transparency use
            and is not directed to children. We do not knowingly collect personal information from
            children in a manner that would require parental consent under applicable law.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">12. Changes to this policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect changes in the platform,
            legal requirements, operational practices, or security measures. The updated version
            will be posted on this page with a revised effective date.
          </p>
        </div>

        <p>
          This Privacy Policy is intended as a practical public-facing policy for this product
          experience. Before public production launch, MBP Systems may wish to have it reviewed and
          finalized in light of the specific hosting environment, analytics setup, customer
          contracts, and applicable legal requirements.
        </p>
      </SectionCard>
    </Container>
  );
}
