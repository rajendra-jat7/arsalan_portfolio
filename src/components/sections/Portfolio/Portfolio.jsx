import Container from "../../ui/Container";

import project1 from "../../../assets/images/telephone-point.jpeg";
import project2 from "../../../assets/images/kuality.jpeg";
import project3 from "../../../assets/images/spinoscopy.jpeg";

const projects = [
  {
    title: "Telephone Point",
    image: project1,
  },
  {
    title: "Kuality Packaging",
    image: project2,
  },
  {
    title: "Spinoscopy Event",
    image: project3,
  },
];

const Portfolio = () => {
  return (
    <section className="py-28 bg-slate-900">
      <Container>

        <h2 className="text-4xl text-center text-white font-bold mb-16">
          Featured Projects
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="overflow-hidden rounded-3xl border border-slate-800"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-[350px] object-cover"
              />

              <div className="p-6">
                <h3 className="text-white text-xl">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}

        </div>

      </Container>
    </section>
  );
};

export default Portfolio;