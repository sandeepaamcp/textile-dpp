import { Container } from "@/components/ui/container";
import { SectionCard } from "@/components/ui/section-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { LoginForm } from "@/features/admin/login-form";
import { isAdminAuthenticated } from "@/server/auth/admin-access";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const nextPath = next && next.startsWith("/") ? next : "/admin";

  if (await isAdminAuthenticated()) {
    redirect(nextPath);
  }

  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_420px]">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Administration"
            title="Secure access for product management"
            description="Sign in to manage product passports, update lifecycle details, and maintain textile records."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              "Manage product records and structured lifecycle data.",
              "Extend the existing admin foundation with richer CRUD and approval flows.",
              "Keep public passport content and internal operations clearly separated.",
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-sand-200 bg-sand-50/70 p-5 text-sm leading-7 text-ink-700">
                {item}
              </div>
            ))}
          </div>
        </div>
        <SectionCard>
          <SectionHeading
            eyebrow="Sign in"
            title="Admin console"
            description="Use the configured administrator credentials to continue."
          />
          <div className="mt-8">
            <LoginForm nextPath={nextPath} />
          </div>
        </SectionCard>
      </div>
    </Container>
  );
}
