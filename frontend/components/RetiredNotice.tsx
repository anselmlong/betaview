export default function RetiredNotice() {
  return (
    <section
      aria-labelledby="retired-title"
      className="notch relative border-2 border-[rgb(var(--neon-yellow))] p-8 sm:p-12 text-center space-y-4"
    >
      <h2 id="retired-title" className="font-display text-3xl sm:text-4xl tracking-wide">
        BETAVIEW IS RETIRED
      </h2>
      <p className="text-sm leading-relaxed opacity-80 max-w-md mx-auto text-balance">
        Video analysis is switched off, so uploads are closed. Thanks to everyone who sent in a climb.
      </p>
      <a
        href="https://github.com/anselmlong/betaview"
        className="inline-flex items-center min-h-[44px] px-4 text-xs tracking-widest uppercase underline underline-offset-4"
      >
        See how it worked on GitHub
      </a>
    </section>
  )
}
