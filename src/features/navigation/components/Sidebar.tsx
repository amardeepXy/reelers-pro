"use client";

import { authClient } from "@/lib/authClient";
import {
  Clapperboard,
  Compass,
  Film,
  House,
  LogOut,
  Plus,
  Tent,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const navigation = [
  { label: "Home", href: "/", Icon: House },
  { label: "Explore", href: "/explore", Icon: Compass },
  { label: "Reel", href: "/reel", Icon: Clapperboard },
  { label: "Post", href: "/post", Icon: Plus },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const session = authClient.useSession();
  const [signingOut, setSigningOut] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const handleSignOut = async () => {
    setSigningOut(true);
    setActionError(null);

    try {
      const { error } = await authClient.signOut();
      if (error) {
        setActionError(error.message ?? "Unable to sign out.");
        return;
      }

      router.replace("/signin");
      router.refresh();
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : "Unable to sign out.",
      );
    } finally {
      setSigningOut(false);
    }
  };

  const user = session.data?.user;
  const displayName = user?.name || user?.email || "";

  // Determine the active navigation link based on the current pathname
  const activeHref = navigation.find(
    ({ href }) =>
      pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)),
  )?.href;

  return (
    <>
      {/* Header for mobile view */}
      <header className="flex flex-wrap items-center justify-between border-b border-black/5 bg-background px-5 py-4 lg:hidden">

        {/* {// Logo and branding link to home page with icon and text */}
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid size-9 place-items-center rounded-xl bg-rose-600 text-white">
            <Tent size={16} aria-hidden="true" />
          </span>
          <span className="text-lg text-foreground">reelers</span>
        </Link>

        {/* User profile or sign-in button */}
        {session.isPending ? (
          <span className="size-9 animate-pulse rounded-full bg-[#eeeaf3]" />
        ) : user ? (
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            aria-label="Sign out"
            title={displayName}
            className="grid size-9 place-items-center rounded-full bg-[#efe7ff] text-sm font-semibold text-[#6d28d9] transition hover:ring-2 hover:ring-violet-200 disabled:opacity-50"
          >
            {displayName.charAt(0).toUpperCase()}
          </button>
        ) : (
          <Link
            href="/signin"
            className="rounded-full bg-[#19171d] dark:bg-zinc-800 px-4 py-2 text-sm font-semibold text-white"
          >
            Sign in
          </Link>
        )}

        {actionError && (
          <p role="alert" className="w-full text-right text-xs text-rose-600">
            {actionError}
          </p>
        )}
      </header>

      {/* Sidebar For Desktop */}
      <aside className="hidden w-[260px] h-screen fixed  shrink-0 flex-col border-r border-white/5 bg-[#17151b] px-5 py-7 text-white lg:flex">

      {/* Top header in Side bar */}
        <Link
          href="/"
          className="mb-6 flex items-center gap-3 px-2 font-bold tracking-tight"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-rose-600 text-white">
            <Tent size={20} aria-hidden="true" />
          </span>
          <span className="text-xl">reelers</span>
        </Link>
       
       <div className="w-full mb-6 h-px bg-white/20"></div>

        {/* Main navigation */}
        <nav aria-label="Main navigation" className="space-y-2">
          {/* Navigation items */}
          {navigation.map(({ label, href, Icon }) => {
            const isActive = activeHref === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}

                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${isActive
                  ? "bg-rose-600 text-white shadow-lg shadow-violet-950/30"
                  : "text-white/65 hover:bg-white/8 hover:text-white"
                  }`}
              >
                <Icon size={19} strokeWidth={isActive ? 2.4 : 2} aria-hidden="true" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Call-to-action section */}
        <div className="mt-auto">
          <div className="mb-6 rounded-2xl border border-white/8 bg-white/5 p-4">
            <p className="text-sm font-semibold">Make it a moment.</p>
            <p className="mt-1 text-xs leading-5 text-white/55">
              Share a reel and let your story play.
            </p>
            <Link
              href="/reel"
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-[#211b2a] transition hover:bg-violet-100"
            >
              <Clapperboard size={16} aria-hidden="true" />
              Create a reel
            </Link>
          </div>

          <div className="border-t border-white/10 pt-5">
            {session.isPending ? (
              <div className="flex animate-pulse items-center gap-3 px-2 py-2">
                <span className="size-10 rounded-full bg-white/10" />
                <span className="h-3 w-28 rounded bg-white/10" />
              </div>
            ) : user ? (
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#efe7ff] text-sm font-bold text-[#6d28d9]">
                  {displayName.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{displayName}</p>
                  <p className="truncate text-xs text-white/50">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={signingOut}
                  aria-label="Sign out"
                  title="Sign out"
                  className="rounded-lg p-2 text-white/55 transition hover:bg-white/10 hover:text-white disabled:cursor-wait disabled:opacity-50"
                >
                  <LogOut size={17} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div>
                {session.error && (
                  <p role="alert" className="mb-3 text-xs text-rose-300">
                    Could not load your account:{" "}
                    {session.error.message ?? "Please try again."}
                  </p>
                )}
                <div className="flex gap-2">
                  <Link
                    href="/signin"
                    className="flex-1 rounded-xl border border-white/15 px-3 py-2.5 text-center text-sm font-semibold transition hover:bg-white/10"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/signup"
                    className="flex-1 rounded-xl bg-white px-3 py-2.5 text-center text-sm font-semibold text-[#211b2a] transition hover:bg-violet-100"
                  >
                    Sign up
                  </Link>
                </div>
              </div>
            )}
            {actionError && (
              <p role="alert" className="mt-3 text-xs text-rose-300">
                {actionError}
              </p>
            )}
          </div>
        </div>
      </aside>


      {/* Mobile Navigation */}
      <nav
        aria-label="Main navigation"
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-black/5 bg-background px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 shadow-[0_-8px_24px_rgba(27,20,37,0.06)] backdrop-blur lg:hidden"
      >
        {navigation.map(({ label, href, Icon }) => {
          const isActive = activeHref === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-medium transition-colors ${isActive ? " text-foreground bg-rose-600/20" : "text-foreground/70 hover:text-foreground"
                }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
