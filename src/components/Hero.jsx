import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import heroBg from "../assets/truck3.png";
import video from "../assets/hero-video.mp4";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-20 overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-[90vh]">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <span className="inline-block bg-primary text-white py-2 rounded-full text-sm md:text-base font-medium">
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

            <p className="text-gray-200 mt-6 text-base md:text-lg leading-7 max-w-xl mx-auto lg:mx-0">
              Fast, secure and efficient freight transportation
              solutions for businesses across the country.
            </p>
           <div className="flex flex-wrap gap-4 mt-10 mb-5 justify-center lg:justify-start md:mb-10">
  <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">

    <button className="bg-primary text-white px-8 py-4 rounded-full hover:scale-105 duration-300">
      Get Free Quote
    </button>

    <button className="border border-white px-8 py-4 rounded-full text-white hover:bg-white hover:text-black duration-300">
      Our Services
    </button>

  </div>
</div>
          </motion.div>

          {/* Right Video */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="flex justify-center mt-8 lg:mt-0"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="
      w-full
      max-w-sm
      sm:max-w-md
      md:max-w-lg
      rounded-3xl
      shadow-2xl
      border
      border-white/20
    "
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