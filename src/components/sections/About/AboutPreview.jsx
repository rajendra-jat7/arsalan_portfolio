import Container from "../../ui/Container";
import SectionHeading from "../../ui/SectionHeading/SectionHeading";

import profileImage from "../../../assets/images/arsalan.png";

const AboutPreview = () => {
  return (
    <section className="py-28 bg-slate-950">
      <Container>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <img
              src={profileImage}
              alt="Arsalan"
              className="rounded-3xl"
            />
          </div>

          <div>

            <span className="text-violet-500">
              About Me
            </span>

            <h2 className="text-4xl font-bold text-white mt-4">
              Designing Visual Experiences
              That Leave A Lasting Impression
            </h2>

            <p className="text-slate-400 mt-6 leading-8">
              With 5 years of experience in graphic
              design, branding, packaging and
              advertising, I help businesses
              communicate their ideas through
              creative and impactful visuals.
            </p>

            <button className="mt-8 bg-violet-600 px-6 py-3 rounded-full text-white">
              More About Me
            </button>

          </div>

        </div>

      </Container>
    </section>
  );
};

export default AboutPreview;