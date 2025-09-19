import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import Leadership from "@/components/Leadership";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Box } from "@mui/material";

const Index = () => {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Navigation />
      <Box component="main">
        <Hero />
        <About />
        <Timeline />
        <Leadership />
        <Contact />
      </Box>
      <Footer />
    </Box>
  );
};

export default Index;
