import Theme32NavBar from "../theme32/Theme32NavBar";
import Theme32Hero from "../theme32/Theme32Home/Theme32Hero";
import Theme32About from "../theme32/Theme32Home/Theme32About";
import Theme32Timeline from "../theme32/Theme32Home/Theme32Timeline";
import Theme32Leadership from "../theme32/Theme32Home/Theme32Leadership";
import Theme32Contact from "../theme32/Theme32Home/Theme32Contact";
import Theme32Footer from "../theme32/Theme32Footer";
import { Box } from "@mui/material";

const Index = () => {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Theme32NavBar />
      <Box component="main">
        <Theme32Hero />
        <Theme32About />
        <Theme32Timeline />
        <Theme32Leadership />
        <Theme32Contact />
      </Box>
      <Theme32Footer />
    </Box>
  );
};

export default Index;
