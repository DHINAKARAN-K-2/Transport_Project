import {
  FaTruck,
  FaWarehouse,
  FaShippingFast,
  FaBoxes,
  FaRoute,
  FaTools,
} from "react-icons/fa";

const services = [
  {
    title: "Freight Transport",
    icon: <FaTruck />,
    description:
      "Reliable transportation solutions for goods across local and long-distance routes.",
  },
  {
    title: "Warehouse Solutions",
    icon: <FaWarehouse />,
    description:
      "Secure storage and inventory management services for businesses.",
  },
  {
    title: "Express Delivery",
    icon: <FaShippingFast />,
    description:
      "Fast and efficient delivery services ensuring on-time shipment.",
  },
  {
    title: "Supply Chain Management",
    icon: <FaBoxes />,
    description:
      "End-to-end logistics and supply chain solutions for seamless operations.",
  },
  {
    title: "Route Optimization",
    icon: <FaRoute />,
    description:
      "Advanced route planning to reduce costs and improve delivery efficiency.",
  },
  {
    title: "Heavy Equipment Transport",
    icon: <FaTools />,
    description:
      "Specialized transportation for industrial machinery and heavy equipment.",
  },
];
const Services = () => {
  return (
    <section className="py-20 bg-gray-100"
    id="services" >

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
  <span className="text-primary font-semibold">
    OUR SERVICES
  </span>

 <h2 className="text-3xl md:text-5xl font-bold mt-4">
    Logistics Solutions We Provide
  </h2>

<p className="text-gray-600 max-w-3xl mx-auto mt-5 text-sm md:text-base px-2">
    We offer comprehensive transportation and logistics
    services designed to meet the needs of businesses
    across various industries.
  </p>
</div>  
<div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-4 md:p-8 rounded-2xl shadow-lg hover:-translate-y-3 duration-300"
            >
              <div className="text-3xl md:text-5xl text-orange-500 mb-3 md:mb-4">
                {service.icon}
              </div>

              <h3 className="text-lg md:text-2xl font-bold">
                {service.title}
              </h3>

              <p className="text-gray-600 mt-2 md:mt-3 text-xs md:text-base leading-5 md:leading-7">
  {service.description}
</p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;