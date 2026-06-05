import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import truck from "../assets/truck.jpg";
import video from "../assets/hero-video.mp4";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden">

      <div className="hero-overlay absolute inset-0"></div>

      {/* Content */}

      <div className="relative z-10 min-h-screen flex items-center">

        <div className="max-w-7xl mx-auto px-6 w-full">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <motion.div
              initial={{
                opacity: 0,
                x: -80
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                duration: .8
              }}
            >
              <span className="bg-primary text-black font-bold  py-2 rounded-full">
                Trusted Logistics Partner
              </span>

              <h1 className="text-5xl md:text-7xl font-bold text-black mt-8 leading-tight">
                Reliable
                <span className="text-primary">
                  {" "}Transport &
                </span>
                <br />
                Haulier Services
              </h1>

              <p className="text-black mt-6 text-lg leading-8">
                Fast, secure and efficient freight
                transportation solutions for businesses
                across the country.
              </p>

              <div className="flex flex-wrap gap-4 mt-10">

                <button className="bg-primary px-8 py-4 rounded-full text-black hover:scale-105 duration-300 cursor-pointer">
                  Get Free Quote
                </button>

                <button className="border border-black px-8 py-4 rounded-full text-black cursor-pointer hover:bg-black hover:text-white duration-300">
                  Our Services
                </button>

              </div>
            </motion.div>

            <motion.div
  animate={{
    y: [0, -20, 0]
  }}
  transition={{
    duration: 4,
    repeat: Infinity
  }}
  className="flex justify-center"
>
  <video
    autoPlay
    muted
    loop
    playsInline
    className="w-full max-w-2xl rounded-2xl shadow-2xl"
  >
    <source src={video} type="video/mp4" />
  </video>
</motion.div>
          </div>

        </div>

      </div>

      {/* WhatsApp */}

      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50"
      >
        <div className="bg-green-500 text-white p-4 rounded-full text-3xl shadow-xl hover:scale-110 duration-300">
          <FaWhatsapp />
        </div>
      </a>

    </section>
  );
};

export default Hero;