import { Card, CardContent } from "@mui/material";
import { Box, Container, Typography, Grid } from "@mui/material";
import { Microscope, Rocket, Heart, Trophy } from "lucide-react";

const Theme32About = () => {
  const highlights = [
    {
      icon: Microscope,
      title: "Scientific Foundation",
      description:
        "PhD in Biochemistry, pioneering research at BARC with nuclear medicine expertise",
      color: "bg-primary",
    },
    {
      icon: Rocket,
      title: "Entrepreneurial Vision",
      description:
        "Founded Thyrocare Technologies, transforming diagnostic healthcare accessibility",
      color: "bg-secondary",
    },
    {
      icon: Heart,
      title: "Social Impact",
      description:
        "Made healthcare diagnostics affordable for millions across India",
      color: "bg-accent",
    },
    {
      icon: Trophy,
      title: "Industry Leadership",
      description:
        "Built India's largest diagnostic chain through innovation and determination",
      color: "bg-primary",
    },
  ];

  return (
    <Box component="section" id="about" sx={{ py: 10, bgcolor: "grey.100" }}>
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 1024, mx: "auto" }}>
          {/* Header */}
          <Box sx={{ textAlign: "center", mb: 8 }}>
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
              The Man Behind the Vision
            </Typography>
            <Typography
              variant="h5"
              sx={{
                color: "text.secondary",
                maxWidth: 768,
                mx: "auto",
                lineHeight: 1.6,
              }}
            >
              From a humble beginning in Tamil Nadu to building a healthcare
              empire, Dr. Velumani's journey embodies the spirit of innovation,
              perseverance, and social impact.
            </Typography>
          </Box>

          {/* Story Content */}
          <Grid container spacing={6} alignItems="center" sx={{ mb: 8 }}>
            <Grid item xs={12} lg={6}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: "bold",
                    fontFamily: "Playfair Display, serif",
                    color: "text.primary",
                  }}
                >
                  From Scientist to Entrepreneur
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    color: "text.secondary",
                    lineHeight: 1.7,
                  }}
                >
                  <Typography>
                    Born into a family of modest means, Dr. Arokiaswamy
                    Velumani's journey began with an unwavering commitment to
                    education and scientific excellence. His pursuit of
                    knowledge led him to earn a PhD in Biochemistry and
                    establish himself as a respected researcher at the Bhabha
                    Atomic Research Centre (BARC).
                  </Typography>
                  <Typography>
                    The transition from scientist to entrepreneur wasn't just a
                    career change—it was a calling to democratize healthcare.
                    Recognizing the gap in affordable diagnostic services, he
                    founded Thyrocare Technologies with a vision to make quality
                    healthcare accessible to every Indian.
                  </Typography>
                  <Typography>
                    Today, Thyrocare stands as India's largest diagnostic chain,
                    a testament to his belief that innovation combined with
                    affordability can transform lives and build sustainable
                    businesses.
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} lg={6}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
                {highlights.map((highlight, index) => (
                  <div
                    key={index}
                    style={{ flex: "1 1 calc(50% - 8px)", minWidth: "200px" }}
                  >
                    <div
                      style={{
                        borderRadius: "8px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                        padding: "24px",
                        textAlign: "center",
                        transition: "transform 0.3s ease",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.transform = "translateY(-4px)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.transform = "translateY(0)")
                      }
                    >
                      <div
                        style={{
                          width: "64px",
                          height: "64px",
                          borderRadius: "8px",
                          backgroundColor:
                            highlight.color === "bg-primary"
                              ? "#1976d2"
                              : highlight.color === "bg-secondary"
                              ? "#dc004e"
                              : "#ff9800",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          margin: "0 auto 16px",
                        }}
                      >
                        <highlight.icon
                          style={{
                            width: "32px",
                            height: "32px",
                            color: "white",
                          }}
                        />
                      </div>
                      <h6
                        style={{
                          fontWeight: "600",
                          color: "#000",
                          margin: "0 0 8px",
                          fontSize: "1.25rem",
                        }}
                      >
                        {highlight.title}
                      </h6>
                      <p
                        style={{
                          color: "#666",
                          lineHeight: "1.6",
                          margin: "0",
                          fontSize: "0.875rem",
                        }}
                      >
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Grid>
          </Grid>

          {/* Philosophy */}
          <Card
            sx={{
              bgcolor: "primary.main",
              color: "primary.contrastText",
              "&:hover": {
                transform: "translateY(-4px)",
                transition: "transform 0.3s ease",
              },
            }}
          >
            <CardContent sx={{ p: { xs: 4, lg: 6 }, textAlign: "center" }}>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: "bold",
                  fontFamily: "Playfair Display, serif",
                  mb: 3,
                }}
              >
                "Success is not just about building wealth, it's about building
                a better world for everyone."
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  color: "primary.contrastText",
                  opacity: 0.9,
                  maxWidth: 512,
                  mx: "auto",
                }}
              >
                This philosophy drives every decision, every innovation, and
                every initiative that Dr. Velumani undertakes, making him not
                just a successful entrepreneur but a true leader in social
                impact.
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
};

export default Theme32About;
