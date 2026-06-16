import Container from "../../ui/Container";

import profileImage from "../../../assets/images/arsalan.png";

const Hero = () => {
  return (
    <section className="min-h-screen bg-slate-950 text-white flex items-center">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <span className="inline-block bg-violet-600/20 text-violet-400 px-4 py-2 rounded-full">
              Graphic Designer • Brand Designer
            </span>

            <h1 className="text-5xl lg:text-7xl font-bold mt-6 leading-tight">
              Arsalan
              <span className="block text-violet-500">
                Siddique
              </span>
            </h1>

            <p className="text-slate-300 text-lg mt-6 max-w-xl">
              Helping businesses, startups, schools,
              events and corporate brands create
              impactful visual experiences through
              branding, advertising and creative design.
            </p>

            <div className="flex gap-4 mt-8">
              <button className="bg-violet-600 px-6 py-3 rounded-full">
                View Work
              </button>

              <button className="border border-slate-700 px-6 py-3 rounded-full">
                Contact Me
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">

              <div className="absolute -inset-4 bg-violet-600 blur-3xl opacity-30 rounded-full"></div>

              <img
                src={profileImage}
                alt="Arsalan Siddique"
                className="relative w-[400px] rounded-3xl"
              />
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default Hero;