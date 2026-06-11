const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-3">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-white">P2P Haulier</h2>
            <p className="text-slate-400 max-w-md">
              Modern logistics, reliable shipping and a responsive transport team built for fast delivery.
            </p>
            <p className="text-sm text-slate-500">support@p2phaulier.com</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white">Quick Links</h3>
            <ul className="mt-6 space-y-3 text-slate-400">
              <li>
                <a href="#services" className="hover:text-white transition">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-white transition">
                  Our Fleet
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white">Contact</h3>
            <p className="mt-6 text-slate-400">
              Need a custom quote or dedicated support? Reach out to our logistics experts.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <p>Phone: +91 98765 43210</p>
              <p>Email: info@p2phaulier.com</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          © 2026 P2P Haulier & Services. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;