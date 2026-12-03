export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      {/* Crimson brand bar */}
      <div className="h-2 bg-du-crimson" aria-hidden="true" />

      <header className="px-6 py-8 border-b border-du-light-gold">
        <div className="max-w-3xl mx-auto">
          <a href="https://www.du.edu" className="inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://cdn.du.edu/images/university-of-denver-du-logo-main.svg"
              alt="University of Denver"
              width={240}
              height={60}
              className="h-14 w-auto"
            />
          </a>
        </div>
      </header>

      <main id="main" className="flex-1 px-6 py-16 md:py-24">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-du-crimson">
            Service Temporarily Unavailable
          </p>
          <h1 className="mt-4 font-serif-display text-4xl md:text-6xl font-semibold leading-tight">
            We&rsquo;ll be back shortly.
          </h1>
          <div className="mt-6 h-1 w-20 bg-du-gold" aria-hidden="true" />

          <div className="mt-8 space-y-5 text-lg leading-relaxed text-du-dark-grey">
            <p>
              The University of Denver website you are trying to reach is
              temporarily unavailable. This may be due to scheduled maintenance
              or an unexpected technical issue.
            </p>
            <p>
              Our technical teams are aware of the problem and are working to
              restore service as quickly as possible. We apologize for the
              inconvenience and appreciate your patience.
            </p>
          </div>

          <section className="mt-12 border-t border-du-light-gold pt-10">
            <h2 className="font-serif-display text-2xl font-semibold">
              What you can do
            </h2>
            <ul className="mt-6 space-y-4 text-du-dark-grey leading-relaxed">
              <li className="flex gap-3">
                <span className="mt-2.5 h-2 w-2 shrink-0 bg-du-crimson" aria-hidden="true" />
                <span>
                  <strong className="text-black">Try again in a few minutes.</strong>{" "}
                  Most interruptions are brief. Refresh this page to check
                  whether the site has been restored.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2.5 h-2 w-2 shrink-0 bg-du-crimson" aria-hidden="true" />
                <span>
                  <strong className="text-black">Check back later for deadlines.</strong>{" "}
                  If you were completing an application, payment or other
                  time-sensitive task, please contact the responsible office
                  directly once service resumes. Deadlines affected by an outage
                  will be addressed by the appropriate department.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2.5 h-2 w-2 shrink-0 bg-du-crimson" aria-hidden="true" />
                <span>
                  <strong className="text-black">Stay informed.</strong>{" "}
                  Updates on significant outages will be shared through official
                  University of Denver communication channels, including email,{" "}
                  <a href="https://www.instagram.com/uofdenver" className="text-du-crimson underline underline-offset-2">social media</a>,{" "}
                  <a href="https://status.du.edu" className="text-du-crimson underline underline-offset-2">status.du.edu</a>{" "}
                  and{" "}
                  <a href="https://my.du.edu" className="text-du-crimson underline underline-offset-2">my.du.edu</a>.
                </span>
              </li>
            </ul>
          </section>

          <section className="mt-12 bg-du-crimson text-white px-6 py-6 md:px-8">
            <h2 className="text-lg font-semibold">In case of emergency</h2>
            <p className="mt-2 leading-relaxed">
              For urgent campus safety concerns, contact DU Campus Safety at{" "}
              <a href="tel:+13038713000" className="font-semibold underline underline-offset-2">
                303-871-3000
              </a>
              , available 24 hours a day.
            </p>
          </section>
        </div>
      </main>

      <footer className="bg-black px-6 py-8">
        <p className="max-w-3xl mx-auto text-center text-sm text-[#797979]">
          Copyright &copy;2026 University of Denver. | All rights reserved. | The
          University of Denver is an equal opportunity institution
        </p>
      </footer>
    </div>
  );
}
