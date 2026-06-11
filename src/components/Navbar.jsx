import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { Link } from "react-scroll";
import { motion } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "About", id: "about" },
    { name: "Fleet", id: "fleet" },
    { name: "Quote", id: "quote" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.45 }}
      className="fixed top-0 left-0 w-full z-50"
    >
      <div className="backdrop-blur-xl bg-slate-950/95 border-b border-slate-800/80 max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-3xl bg-primary flex items-center justify-center text-lg font-bold text-white shadow-soft">
            P
          </div>
          <div>
            <h2 className="text-white font-bold text-lg md:text-2xl">P2P Haulier</h2>
            <p className="text-sm text-slate-300">Modern logistics made simple</p>
          </div>
        </div>

        <ul className="hidden md:flex gap-6 text-slate-300 font-medium">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.id}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                activeClass="text-primary font-semibold"
                className="cursor-pointer rounded-full px-3 py-2 transition hover:bg-slate-900 hover:text-white"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="quote"
            spy={true}
            smooth={true}
            offset={-80}
            duration={500}
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-dark"
          >
            Get Quote
          </Link>
        </div>

        <button
          className="md:hidden text-white text-3xl"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-800/80 bg-slate-950/95 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col gap-3 px-6 py-6">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.id}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                onClick={() => setOpen(false)}
                className="rounded-3xl border border-slate-800 bg-slate-900 px-4 py-4 text-base font-medium text-slate-100 transition hover:border-primary hover:text-white"
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="quote"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-primary px-6 py-4 text-base font-semibold text-white shadow-soft transition hover:bg-primary-dark"
            >
              Request Quote
            </Link>
          </div>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
