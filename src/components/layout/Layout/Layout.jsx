import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import WhatsAppButton from "../../ui/WhatsAppButton";

const Layout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <WhatsAppButton/>
      <Footer />
    </>
  );
};

export default Layout;