import { motion } from "framer-motion";

const Quote = () => {
  return (
    <section
      id="quote"
      className="py-24 bg-linear-to-r from-slate-950 to-slate-900"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="bg-primary text-white px-5 py-2 rounded-full">
            FREE QUOTE
          </span>

          <h2 className="text-5xl font-bold text-white mt-8">
            Request a Free Quote
          </h2>

          <p className="text-gray-300 mt-6 max-w-3xl mx-auto leading-8">
            Looking for reliable transport and logistics solutions?
            Get a customized quote tailored to your business needs.
            We provide competitive pricing, secure transportation,
            and on-time delivery for every shipment.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 bg-white rounded-3xl p-8 lg:p-12 shadow-2xl"
        >

          <form className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Full Name"
              className="p-4 border rounded-xl outline-none focus:border-primary"
            />

            <input
              type="text"
              placeholder="Company Name"
              className="p-4 border rounded-xl outline-none focus:border-primary"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="p-4 border rounded-xl outline-none focus:border-primary"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="p-4 border rounded-xl outline-none focus:border-primary"
            />

            <input
              type="text"
              placeholder="Pickup Location"
              className="p-4 border rounded-xl outline-none focus:border-primary"
            />

            <input
              type="text"
              placeholder="Delivery Location"
              className="p-4 border rounded-xl outline-none focus:border-primary"
            />

            <input
              type="text"
              placeholder="Cargo Type"
              className="p-4 border rounded-xl outline-none focus:border-primary md:col-span-2"
            />

            <textarea
              rows="5"
              placeholder="Additional Details"
              className="p-4 border rounded-xl outline-none focus:border-primary md:col-span-2"
            />

            <button
              type="submit"
              className="md:col-span-2 bg-primary text-white py-4 rounded-xl font-semibold hover:scale-105 duration-300"
            >
              Get Free Quote
            </button>

          </form>

        </motion.div>

      </div>
    </section>
  );
};

export default Quote;