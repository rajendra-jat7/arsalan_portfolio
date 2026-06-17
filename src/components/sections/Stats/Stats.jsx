import Container from "../../ui/Container";

const stats = [
  {
    number: "100+",
    label: "Projects Completed",
  },
  {
    number: "50+",
    label: "Happy Clients",
  },
  {
    number: "5+",
    label: "Years Experience",
  },
];

const Stats = () => {
  return (
    <section className="py-20 bg-slate-900">
      <Container>
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((item, index) => (
            <div
              key={index}
              className="text-center"
            >
              <h2 className="text-5xl font-bold text-violet-500">
                {item.number}
              </h2>

              <p className="text-slate-400 mt-3">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Stats;