import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  TextField,
  Box,
  Container,
  Grid,
  Link,
} from "@mui/material";
import { Button } from "@mui/material";
import { Mail, Phone, MapPin, Calendar, Linkedin, Twitter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you soon.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "contact@drvelumani.com",
      link: "mailto:contact@drvelumani.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 98765 43210",
      link: "tel:+919876543210",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Mumbai, India",
      link: "#",
    },
    {
      icon: Calendar,
      title: "Speaking Inquiries",
      value: "Schedule a Call",
      link: "#",
    },
  ];

  const socialLinks = [
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
  ];

  return (
    <Box
      id="contact"
      component="section"
      sx={{
        py: 10,
        backgroundColor: "background.default",
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 1200, mx: "auto" }}>
          {/* Header */}
          <Box
            sx={{
              textAlign: "center",
              mb: 8,
              animation: "fadeInUp 0.6s ease-out",
            }}
          >
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2.5rem", lg: "3rem" },
                fontWeight: "bold",
                fontFamily: "Playfair Display, serif",
                color: "text.primary",
                mb: 3,
              }}
            >
              Get in Touch
            </Typography>
            <Typography
              variant="h5"
              sx={{
                color: "text.secondary",
                maxWidth: 800,
                mx: "auto",
                lineHeight: 1.6,
              }}
            >
              Connect for speaking engagements, mentorship opportunities, media
              interviews, or to discuss how we can work together to drive
              positive change.
            </Typography>
          </Box>

          <Grid container spacing={6}>
            {/* Contact Form */}
            <Grid item xs={12} lg={6}>
              <Card
                sx={{
                  height: "100%",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  animation: "fadeInUp 0.6s ease-out",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: 4,
                  },
                }}
              >
                <CardHeader>
                  <Typography
                    variant="h5"
                    component="h2"
                    sx={{ fontFamily: "Playfair Display, serif" }}
                  >
                    Send a Message
                  </Typography>
                </CardHeader>
                <CardContent>
                  <Box
                    component="form"
                    onSubmit={handleSubmit}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 3,
                    }}
                  >
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Name *"
                          variant="outlined"
                          fullWidth
                          required
                          value={formData.name}
                          onChange={handleChange}
                          name="name"
                          placeholder="Your full name"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Email *"
                          variant="outlined"
                          fullWidth
                          required
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          name="email"
                          placeholder="your@email.com"
                        />
                      </Grid>
                    </Grid>

                    <TextField
                      label="Subject *"
                      variant="outlined"
                      fullWidth
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      name="subject"
                      placeholder="What would you like to discuss?"
                    />

                    <TextField
                      label="Message *"
                      variant="outlined"
                      fullWidth
                      required
                      multiline
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      name="message"
                      placeholder="Tell us more about your inquiry..."
                    />

                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      fullWidth
                      sx={{ mt: 2 }}
                    >
                      Send Message
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Contact Information */}
            <Grid item xs={12} lg={6}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  animation: "slideInRight 0.6s ease-out",
                }}
              >
                <Card
                  sx={{
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: 4,
                    },
                  }}
                >
                  <CardHeader>
                    <Typography
                      variant="h5"
                      component="h2"
                      sx={{ fontFamily: "Playfair Display, serif" }}
                    >
                      Contact Information
                    </Typography>
                  </CardHeader>
                  <CardContent
                    sx={{ display: "flex", flexDirection: "column", gap: 3 }}
                  >
                    {contactInfo.map((info, index) => (
                      <Box
                        key={index}
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            backgroundColor: "primary.main",
                            borderRadius: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <info.icon size={24} style={{ color: "white" }} />
                        </Box>
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: "bold", color: "text.primary" }}
                          >
                            {info.title}
                          </Typography>
                          <Link
                            href={info.link}
                            sx={{
                              color: "text.secondary",
                              textDecoration: "none",
                              "&:hover": {
                                color: "primary.main",
                              },
                              transition: "color 0.3s ease",
                            }}
                          >
                            {info.value}
                          </Link>
                        </Box>
                      </Box>
                    ))}
                  </CardContent>
                </Card>

                {/* Social Media */}
                <Card
                  sx={{
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: 4,
                    },
                  }}
                >
                  <CardHeader>
                    <Typography
                      variant="h5"
                      component="h2"
                      sx={{ fontFamily: "Playfair Display, serif" }}
                    >
                      Follow & Connect
                    </Typography>
                  </CardHeader>
                  <CardContent>
                    <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                      {socialLinks.map((social, index) => (
                        <Link
                          key={index}
                          href={social.href}
                          sx={{
                            width: 48,
                            height: 48,
                            backgroundColor: "secondary.main",
                            borderRadius: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            textDecoration: "none",
                            transition: "background-color 0.3s ease",
                            "&:hover": {
                              backgroundColor: "secondary.dark",
                            },
                          }}
                          aria-label={social.label}
                        >
                          <social.icon size={24} style={{ color: "white" }} />
                        </Link>
                      ))}
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
                      Stay updated with latest insights, speaking engagements,
                      and thought leadership content.
                    </Typography>
                  </CardContent>
                </Card>

                {/* Speaking Engagement CTA */}
                <Card
                  sx={{
                    background:
                      "linear-gradient(90deg, #388e3c 0%, #ff9800 100%)",
                    color: "white",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: 4,
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: "bold",
                        fontFamily: "Playfair Display, serif",
                        mb: 1.5,
                      }}
                    >
                      Book Speaking Engagement
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "rgba(255, 255, 255, 0.9)", mb: 2 }}
                    >
                      Inspire your audience with insights from a proven
                      entrepreneur and healthcare visionary.
                    </Typography>
                    <Button variant="contained" color="secondary" fullWidth>
                      Check Availability
                    </Button>
                  </CardContent>
                </Card>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Contact;
