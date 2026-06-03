function Services() {

  const services = [
    {
      title: "Truck Transport",
      desc: "Fast delivery across cities"
    },
    {
      title: "Cargo Service",
      desc: "Secure cargo handling"
    },
    {
      title: "Warehouse",
      desc: "Safe storage facilities"
    }
  ];

  return (
    <section className="py-20 text-center">

      <h2 className="text-4xl font-bold mb-10">
        Our Services
      </h2>

      <div className="flex justify-center gap-10 flex-wrap">

        {services.map((item, index) => (
          <div
            key={index}
            className="w-64 shadow-lg p-6 rounded-lg"
          >
            <h3 className="text-2xl font-semibold mb-3">
              {item.title}
            </h3>

            <p>{item.desc}</p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Services;