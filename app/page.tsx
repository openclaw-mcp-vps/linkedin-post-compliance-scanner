export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Compliance Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Scan LinkedIn Posts for{" "}
          <span className="text-[#58a6ff]">Compliance Violations</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Paste your post, pick your industry, and get instant feedback on regulatory risks — before you hit publish.
        </p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left mb-6">
          <label className="block text-sm font-medium text-[#8b949e] mb-2">Your LinkedIn Post</label>
          <textarea
            readOnly
            placeholder="Paste your LinkedIn post here..."
            rows={5}
            className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg px-4 py-3 text-[#c9d1d9] placeholder-[#484f58] text-sm resize-none focus:outline-none focus:border-[#58a6ff] cursor-not-allowed"
          />
          <div className="flex flex-wrap gap-3 mt-4">
            {["Finance", "Healthcare", "Legal"].map((ind) => (
              <button key={ind} className="px-4 py-1.5 rounded-full border border-[#30363d] text-sm text-[#8b949e] bg-[#0d1117] cursor-not-allowed opacity-60">
                {ind}
              </button>
            ))}
          </div>
          <div className="mt-4 p-4 rounded-lg bg-[#0d1117] border border-[#30363d] text-sm text-[#484f58] italic">
            Compliance analysis unlocked after subscribing.
          </div>
        </div>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Scanning — $15/mo
        </a>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited post scans",
              "Finance, Healthcare & Legal rules",
              "Violation highlights + fix suggestions",
              "Instant results, no waiting",
              "Cancel anytime"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "Which industries are supported?",
              a: "Finance (SEC/FINRA), Healthcare (HIPAA), and Legal (bar association guidelines). More industries coming soon."
            },
            {
              q: "How does the compliance check work?",
              a: "Our rule engine scans your post text for flagged phrases, missing disclosures, and regulatory red flags specific to your selected industry."
            },
            {
              q: "Is my post content stored?",
              a: "No. Post content is analyzed in real time and never stored on our servers. Your privacy is protected."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-5 bg-[#161b22]">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#484f58] text-xs pb-8">
        &copy; {new Date().getFullYear()} LinkedIn Post Compliance Scanner. All rights reserved.
      </footer>
    </main>
  );
}
