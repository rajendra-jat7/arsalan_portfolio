import Container from "../../ui/Container";

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-10">
      <Container>
        <div className="text-center">
          <h2 className="text-white text-xl font-semibold">
            Arsalan Siddique
          </h2>

          <p className="text-slate-400 mt-2">
            Transforming Ideas Into Stunning Visuals
          </p>

          <p className="text-slate-500 mt-6">
            © 2026 TS Group Of Advertising Service
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;