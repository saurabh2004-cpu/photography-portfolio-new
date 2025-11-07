import React, { useState } from "react";
import { Play } from "lucide-react";

function PlayButton({ label }) {
  return (
    <button
      className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm ring-1 ring-white/40 hover:bg-white/15 transition"
      aria-label={label}
    >
      <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-black">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M8 5v14l11-7L8 5z" />
        </svg>
      </span>
      <span className="text-sm font-medium text-white">{label}</span>
    </button>
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About Me", href: "#about" },
    { label: "Vlog", href: "#vlog" },
    { label: "Gears", href: "#gears" },
    { label: "Get In Touch", href: "#contact" },
  ];

  return (
    <section className="relative isolate lg:min-h-[100vh] w-full overflow-hidden" aria-label="Hero">
      {/* Background image */}
      <img
        src="/images/vlogger-img-05.jpg"
        alt="Mountain landscape background behind the hero section"
        className="absolute inset-0 z-0 h-full w-full object-cover"
        onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }}
      />

      {/* Dark overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-black/45 md:bg-black/35" />

      {/* Top navigation */}
      <header className="absolute left-0 right-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8 md:py-5">
          {/* Logo */}
          <div className="text-white">
            <span className="inline-block rounded bg-white/0 p-1 text-2xl font-extrabold leading-none">JS</span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-8 text-sm font-medium text-white/90">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a className="hover:text-white" href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="#talk"
              className="rounded-full px-5 py-2 text-sm font-semibold text-white ring-1 ring-inset ring-white/80 hover:bg-white/10 transition"
            >
              {"Let's Talk"}
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className="sr-only">Open main menu</span>
              {/* Hamburger Icon */}
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 z-30 bg-black/90 backdrop-blur-sm shadow-lg">
            <ul className="flex flex-col items-center gap-4 py-5 text-white text-lg font-medium">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-white"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Hero content */}
      <div className="container-flud mx-auto relative z-20">
        <div className="relative z-20 mx-auto flex max-w-7xl flex-col justify-end px-5 pt-28 md:px-8 md:pt-36 lg:pt-40">
          <div className="grid w-full grid-cols-1 items-end gap-10 md:grid-cols-12">
            {/* Left: Giant name */}
            <div className="md:col-span-7 lg:col-span-8">
              <h1 className="text-white font-extrabold leading-[0.82] tracking-tight text-[clamp(2.5rem,11.5vw,11.5rem)]">
                {"Sachin"}
                <br className="hidden sm:block" />
                {"Shinde"}
              </h1>
            </div>

            {/* Right: Title + description */}
            <div className="md:col-span-5 lg:col-span-4">
              <div className="flex flex-col gap-6 text-white/90">
                <div className="h-px w-16 rounded bg-white/70" aria-hidden="true" />
                <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                  Professional
                  <br />
                  Photographer
                </h2>
                <p className="max-w-sm text-sm leading-relaxed text-white/80">
                  Varius suscipit nibh vitae arcu, magna id semper nibh ultricies est nulla pulvinar elit dolor eu
                  bibendum non.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-left: Play control with image */}
        <div className="mt-10 md:mt-14 flex items-center gap-6">
          <img
            src="/images/vlogger-template-hero-img-1536x552.png"
            alt="Video thumbnail"
            className="object-cover rounded-2xl shadow-lg"
            onError={(e) => (e.currentTarget.src = "/placeholder.jpg")}
          />
        </div>
      </div>
    </section>
  );
}
