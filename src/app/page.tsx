import Link from "next/link";
import {
  ArrowRight,
  Check,
  Cloud,
  FolderKanban,
  HardDrive,
  QrCode,
  Calculator,
  FileText,
  ShieldCheck,
  Camera,
  Film,
  Scissors,
  Sparkles,
} from "lucide-react";
import { MarketingNavbar } from "@/components/marketing/navbar";
import { MarketingFooter } from "@/components/marketing/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SUBSCRIPTION_PLANS, STORAGE_ADDONS } from "@/lib/demo-data";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#181818]">
      <MarketingNavbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-20 sm:px-6 lg:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="accent" className="mb-5">
              Built for India&apos;s Creative Professionals
            </Badge>
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-[#181818] sm:text-5xl lg:text-6xl leading-[1.08]">
              Your work deserves more than a folder.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-[#747474] sm:text-lg leading-relaxed">
              Create your professional portfolio, organize your projects,
              connect your storage, and share your best work with the world —
              all from one place.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/signup">
                <Button size="lg" variant="primary">
                  Create Your Portfolio
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="secondary">
                  Explore Features
                </Button>
              </Link>
            </div>
          </div>

          {/* Overlapping Product UI Composition */}
          <div className="mt-16 relative mx-auto max-w-5xl">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              {/* Main Portfolio Preview */}
              <div className="md:col-span-8 rounded-2xl border border-[#E8E6E1] bg-[#FFFFFF] p-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-[#E8E6E1] pb-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                      alt="Rahul Deshmukh"
                      className="h-8 w-8 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#181818]">
                        Rahul Deshmukh
                      </p>
                      <p className="text-[11px] text-[#747474]">
                        kalakaar.in/@rahulfilms · Mumbai
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline">Editorial Minimal</Badge>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="col-span-2 overflow-hidden rounded-xl border border-[#E8E6E1]">
                    <img
                      src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80"
                      alt="The Royal Wedding"
                      className="h-52 w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="overflow-hidden rounded-xl border border-[#E8E6E1]">
                      <img
                        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
                        alt="Monsoon in Konkan"
                        className="h-24 w-full object-cover"
                      />
                    </div>
                    <div className="overflow-hidden rounded-xl border border-[#E8E6E1]">
                      <img
                        src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=600&q=80"
                        alt="Kala Ghoda Campaign"
                        className="h-24 w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Storage + Quotation */}
              <div className="md:col-span-4 flex flex-col gap-4">
                <div className="rounded-2xl border border-[#E8E6E1] bg-[#FFFFFF] p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#181818]">
                      Cloud Storage
                    </span>
                    <Cloud className="h-4 w-4 text-[#C66A43]" />
                  </div>
                  <p className="mt-2 text-2xl font-semibold text-[#181818]">
                    42.8 GB{" "}
                    <span className="text-xs font-normal text-[#747474]">
                      / 100 GB
                    </span>
                  </p>
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#EFECE6]">
                    <div className="h-1.5 w-[43%] rounded-full bg-[#C66A43]" />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#747474]">
                    <span>Google Drive: Connected</span>
                    <span>B2 Cloud: Active</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E8E6E1] bg-[#171717] p-4 text-white shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-white/70">
                      Quotation #KLK-204
                    </span>
                    <FileText className="h-4 w-4 text-[#C66A43]" />
                  </div>
                  <p className="mt-2 text-sm font-semibold">
                    Udaipur 3-Day Wedding Film
                  </p>
                  <p className="mt-1 text-xl font-semibold">₹1,85,000</p>
                  <p className="mt-2 text-[11px] text-white/60">
                    PDF ready · Shareable client link
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: YOUR PROFESSIONAL IDENTITY */}
        <section id="features" className="border-t border-[#E8E6E1] bg-[#FFFFFF] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <Badge variant="outline">Professional Identity</Badge>
                <h2 className="mt-3 font-heading text-3xl font-semibold text-[#181818] sm:text-4xl">
                  A portfolio link clients take seriously.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#747474] sm:text-base">
                  Replace messy Google Drive links and Instagram grids with a
                  dedicated <code className="rounded bg-[#F8F7F4] px-1.5 py-0.5 text-xs text-[#181818]">kalakaar.in/@username</code>{" "}
                  profile. Switch between three editorial templates — Editorial
                  Minimal, Cinematic Dark, and Modern Grid — without losing a
                  single project.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-[#181818]">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#C66A43]" />
                    Custom bio, skills, experience, and social links
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#C66A43]" />
                    Instant QR code sharing (PNG &amp; SVG downloads)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#C66A43]" />
                    Granular privacy controls for projects and contact details
                  </li>
                </ul>
                <div className="mt-7">
                  <Link href="/@rahulfilms">
                    <Button variant="secondary">
                      View Live Sample Profile
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E8E6E1] bg-[#F8F7F4] p-6">
                <div className="rounded-xl border border-[#E8E6E1] bg-[#FFFFFF] p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80"
                        alt="Creator"
                        className="h-12 w-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="text-base font-semibold text-[#181818]">
                          Rahul Deshmukh
                        </h3>
                        <p className="text-xs text-[#747474]">
                          Cinematographer · Mumbai, India · 7 yrs exp
                        </p>
                      </div>
                    </div>
                    <QrCode className="h-5 w-5 text-[#747474]" />
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#747474]">
                    Visual storyteller crafting editorial wedding films,
                    architectural documentaries, and commercial campaigns across
                    India.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["Cinematography", "Color Grading", "DaVinci Resolve", "35mm"].map(
                      (skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-[#F8F7F4] px-2.5 py-1 text-[11px] font-medium text-[#181818]"
                        >
                          {skill}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: YOUR WORK, BEAUTIFULLY PRESENTED */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <Badge variant="outline">Project Galleries</Badge>
              <h2 className="mt-3 font-heading text-3xl font-semibold text-[#181818] sm:text-4xl">
                Your work, beautifully presented.
              </h2>
              <p className="mt-3 text-sm text-[#747474] sm:text-base">
                Organize shoots, edits, and campaigns into structured project
                galleries with full-screen lightbox viewing, captions, and
                draft/publish controls.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "The Royal Wedding — Udaipur",
                  category: "Wedding Photography",
                  img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
                },
                {
                  title: "Monsoon in Konkan",
                  category: "Documentary Film",
                  img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
                },
                {
                  title: "Kala Ghoda Studio Campaign",
                  category: "Commercial & Brand",
                  img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group overflow-hidden rounded-xl border border-[#E8E6E1] bg-[#FFFFFF]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#EFECE6]">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#C66A43]">
                      {item.category}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-[#181818]">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: YOUR STORAGE, YOUR CHOICE */}
        <section id="storage" className="border-t border-[#E8E6E1] bg-[#FFFFFF] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="outline">Hybrid Cloud Storage</Badge>
              <h2 className="mt-3 font-heading text-3xl font-semibold text-[#181818] sm:text-4xl">
                Your storage, your choice.
              </h2>
              <p className="mt-3 text-sm text-[#747474] sm:text-base">
                Keep your existing workflow or upgrade to managed creative cloud
                storage.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#E8E6E1] bg-[#F8F7F4] p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFFFF] border border-[#E8E6E1]">
                  <HardDrive className="h-5 w-5 text-[#181818]" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[#181818]">
                  Connect your Google Drive
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#747474]">
                  Use narrowly scoped Google OAuth &amp; Google Picker to link
                  selected photos and videos directly into your Kalakaar
                  projects without duplicating files.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8E6E1] bg-[#F8F7F4] p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFFFF] border border-[#E8E6E1]">
                  <Cloud className="h-5 w-5 text-[#C66A43]" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[#181818]">
                  Kalakaar Cloud (Backblaze B2)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#747474]">
                  Upload RAW photos and 4K video masters to private, encrypted
                  object storage with multipart uploads, folder organization,
                  and short-lived secure access URLs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: CREATE. ORGANIZE. SHARE. */}
        <section id="how-it-works" className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-xl">
              <Badge variant="outline">How It Works</Badge>
              <h2 className="mt-3 font-heading text-3xl font-semibold text-[#181818] sm:text-4xl">
                Create. Organize. Share.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Create your identity",
                  desc: "Set up your profession, bio, skills, and choose a portfolio template in minutes.",
                  icon: Sparkles,
                },
                {
                  step: "02",
                  title: "Organize projects & files",
                  desc: "Group media from Google Drive or Kalakaar Cloud into clean client-ready projects.",
                  icon: FolderKanban,
                },
                {
                  step: "03",
                  title: "Share & quote with confidence",
                  desc: "Send your public link, QR code, or a branded PDF quotation to win the project.",
                  icon: ShieldCheck,
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-[#E8E6E1] bg-[#FFFFFF] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#C66A43]">
                      STEP {item.step}
                    </span>
                    <item.icon className="h-4 w-4 text-[#747474]" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#181818]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#747474]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: KNOW WHAT TO CHARGE */}
        <section id="calculator" className="border-t border-[#E8E6E1] bg-[#171717] py-20 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <Badge variant="dark" className="border border-white/20">
                  Creator Pricing Calculator
                </Badge>
                <h2 className="mt-4 font-heading text-3xl font-semibold sm:text-4xl">
                  Know what to charge before you send the quote.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                  Factor in shoot days, editing hours, equipment rentals,
                  travel, crew, and your target profit margin. Convert any
                  calculation into a branded PDF quotation in one click.
                </p>
                <div className="mt-7">
                  <Link href="/signup">
                    <Button variant="dark" size="lg">
                      Try the Calculator
                      <Calculator className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-white/70">Shoot &amp; Post-Production</span>
                    <span className="font-medium">₹48,000</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-white/70">Equipment &amp; Travel</span>
                    <span className="font-medium">₹18,500</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-white/70">Target Profit Margin (25%)</span>
                    <span className="font-medium text-[#C66A43]">₹22,167</span>
                  </div>
                  <div className="flex justify-between pt-2 text-base font-semibold">
                    <span>Suggested Quotation</span>
                    <span>₹88,667</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: MADE FOR EVERY CREATIVE PROFESSIONAL */}
        <section id="for-creators" className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <Badge variant="outline">For Creators</Badge>
              <h2 className="mt-3 font-heading text-3xl font-semibold text-[#181818] sm:text-4xl">
                Made for every creative discipline.
              </h2>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Photographers", icon: Camera, desc: "RAW archives, client galleries, and print-ready portfolios." },
                { title: "Cinematographers", icon: Film, desc: "Showreels, 4K masters, and production breakdowns." },
                { title: "Video Editors", icon: Scissors, desc: "Before/after cuts, revision tracking, and fast previews." },
                { title: "Creative Studios", icon: Sparkles, desc: "Unified team portfolios, quotations, and cloud storage." },
              ].map((role) => (
                <div
                  key={role.title}
                  className="rounded-xl border border-[#E8E6E1] bg-[#FFFFFF] p-5"
                >
                  <role.icon className="h-5 w-5 text-[#C66A43]" />
                  <h3 className="mt-3 text-base font-semibold text-[#181818]">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#747474]">
                    {role.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: SIMPLE PRICING */}
        <section id="pricing" className="border-t border-[#E8E6E1] bg-[#FFFFFF] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="outline">Simple Pricing</Badge>
              <h2 className="mt-3 font-heading text-3xl font-semibold text-[#181818] sm:text-4xl">
                Start free. Upgrade as you grow.
              </h2>
              <p className="mt-3 text-sm text-[#747474]">
                Platform plans and optional Kalakaar Cloud storage add-ons are
                billed separately.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {SUBSCRIPTION_PLANS.map((plan) => (
                <div
                  key={plan.code}
                  className={`flex flex-col justify-between rounded-2xl border p-6 ${
                    plan.popular
                      ? "border-[#181818] bg-[#F8F7F4]"
                      : "border-[#E8E6E1] bg-[#FFFFFF]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-[#181818]">
                        {plan.name}
                      </h3>
                      {plan.popular && <Badge variant="accent">Popular</Badge>}
                    </div>
                    <p className="mt-1 text-xs text-[#747474]">
                      {plan.description}
                    </p>
                    <p className="mt-5 font-heading text-3xl font-semibold text-[#181818]">
                      {plan.priceInr === 0 ? "₹0" : `₹${plan.priceInr}`}
                      <span className="text-xs font-normal text-[#747474]">
                        /month
                      </span>
                    </p>
                    <ul className="mt-6 space-y-2.5 text-xs text-[#181818]">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-[#C66A43]" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="/signup" className="mt-7 block">
                    <Button
                      variant={plan.popular ? "primary" : "secondary"}
                      className="w-full"
                    >
                      Get Started
                    </Button>
                  </Link>
                </div>
              ))}
            </div>

            {/* Storage Add-ons */}
            <div className="mt-10 rounded-2xl border border-[#E8E6E1] bg-[#F8F7F4] p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h4 className="text-sm font-semibold text-[#181818]">
                    Optional Kalakaar Cloud Storage Add-ons
                  </h4>
                  <p className="text-xs text-[#747474]">
                    Backed by Backblaze B2. Attachable to any plan.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {STORAGE_ADDONS.map((addon) => (
                    <div
                      key={addon.code}
                      className="rounded-lg border border-[#E8E6E1] bg-[#FFFFFF] px-4 py-2 text-xs"
                    >
                      <span className="font-semibold text-[#181818]">
                        {addon.name}
                      </span>{" "}
                      <span className="text-[#747474]">
                        — ₹{addon.priceInr}/mo
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8: FINAL CTA */}
        <section className="py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <h2 className="font-heading text-3xl font-semibold text-[#181818] sm:text-4xl">
              Give your creativity a professional home.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#747474] sm:text-base">
              Join photographers, filmmakers, editors, and studios building
              their creative identity on Kalakaar.
            </p>
            <div className="mt-7">
              <Link href="/signup">
                <Button size="lg" variant="primary">
                  Get Started for Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
