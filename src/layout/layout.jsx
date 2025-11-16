import { Box } from "@mui/material";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Layout = ({ children }) => {
  return (
    <>
      <Navbar />
      <Box sx={{ minHeight: "80vh" }}>{children}</Box>
      <Footer />
    </>
  );
};

export default Layout;
