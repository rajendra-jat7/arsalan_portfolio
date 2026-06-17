import Container from "../../ui/Container";

const services = [
  {
    title: "Logo Design",
    desc: "Strategic logo systems for brands.",
    icon: "🎨",
  },
  {
    title: "Brand Identity",
    desc: "Complete visual identity systems.",
    icon: "🚀",
  },
  {
    title: "Packaging Design",
    desc: "Packaging that drives sales.",
    icon: "📦",
  },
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
            <div className="group border border-slate-700 rounded-3xl p-8 hover:border-violet-500 transition-all">

  <div className="text-4xl mb-6">
    {service.icon}
  </div>

  <h3 className="text-2xl font-bold text-white">
    {service.title}
  </h3>

  <p className="text-slate-400 mt-4">
    {service.desc}
  </p>

  <span className="text-violet-500 mt-6 block">
    Learn More →
  </span>

</div>
          ))}

        </div>
      </Container>
    </section>
  );
};

export default Services;