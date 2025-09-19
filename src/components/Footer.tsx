import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
} from "@mui/material";
import { Linkedin, Twitter, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    "Quick Links": [
      { label: "About", href: "#about" },
      { label: "Journey", href: "#journey" },
      { label: "Leadership", href: "#leadership" },
      { label: "Speaking", href: "#speaking" },
    ],
    Resources: [
      { label: "Articles", href: "#" },
      { label: "Interviews", href: "#" },
      { label: "Media Kit", href: "#" },
      { label: "Press Releases", href: "#" },
    ],
    Connect: [
      { label: "Contact", href: "#contact" },
      { label: "Speaking Inquiries", href: "#" },
      { label: "Mentorship", href: "#" },
      { label: "Partnerships", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Mail, label: "Email", href: "mailto:contact@drvelumani.com" },
  ];

  return (
    <Box component="footer" sx={{ bgcolor: "grey.900", color: "white" }}>
      <Container maxWidth="lg" sx={{ py: 8, px: 3 }}>
        <Grid container spacing={4}>
          {/* Brand Section */}
          <Grid item xs={12} lg={4}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                fontFamily: "Playfair Display, serif",
                mb: 2,
              }}
            >
              Dr. A. Velumani
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "grey.300", mb: 3, lineHeight: 1.6 }}
            >
              Healthcare visionary, entrepreneur, and mentor dedicated to making
              quality healthcare accessible to all while inspiring the next
              generation of innovators.
            </Typography>
            <Box sx={{ display: "flex", gap: 2 }}>
              {socialLinks.map((social, index) => (
                <IconButton
                  key={index}
                  href={social.href}
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.1)",
                    color: "white",
                    "&:hover": { bgcolor: "primary.main" },
                  }}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <Grid item xs={12} sm={6} lg={2} key={category}>
              <Typography variant="h6" sx={{ fontWeight: "semibold", mb: 2 }}>
                {category}
              </Typography>
              <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
                {links.map((link, index) => (
                  <Box component="li" key={index} sx={{ mb: 1.5 }}>
                    <Link
                      href={link.href}
                      sx={{
                        color: "grey.300",
                        textDecoration: "none",
                        "&:hover": { color: "white" },
                      }}
                    >
                      {link.label}
                    </Link>
                  </Box>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Bottom Section */}
        <Divider sx={{ bgcolor: "rgba(255, 255, 255, 0.1)", my: 6 }} />
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              color: "grey.300",
            }}
          >
            <Typography variant="body2">
              © {currentYear} Dr. Arokiaswamy Velumani. Made with
            </Typography>
            <Heart size={16} sx={{ color: "red.500" }} />
            <Typography variant="body2">for healthcare innovation.</Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 3 }}>
            <Link
              href="#"
              sx={{
                color: "grey.300",
                textDecoration: "none",
                "&:hover": { color: "white" },
                fontSize: "0.875rem",
              }}
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              sx={{
                color: "grey.300",
                textDecoration: "none",
                "&:hover": { color: "white" },
                fontSize: "0.875rem",
              }}
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              sx={{
                color: "grey.300",
                textDecoration: "none",
                "&:hover": { color: "white" },
                fontSize: "0.875rem",
              }}
            >
              Sitemap
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
