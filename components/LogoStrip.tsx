export default function LogoStrip() {
  return (
    <section
      aria-labelledby="proof-caption"
      className="mx-auto mt-20 max-w-6xl px-6"
    >
      <p
        id="proof-caption"
        className="text-center text-[13px] font-medium uppercase tracking-[0.14em] text-ink/50"
      >
        Why this exists
      </p>
      <p className="mx-auto mt-6 max-w-2xl text-center text-[22px] font-semibold leading-[1.25] tracking-tight text-ink/85 sm:text-[26px]">
        Built by a 1099 founder who got denied from 14 buildings in a row.
      </p>
      <p className="mx-auto mt-4 max-w-xl text-center text-[16px] leading-[1.5] text-ink/60 sm:text-[17px]">
        Every rejection said the same thing: &ldquo;We need paystubs.&rdquo;
        Bank statements and tax returns weren&rsquo;t enough. So I built the
        report I wish I&rsquo;d had.
      </p>
    </section>
  );
}
