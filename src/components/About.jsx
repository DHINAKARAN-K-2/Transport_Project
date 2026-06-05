const About = () => {
  return (
    <section className="py-20" id="about" >

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10">

        <img
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
          alt=""
          className="rounded-3xl"
        />

        <div>
          <h2 className="text-4xl font-bold mb-6">
            About P2P Haulier & Services
          </h2>

          <p className="text-gray-600 leading-8">
            We provide professional transport,
            logistics and freight solutions.
            Our mission is delivering cargo safely,
            efficiently and on time while maintaining
            the highest standards of customer service.
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;