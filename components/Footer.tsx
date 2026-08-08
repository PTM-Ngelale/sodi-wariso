import Image from "next/image";

export default function Footer() {
  return (
    <footer className="mt-[clamp(4rem,10vh,8rem)] border-t border-line">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-[clamp(1.25rem,5vw,5rem)] py-[1.6rem] font-mono text-[.68rem] uppercase tracking-[.14em] text-muted">
        <span>© 2026 Sodienye Wariso</span>

        <a
          href="https://nanotekai.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Powered by Nanotek AI"
          className="flex items-center gap-2 rounded-full border border-grit-grey bg-white px-3 py-2 transition-colors duration-200 hover:border-grit-orange"
        >
          <span className="font-body whitespace-nowrap text-[11px] uppercase tracking-[0.25em] text-grit-black">
            Powered By:
          </span>

          <div className="relative h-7 w-24 shrink-0">
            <Image
              src="/nanotek-logo.png"
              alt="Nanotek AI"
              fill
              sizes="96px"
              className="object-contain"
            />
          </div>
        </a>

        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
