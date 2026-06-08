import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaTruck,
  FaUsers,
  FaHeadset,
  FaCheckCircle,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaTruck />,
    value: 500,
    suffix: "+",
    title: "Successful Deliveries",
  },
  {
    icon: <FaUsers />,
    value: 100,
    suffix: "+",
    title: "Happy Clients",
  },
  {
    icon: <FaHeadset />,
    value: 24,
    suffix: "/7",
    title: "Customer Support",
  },
  {
    icon: <FaCheckCircle />,
    value: 99,
    suffix: "%",
    title: "On-Time Delivery",
  },
];

const Counter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    const increment = end / (duration / 20);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [end, duration]);

  return count;
};

const Stats = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">
          <span className="text-primary font-semibold">
            OUR ACHIEVEMENTS
          </span>

          <h2 className="text-3xl md:text-5xl font-bold mt-4 text-slate-800">
  Trusted Logistics Partner
</h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Delivering reliable transportation and logistics
            solutions with excellence, safety, and customer
            satisfaction.
          </p>
        </div>

        {/* Stats Cards */}

     <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">

          {stats.map((item, index) => (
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
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-4 md:p-8 text-center hover:shadow-2xl hover:-translate-y-2 duration-300"
            >
              <div className="text-3xl md:text-5xl text-orange-500 flex justify-center mb-3 md:mb-5">
                {item.icon}
              </div>

              <h3 className="text-2xl md:text-4xl font-bold text-slate-800 mb-2">
                <Counter end={item.value} />
                {item.suffix}
              </h3>

              <p className="text-xs md:text-base text-gray-600 font-medium">
  {item.title}
</p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Stats;