import { Link } from "react-router-dom";
import Container from "../../ui/Container";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <Container>
        <div className="flex items-center justify-between h-20">
          <Link to="/">
            <h1 className="text-white text-2xl font-bold">
              TS Group
            </h1>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-slate-300">
            <Link to="/">Home</Link>

            <Link to="/about">About</Link>

            <Link to="/services">Services</Link>

            <Link to="/portfolio">Portfolio</Link>

            <Link to="/contact">Contact</Link>
          </nav>

          <Link
            to="/contact"
            className="hidden md:block bg-violet-600 hover:bg-violet-700 transition-all text-white px-5 py-3 rounded-full"
          >
            Let's Talk
          </Link>
        </div>
      </Container>
    </header>
  );
};

export default Navbar;