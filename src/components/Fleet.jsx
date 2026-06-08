import { motion } from "framer-motion";
import container from "../assets/container.jpg";
import heavytruck from "../assets/heavy truck.jpg";
import heavyequipment from "../assets/heavyequipment.jpg";
import van from "../assets/cargovan.png";
const fleetData = [
  {
    image: heavytruck,
    title: "Heavy Duty Trucks",
    description:
      "Reliable heavy-duty trucks for long-distance freight transportation and bulk cargo delivery.",
  },
  {
    image: van,
    title: "Cargo Vans",
    description:
      "Fast and efficient delivery vans for local and regional logistics operations.",
  },
  {
    image: container,
    title: "Container Transport",
    description:
      "Secure container transportation solutions for industrial and commercial shipments.",
  },
  {
    image: heavyequipment,
    title: "Heavy Equipment Carriers",
    description:
      "Specialized transport vehicles for construction and industrial equipment.",
  },
];

const Fleet = () => {
  return (
    <section
      id="fleet"
      className="py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">
          <span className="text-primary font-semibold">
            OUR FLEET
          </span>

         <h2 className="text-3xl md:text-5xl font-bold text-dark mt-3">
            Modern Transport Fleet
          </h2>

          <p className="text-gray-600 mt-4 md:mt-5 max-w-3xl mx-auto text-sm md:text-base px-2">
            Our fleet is equipped with modern vehicles designed
            to handle transportation, logistics, and supply chain
            operations efficiently and safely.
          </p>
        </div>

        {/* Fleet Cards */}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">

          {fleetData.map((fleet, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-300"
            >
              <img
                src={fleet.image}
                alt={fleet.title}
               className="w-full h-28 md:h-60 object-cover"
              />

              <div className="p-3 md:p-6">
               <h3 className="text-sm md:text-xl font-bold text-dark mb-2 md:mb-3">
                  {fleet.title}
                </h3>

                <p className="text-gray-600 text-[11px] md:text-sm leading-4 md:leading-7">
                  {fleet.description}
                </p>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Fleet;