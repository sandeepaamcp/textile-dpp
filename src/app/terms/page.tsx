import { Container } from "@/components/ui/container";
import { SectionCard } from "@/components/ui/section-card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function TermsPage() {
  return (
    <Container className="space-y-8 py-10 sm:py-14">
      <SectionHeading
        eyebrow="Terms of Use"
        title="Terms of Use"
        description="These Terms of Use govern access to and use of the Textile Digital Product Passport platform provided by MBP Systems."
      />
      <SectionCard className="space-y-8 text-sm leading-7 text-ink-700">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ink-500">
            Last Updated
          </p>
          <p className="mt-2">April 4, 2026</p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">1. Acceptance of these terms</h2>
          <p>
            By accessing or using the Textile Digital Product Passport platform, you agree to be
            bound by these Terms of Use and by any applicable laws and regulations. If you do not
            agree to these Terms, you should not access or use the platform.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">2. Provider</h2>
          <p>
            This platform is provided by MBP Systems. References to &quot;we&quot;, &quot;us&quot;, or
            &quot;our&quot; in these Terms refer to MBP Systems.
          </p>
          <p>
            For questions regarding these Terms, please contact Bart at{" "}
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
          <h2 className="text-xl font-semibold text-ink-950">3. Purpose of the platform</h2>
          <p>
            The Textile Digital Product Passport platform is designed to present product
            transparency, lifecycle, traceability, composition, care, repair, recycling, and
            related passport information for textile and fashion products.
          </p>
          <p>
            Certain areas of the platform may also support administrative or business functions,
            including product data management and controlled internal access.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">4. Permitted use</h2>
          <p>You may use the platform only for lawful purposes and in accordance with these Terms.</p>
          <p>You agree not to misuse the platform, interfere with its operation, or attempt to gain unauthorized access to protected areas, accounts, systems, or data.</p>
          <p>You must not use the platform to transmit malicious code, disrupt service availability, scrape restricted content in an abusive manner, or violate the rights of MBP Systems, its customers, or third parties.</p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">5. Accounts and administrator access</h2>
          <p>
            Some areas of the platform may require login credentials. If you are given access to an
            administrative or restricted area, you are responsible for maintaining the
            confidentiality of your credentials and for all activities carried out under your
            account.
          </p>
          <p>
            You must notify MBP Systems promptly if you believe your credentials have been
            compromised or used without authorization.
          </p>
          <p>
            We reserve the right to suspend, restrict, or revoke access to administrative areas at
            any time where necessary for security, maintenance, compliance, or misuse prevention.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">6. Product information and reliance</h2>
          <p>
            The platform may display product-related information supplied by MBP Systems, its
            customers, implementation partners, or other authorized contributors. While we aim to
            present product passport information accurately and clearly, the completeness,
            availability, and accuracy of individual product records may vary depending on the data
            provided and the operational context.
          </p>
          <p>
            Unless expressly stated otherwise, platform content should not be interpreted as a legal
            warranty, certification opinion, regulatory declaration, or independent assurance report.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">7. Intellectual property</h2>
          <p>
            The platform, including its software, design, text, layout, branding, structure, and
            related materials, is owned by or licensed to MBP Systems and is protected by applicable
            intellectual property laws.
          </p>
          <p>
            Product names, brand names, trademarks, product images, and related product content may
            belong to MBP Systems, its customers, or third-party rights holders. No rights are
            granted except as necessary for permitted use of the platform.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">8. Availability and changes</h2>
          <p>
            We may update, modify, suspend, or discontinue any part of the platform at any time,
            with or without notice, including features, content, routes, administrative controls, or
            data presentation formats.
          </p>
          <p>
            We do not guarantee uninterrupted availability, error-free operation, or compatibility
            with every device, browser, or integration environment.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">9. Third-party links and services</h2>
          <p>
            The platform may include links to third-party websites, services, certificates, brand
            pages, or external resources. MBP Systems is not responsible for the content, policies,
            or practices of third-party sites or services.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">10. Disclaimers</h2>
          <p>
            To the maximum extent permitted by law, the platform is provided on an &quot;as is&quot;
            and &quot;as available&quot; basis without warranties of any kind, whether express or
            implied, including implied warranties of merchantability, fitness for a particular
            purpose, non-infringement, and availability.
          </p>
          <p>
            MBP Systems does not guarantee that the platform will always be available, secure,
            accurate, complete, or free from defects or harmful components.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">11. Limitation of liability</h2>
          <p>
            To the fullest extent permitted by applicable law, MBP Systems shall not be liable for
            any indirect, incidental, consequential, special, exemplary, or punitive damages, or for
            any loss of profits, revenue, business, data, goodwill, or opportunity arising from or
            related to the use of, or inability to use, the platform.
          </p>
          <p>
            Nothing in these Terms excludes liability that cannot be excluded under applicable law.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">12. Indemnity</h2>
          <p>
            You agree to indemnify and hold harmless MBP Systems from and against claims,
            liabilities, losses, damages, and expenses arising out of your misuse of the platform,
            your violation of these Terms, or your infringement of any third-party rights.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">13. Governing law</h2>
          <p>
            These Terms shall be governed by and interpreted in accordance with the laws applicable
            to MBP Systems&apos; place of business, unless otherwise required by mandatory law or
            agreed in a separate written contract.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-ink-950">14. Changes to these Terms</h2>
          <p>
            We may update these Terms of Use from time to time. The updated version will be posted
            on this page with a revised effective date. Continued use of the platform after updated
            Terms are published constitutes acceptance of the revised Terms, to the extent permitted
            by law.
          </p>
        </div>

        <p>
          These Terms are intended as a practical public-facing Terms of Use page for this product
          experience. Before public production launch, MBP Systems may wish to have them reviewed
          and finalized in light of the specific deployment model, customer contracts, and
          applicable legal requirements.
        </p>
      </SectionCard>
    </Container>
  );
}
