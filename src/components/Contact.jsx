import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold">CONTACT US</span>

          <h2 className="text-3xl md:text-5xl font-bold text-dark mt-3">
            Let's Build Your Next Shipment
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm md:text-base px-2">
            Need transportation or logistics solutions? Reach out today for a quote and fast support from our team.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid gap-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-soft">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-primary/10 text-primary mb-4">
                  <FaPhoneAlt className="text-2xl" />
                </div>
                <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Phone</p>
                <p className="mt-3 text-base font-semibold text-slate-900">+91 98765 43210</p>
              </div>
              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-soft">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-primary/10 text-primary mb-4">
                  <FaEnvelope className="text-2xl" />
                </div>
                <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Email</p>
                <p className="mt-3 text-base font-semibold text-slate-900">info@p2phaulier.com</p>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-soft">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-primary/10 text-primary mb-4">
                <FaMapMarkerAlt className="text-2xl" />
              </div>
              <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Address</p>
              <p className="mt-3 text-base font-semibold text-slate-900">Salem, Tamil Nadu, India</p>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-soft">
              <h3 className="text-xl font-bold text-dark">Immediate support</h3>
              <p className="mt-3 text-gray-600">
                Our logistics specialists are available to guide your shipment planning and delivery timeline.
              </p>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-green-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-green-600 sm:w-auto"
              >
                <FaWhatsapp />
                WhatsApp Us
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-4xl border border-slate-200 bg-white p-6 md:p-10 shadow-soft"
          >
            <h3 className="text-2xl font-bold text-dark">Request a quote</h3>
            <p className="mt-3 text-gray-600">Tell us your route, cargo type, and schedule. We'll respond within one business day.</p>

            <form className="mt-8 grid gap-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-primary focus:bg-white"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-primary focus:bg-white"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-primary focus:bg-white"
              />
              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-primary focus:bg-white"
              />
              <button
                type="submit"
                className="w-full rounded-3xl bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-primary-dark"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

        <div className="mt-16 overflow-hidden rounded-4xl border border-slate-200 shadow-soft">
          <iframe
            title="map"
            src="https://maps.google.com/maps?q=Salem%20Tamil%20Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-70 md:h-105"
            style={{ border: 0 }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
