import Link from "next/link";

export function MarketingFooter() {
  return (
    <footer className="border-t border-[#E8E6E1] bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2 font-heading text-base font-bold tracking-tight text-[#181818]"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#181818] text-[10px] font-bold text-[#F8F7F4]">
                K
              </span>
              KALAKAAR
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[#747474]">
              Your Art. Your Identity. Your Space.
              <br />
              Built for India&apos;s photographers, filmmakers, editors, and
              creative studios.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#181818]">
              Product
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#747474]">
              <li>
                <Link href="/#features" className="hover:text-[#181818]">
                  Portfolio Builder
                </Link>
              </li>
              <li>
                <Link href="/#storage" className="hover:text-[#181818]">
                  Cloud Storage
                </Link>
              </li>
              <li>
                <Link href="/#calculator" className="hover:text-[#181818]">
                  Pricing Calculator
                </Link>
              </li>
              <li>
                <Link href="/@rahulfilms" className="hover:text-[#181818]">
                  Sample Portfolio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#181818]">
              Account
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#747474]">
              <li>
                <Link href="/signup" className="hover:text-[#181818]">
                  Get Started
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#181818]">
                  Log In
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#181818]">
                  Creator Dashboard
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-[#181818]">
                  Plans &amp; Storage
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#181818]">
              Legal
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#747474]">
              <li>
                <Link href="/legal/privacy" className="hover:text-[#181818]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-[#181818]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal/storage" className="hover:text-[#181818]">
                  Storage &amp; Security
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#E8E6E1] pt-6 text-xs text-[#747474] sm:flex-row">
          <p>© 2026 Kalakaar. Crafted in India.</p>
          <p>Private portfolios, secure storage, and creator tools.</p>
        </div>
      </div>
    </footer>
  );
}
