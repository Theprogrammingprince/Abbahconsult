import { Link } from "@tanstack/react-router";
import mark from "@/assets/abbah-mark.png";

export function SiteFooter() {
  return (
    <footer className="border-t border-border-strong bg-navy-deep text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 md:grid-cols-12 lg:px-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <img
              src={mark}
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 object-contain"
            />
            <div>
              <div className="font-display text-xl text-paper">Abbah Consulting</div>
              <div className="eyebrow mt-0.5 text-gold-on-dark">
                Strategy · Intelligence · Systems
              </div>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#c3ccd9]">
            Multi-disciplinary strategy and intelligence advisory for Nigerian MSMEs and startups.
            Built to turn complex business decisions into researched, executable plans.
          </p>
        </div>

        <div className="md:col-span-2">
          <div className="eyebrow mb-4 text-gold-on-dark">Firm</div>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/" className="text-[#c3ccd9] transition-colors hover:text-paper">
                Home
              </Link>
            </li>
            <li>
              <Link to="/services" className="text-[#c3ccd9] transition-colors hover:text-paper">
                Services
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-[#c3ccd9] transition-colors hover:text-paper">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-[#c3ccd9] transition-colors hover:text-paper">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <div className="eyebrow mb-4 text-gold-on-dark">Work</div>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/profile" className="text-[#c3ccd9] transition-colors hover:text-paper">
                Profile overview
              </Link>
            </li>
            <li>
              <Link
                to="/profile/pictures"
                className="text-[#c3ccd9] transition-colors hover:text-paper"
              >
                Profile pictures
              </Link>
            </li>
            <li>
              <Link
                to="/profile/documents"
                className="text-[#c3ccd9] transition-colors hover:text-paper"
              >
                Profile documents
              </Link>
            </li>
            <li>
              <Link
                to="/portfolio/documents"
                className="text-[#c3ccd9] transition-colors hover:text-paper"
              >
                Document portfolio
              </Link>
            </li>
            <li>
              <Link
                to="/portfolio/images"
                className="text-[#c3ccd9] transition-colors hover:text-paper"
              >
                Visual samples
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="eyebrow mb-4 text-gold-on-dark">Start a conversation</div>
          <p className="text-sm leading-relaxed text-[#c3ccd9]">
            Share the messy version of the problem — context, constraints, and where you want to go.
          </p>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold-on-dark underline decoration-gold-on-dark/50 underline-offset-4 transition-colors hover:text-paper hover:decoration-paper"
          >
            Send a project brief →
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-5 text-xs text-[#aeb9c9] sm:flex-row sm:px-6 lg:px-10">
          <div>© {new Date().getFullYear()} Abbah Consulting™. All rights reserved.</div>
          <div>Founded August 2025 · Nigeria</div>
        </div>
      </div>
    </footer>
  );
}
