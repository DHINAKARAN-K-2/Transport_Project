import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
    className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold">
            CONTACT US
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-dark mt-3">
            Get In Touch
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm md:text-base px-2">
            Need transportation or logistics solutions?
            Contact our team today and get a free quote.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >

            <div className="glass p-4 md:p-6 rounded-3xl shadow-lg">
              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-primary text-xl md:text-2xl" />

                <div>
                  <h3 className="font-bold text-base md:text-lg">
                    Phone Number
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base">
                    +91 98765 43210
                  </p>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-3xl shadow-lg">
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-primary text-2xl" />

                <div>
                  <h3 className="font-bold text-lg">
                    Email Address
                  </h3>
                  <p className="text-gray-600">
                    info@p2phaulier.com
                  </p>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-3xl shadow-lg">
              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-primary text-2xl" />

                <div>
                  <h3 className="font-bold text-lg">
                    Office Address
                  </h3>
                  <p className="text-gray-600">
                    Salem, Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 md:gap-3 bg-green-500 text-white px-5 md:px-8 py-3 md:py-4 rounded-full text-sm md:text-base w-full sm:w-auto justify-center"
            >
              <FaWhatsapp />
              WhatsApp Us
            </a>

          </motion.div>

          {/* Contact Form */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
           className="glass rounded-3xl p-5 md:p-8 shadow-xl"
          >

            <form className="space-y-6">

              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-3 md:p-4 rounded-xl border border-gray-200 text-sm md:text-base outline-none focus:border-primary"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                   className="w-full p-3 md:p-4 rounded-xl border border-gray-200 text-sm md:text-base outline-none focus:border-primary"
                />
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full p-3 md:p-4 rounded-xl border border-gray-200 text-sm md:text-base outline-none focus:border-primary"
                />
              </div>

              <div>
                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full p-3 md:p-4 rounded-xl border border-gray-200 text-sm md:text-base outline-none focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-3 md:py-4 rounded-xl text-sm md:text-base font-semibold hover:scale-105 duration-300"
              >
                Send Message
              </button>

            </form>

          </motion.div>

        </div>

        {/* Google Map */}

        <div className="mt-20 rounded-3xl overflow-hidden shadow-xl">
         <iframe
  title="map"
  src="https://maps.google.com/maps?q=Salem%20Tamil%20Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed"
  className="w-full h-[250px] md:h-[450px]"
  style={{ border: 0 }}
  loading="lazy"
/>
        </div>

      </div>
    </section>
  );
};

export default Contact;