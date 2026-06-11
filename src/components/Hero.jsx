import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import heroBg from "../assets/truck3.png";
import video from "../assets/hero-video.mp4";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-5rem)] pt-20 overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-slate-950/85"></div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at top right, rgba(255,122,24,0.18), transparent 20%)",
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-[85vh] py-10">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <span className="inline-block bg-primary text-white px-3 py-2 rounded-full text-sm md:text-base font-medium">
              Trusted Logistics Partner
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
              Reliable
              <span className="text-primary">
                {" "}Transport &
              </span>
              <br />
              Haulier Services
            </h1>

            <p className="text-slate-200 mt-6 text-base md:text-lg leading-7 max-w-xl mx-auto lg:mx-0">
              Fast, secure and efficient freight transportation solutions with smart logistics for businesses of all sizes.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-100">
                Fast delivery
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-100">
                24/7 support
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-100">
                Trusted fleet
              </span>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#quote"
                className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-dark"
              >
                Get Free Quote
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-900"
              >
                Explore Services
              </a>
            </div>
          </motion.div>

          {/* Right Video */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="hidden lg:flex justify-center mt-8 lg:mt-0"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full max-w-lg rounded-4xl shadow-2xl border border-white/20"
            >
              <source src={video} type="video/mp4" />
            </video>
          </motion.div>

        </div>
      </div>

      {/* WhatsApp */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 right-4 z-50"
      >
        <div className="bg-green-500 text-white p-3 md:p-4 rounded-full text-2xl md:text-3xl shadow-xl hover:scale-110 duration-300">
          <FaWhatsapp />
        </div>
      </a>
    </section>
  );
};

export default Hero;