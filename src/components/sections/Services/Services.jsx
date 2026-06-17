import Container from "../../ui/Container";

const services = [
  "Logo Design",
  "Brand Identity",
  "Packaging Design",
  "Advertising Design",
  "Social Media Design",
  "Print Design",
];

const Services = () => {
  return (
    <section className="py-28 bg-slate-950">
      <Container>

        <h2 className="text-4xl text-center text-white font-bold mb-16">
          Services
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service) => (
            <div
              key={service}
              className="p-8 border border-slate-800 rounded-3xl hover:border-violet-500 transition-all"
            >
              <h3 className="text-white text-xl font-semibold">
                {service}
              </h3>
            </div>
          ))}

        </div>
      </Container>
    </section>
  );
};

export default Services;