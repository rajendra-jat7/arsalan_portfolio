import Container from "../../ui/Container";
import SectionHeading from "../../ui/SectionHeading/SectionHeading";

const industries = [
  "Education",
  "Healthcare",
  "Furniture",
  "Retail",
  "Corporate",
  "Events",
  "Advertising",
  "Manufacturing",
];

const Industries = () => {
  return (
    <section className="py-28 bg-slate-900">

      <Container>

        <SectionHeading
          subtitle="Industries"
          title="Industries I Serve"
        />

        <div className="grid md:grid-cols-4 gap-6">

          {industries.map((industry) => (
            <div
              key={industry}
              className="border border-slate-700 rounded-2xl p-6 text-center text-white hover:border-violet-500 transition-all"
            >
              {industry}
            </div>
          ))}

        </div>

      </Container>

    </section>
  );
};

export default Industries;