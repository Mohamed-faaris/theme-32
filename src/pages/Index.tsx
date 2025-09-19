import Theme24NavBar from "../../Theme24NavBar";
import Theme24Hero from "../../Theme24Home/Theme24Hero";
import Theme24About from "../../Theme24Home/Theme24About";
import Theme24Timeline from "../../Theme24Home/Theme24Timeline";
import Theme24Leadership from "../../Theme24Home/Theme24Leadership";
import Theme24Contact from "../../Theme24Home/Theme24Contact";
import Theme24Footer from "../../Theme24Footer";
import { Box } from "@mui/material";

const Index = () => {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Theme24NavBar />
      <Box component="main">
        <Theme24Hero />
        <Theme24About />
        <Theme24Timeline />
        <Theme24Leadership />
        <Theme24Contact />
      </Box>
      <Theme24Footer />
    </Box>
  );
};

export default Index;
