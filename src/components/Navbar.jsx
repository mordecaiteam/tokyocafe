import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "Gallery", path: "/gallery" },
  { name: "About", path: "/about" },
  { name: "Contact Us", path: "/contactus" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClasses = ({ isActive }) =>
    `text-sm font-semibold transition ${
      isActive
        ? "text-[#B3261E]"
        : "text-[#2B2B2B] hover:text-[#B3261E]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#F8F5F1]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="flex flex-col"
        >
          <span className="text-2xl font-bold tracking-tight text-[#2B2B2B]">
            Tokyo Cafe
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#B3261E]">
            Japanese Cuisine
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={navLinkClasses}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Call Button */}
        <a
          href="tel:8606671177"
          className="hidden items-center gap-2 rounded-full bg-[#B3261E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#921f19] md:flex"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((previous) => !previous)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-[#2B2B2B] md:hidden"
        >
          {isOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-black/5 bg-[#F8F5F1] px-6 py-5 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 font-semibold transition ${
                    isActive
                      ? "bg-[#B3261E]/10 text-[#B3261E]"
                      : "text-[#2B2B2B] hover:bg-black/5"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <a
              href="tel:8606671177"
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#B3261E] px-5 py-3 font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              Call 860-667-1177
            </a>
          </div>
 
        </div>
      )}
    </header>
  );
}

export default Navbar;