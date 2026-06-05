import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import Quote from "./Quote";
import logo from "../assets/logo.png";
const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "About", id: "about" },
    { name: "Fleet", id: "fleet" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 w-full z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between bg-white items-center">

        <h2 className="text-black font-bold text-3xl">
          P2P Haulier
        </h2>

        <ul className="hidden md:flex gap-8 text-black font-medium">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.id}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                className="cursor-pointer  hover:bg-black hover:text-white px-3 py-2 rounded-2xl hover:text-primary transition"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        <button className="hidden md:block bg-primary text-black px-5 py-2 rounded-full border border-black  hover:bg-black hover:text-white duration-300 cursor-pointer"
        onClick={() => { <Quote /> }}>
          Get Quote
        </button>

        <button
          className="md:hidden text-black text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white shadow-lg px-6 pb-6">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.id}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              onClick={() => setOpen(false)}
              className="block py-3 cursor-pointer hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;