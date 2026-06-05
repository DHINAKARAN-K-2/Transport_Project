import { FaTruck, FaUsers, FaHeadset, FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";

const stats = [
  {
    icon: <FaTruck />,
    value: "500+",
    title: "Successful Deliveries",
  },
  {
    icon: <FaUsers />,
    value: "100+",
    title: "Happy Clients",
  },
  {
    icon: <FaHeadset />,
    value: "24/7",
    title: "Customer Support",
  },
  {
    icon: <FaCheckCircle />,
    value: "99%",
    title: "On-Time Delivery",
  },
];

const Stats = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl hover:-translate-y-2 duration-300"
            >
              <div className="text-5xl text-orange-500 flex justify-center mb-4">
                {item.icon}
              </div>

              <h2 className="text-4xl font-bold text-slate-800 mb-2">
                {item.value}
              </h2>

              <p className="text-gray-600">{item.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;