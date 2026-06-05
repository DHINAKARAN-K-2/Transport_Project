import {
  FaTruck,
  FaWarehouse,
  FaShippingFast,
} from "react-icons/fa";

const services = [
  {
    title: "Freight Transport",
    icon: <FaTruck />,
  },
  {
    title: "Warehouse Solutions",
    icon: <FaWarehouse />,
  },
  {
    title: "Express Delivery",
    icon: <FaShippingFast />,
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-gray-100"
    id="services" >

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center text-4xl font-bold mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-3 duration-300"
            >
              <div className="text-5xl text-orange-500 mb-4">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {service.title}
              </h3>

              <p className="text-gray-600 mt-3">
                Professional transportation and logistics
                solutions for businesses.
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;