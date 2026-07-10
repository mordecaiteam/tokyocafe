    import { Link } from "react-router-dom";
import { Clock, MapPin, Phone } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#202020] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Restaurant */}
        <div>
          <Link to="/" className="text-2xl font-bold">
            Tokyo Cafe
          </Link>

          <p className="mt-4 max-w-sm leading-7 text-white/65">
            Fresh sushi, Japanese kitchen favorites, lunch specials, and
            comforting dishes served in a relaxed neighborhood setting.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#C89B3C]">
            Explore
          </h2>

          <div className="mt-5 flex flex-col gap-3 text-white/70">
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <Link to="/menu" className="transition hover:text-white">
              Menu
            </Link>
            <Link to="/gallery" className="transition hover:text-white">
              Gallery
            </Link>
            <Link to="/about" className="transition hover:text-white">
              About
            </Link>
            <Link to="/contactus" className="transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#C89B3C]">
            Contact
          </h2>

          <div className="mt-5 space-y-4 text-white/70">
            <a
              href="tel:8606671177"
              className="flex items-start gap-3 transition hover:text-white"
            >
              <Phone className="mt-1 h-5 w-5 shrink-0 text-[#B3261E]" />
              <span>860-667-1177</span>
            </a>

            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#B3261E]" />
              <span>
                Newington, Connecticut
              </span>
            </div>
          </div>
        </div>

        {/* Hours */}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#C89B3C]">
            Hours
          </h2>

          <div className="mt-5 flex items-start gap-3 text-white/70">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-[#B3261E]" />

            <div>
              <p>Hours coming soon</p>
              <p className="mt-2 text-sm text-white/50">
                Please call to confirm current hours.
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
            Cash only
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Tokyo Cafe. All rights reserved.
          </p>

          <p>Authentic Japanese cuisine in Connecticut.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;