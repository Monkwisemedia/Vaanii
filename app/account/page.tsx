import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { logout } from "@/app/actions/auth";
import { SITE, findTier, formatINR } from "@/lib/site";
import { BrandMark } from "@/components/BrandMark";

export const metadata: Metadata = {
  title: "Your account",
  robots: { index: false },
};

export default async function AccountPage() {
  // Accounts aren't switched on yet — send visitors to pick a plan instead
  // of crashing on a Supabase client that has no URL/key to work with.
  if (!isSupabaseConfigured()) {
    redirect("/#pricing");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/account");
  }

  const businessName =
    (user.user_metadata?.business_name as string | undefined) || "your business";

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("tier, interval, status")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const isActive = subscription?.status === "active";

  // Already paying — skip the account screen entirely and go straight to
  // the portal, every time they log in from here on.
  if (isActive) {
    redirect(SITE.portalUrl);
  }

  // Fall back to whatever plan they picked at signup if there's no
  // subscription row yet (e.g. they haven't reached checkout). Accounts made
  // before the AI Starter/Business/Growth 360 lineup won't match a tier and
  // get sent to choose a plan again.
  const pendingTier = findTier(
    subscription?.tier || (user.user_metadata?.plan as string | undefined)
  );
  const pendingInterval =
    (subscription?.interval as "monthly" | "yearly" | undefined) ||
    (user.user_metadata?.interval as "monthly" | "yearly" | undefined) ||
    "monthly";

  // Payments are collected offline for now. Record the plan request once so
  // it shows up in the subscriptions table — the team flips status to
  // "active" after payment, and from then on login goes straight to the portal.
  if (pendingTier && !subscription) {
    const { error } = await createAdminClient().from("subscriptions").insert({
      user_id: user.id,
      tier: pendingTier.id,
      interval: pendingInterval,
      status: "pending",
    });
    if (error) console.error("Couldn't record plan request", error);
  }

  return (
    <div className="auth" style={{ alignItems: "flex-start", paddingTop: "6rem" }}>
      <div className="auth__card" style={{ maxWidth: 520 }}>
        <BrandMark />
        <h1>Welcome, {businessName}</h1>
        <p className="auth__sub">{user.email}</p>

        {pendingTier ? (
          <>
            <div className="auth__note">
              Request received for the <b>{pendingTier.name}</b> plan —{" "}
              {formatINR(pendingTier.price[pendingInterval])} /{" "}
              {pendingInterval === "monthly" ? "month" : "year"}.
            </div>
            <p style={{ color: "var(--ink-mid)", fontSize: ".95rem" }}>
              Our team will contact you at {user.email} shortly to complete payment and switch on
              your Vaanii AI agent. Once it&rsquo;s active, logging in here takes you straight to
              your dashboard.
            </p>
          </>
        ) : (
          <>
            <div className="auth__note">You haven&rsquo;t picked a plan yet.</div>
            <Link className="btn btn--block btn--lg" href="/#pricing">
              Choose a plan
            </Link>
          </>
        )}

        <form action={logout} style={{ marginTop: "1.4rem" }}>
          <button className="btn btn--ghost btn--block" type="submit">
            Log out
          </button>
        </form>
      </div>
    </div>
  );
}
