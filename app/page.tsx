import dynamic from "next/dynamic";
import EmailCapture from "@/components/EmailCapture";
import LogoStrip from "@/components/LogoStrip";

const DemoPlayer = dynamic(() => import("@/components/DemoPlayer"), {
  ssr: false,
  loading: () => (
    <div className="aspect-[1280/800] w-full animate-pulse rounded-[18px] bg-ink/5" />
  ),
});

export default function Home() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 sm:pt-28">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-ink/55">
            Got denied for an apartment because you don't have paystubs.
          </p>
          <h1 className="mt-4 text-[44px] font-bold leading-[1.04] tracking-[-0.025em] text-ink sm:text-[60px] md:text-[72px]">
            Get approved for your next apartment — without paystubs.
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-[1.5] text-ink/65 sm:text-[20px]">
            A landlord-ready income report in 24 hours — built for 1099
            contractors, freelancers, and solo operators making $80–300k a year
            without an HR department to prove it.
          </p>
          <ul className="mt-6 max-w-2xl space-y-2 text-[16px] leading-[1.5] text-ink/75 sm:text-[17px]">
            <li>12-month income statement, bank-verified</li>
            <li>Deposits reconciled against your tax returns</li>
            <li>One-page landlord PDF, ready to send</li>
            <li>Cover letter template for the leasing agent</li>
            <li>Delivered in 24 hours or your money back</li>
          </ul>
          <EmailCapture />
        </div>
      </section>

      {/* Demo dominates */}
      <section
        aria-label="Product demo"
        className="mx-auto mt-16 max-w-6xl px-6 sm:mt-24"
      >
        <DemoPlayer />
      </section>

      {/* Logo strip */}
      <LogoStrip />

      {/* Footer */}
      <footer className="mx-auto mt-24 max-w-6xl px-6 pb-10">
        <div className="border-t border-ink/10 pt-8">
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-between gap-4 text-[14px] text-ink/55"
          >
            <div className="font-semibold tracking-tight text-ink/80">
              gotdenied
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li>
                <a
                  href="/privacy"
                  className="cursor-pointer transition hover:text-ink"
                >
                  Privacy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="cursor-pointer transition hover:text-ink"
                >
                  Terms
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@gotdenied.app"
                  className="cursor-pointer transition hover:text-ink"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  rel="noreferrer"
                  className="cursor-pointer transition hover:text-ink"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </main>
  );
}
