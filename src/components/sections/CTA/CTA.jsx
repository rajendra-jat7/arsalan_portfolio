import Container from "../../ui/Container";

const CTA = () => {
  return (
    <section className="py-28 bg-slate-950">

      <Container>

        <div className="bg-gradient-to-r from-violet-700 to-purple-900 rounded-3xl p-16 text-center">

          <h2 className="text-5xl font-bold text-white">
            Have a Project in Mind?
          </h2>

          <p className="text-slate-200 mt-6">
            Let's create something amazing together.
          </p>

          <button className="mt-8 bg-white text-black px-8 py-4 rounded-full">
            Start A Project
          </button>

        </div>

      </Container>

    </section>
  );
};

export default CTA;