import FadeUp from "../../ui/FadeUp";

const SectionHeading = ({
  subtitle,
  title,
  description,
}) => {
  return (
    <FadeUp>
    <div className="text-center max-w-3xl mx-auto mb-16">
      <span className="text-violet-500 font-medium">
        {subtitle}
      </span>

      <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3">
        {title}
      </h2>

      {description && (
        <p className="text-slate-400 mt-5">
          {description}
        </p>
      )}
    </div>
    </FadeUp>
  );
};

export default SectionHeading;