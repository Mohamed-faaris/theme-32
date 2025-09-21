import { Card, CardContent, Chip } from "@mui/material";
import { Box, Container, Typography, Grid } from "@mui/material";
import { keyframes } from "@mui/material/styles";

const Theme32Timeline = () => {
  // Define keyframes for animations
  const fadeInUp = keyframes`
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  `;

  const slideInRight = keyframes`
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  `;

  const milestones = [
    {
      year: "1955",
      title: "Humble Beginnings",
      description:
        "Born in a small village in Tamil Nadu, India, to a family of modest means",
      category: "Early Life",
      color: "primary",
    },
    {
      year: "1979",
      title: "Scientific Foundation",
      description:
        "Completed PhD in Biochemistry, establishing strong scientific credentials",
      category: "Education",
      color: "primary",
    },
    {
      year: "1979-1994",
      title: "BARC Research Years",
      description:
        "15 years of pioneering research at Bhabha Atomic Research Centre in nuclear medicine",
      category: "Research",
      color: "secondary",
    },
    {
      year: "1996",
      title: "Thyrocare Foundation",
      description:
        "Founded Thyrocare Technologies with ₹1 lakh, starting the healthcare revolution",
      category: "Entrepreneurship",
      color: "warning",
    },
    {
      year: "2000-2010",
      title: "Rapid Expansion",
      description:
        "Built nationwide network of diagnostic centers, making healthcare accessible",
      category: "Growth",
      color: "primary",
    },
    {
      year: "2016",
      title: "IPO Success",
      description:
        "Thyrocare went public, achieving remarkable valuation and market recognition",
      category: "Milestone",
      color: "secondary",
    },
    {
      year: "2021",
      title: "Strategic Partnership",
      description:
        "PharmEasy acquired majority stake, valuing company at ₹8,000+ crores",
      category: "Achievement",
      color: "warning",
    },
    {
      year: "Present",
      title: "Mentorship & Legacy",
      description:
        "Actively mentoring entrepreneurs and sharing wisdom through speaking engagements",
      category: "Leadership",
      color: "primary",
    },
  ];

  return (
    <Box
      component="section"
      id="journey"
      sx={{ py: 10, bgcolor: "background.paper" }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 1024, mx: "auto" }}>
          {/* Header */}
          <Box
            sx={{
              textAlign: "center",
              mb: 8,
              animation: `${fadeInUp} 0.8s ease-out`,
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
              Entrepreneurial Journey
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
              A timeline of transformation from a small-town scientist to a
              healthcare visionary, building one of India's most successful
              diagnostic companies.
            </Typography>
          </Box>

          {/* Timeline */}
          <Box sx={{ position: "relative" }}>
            {/* Timeline Line */}
            <Box
              sx={{
                position: "absolute",
                left: 32,
                top: 0,
                bottom: 0,
                width: 2,
                background:
                  "linear-gradient(to bottom, hsl(210, 92%, 45%) 0%, hsl(145, 63%, 42%) 50%, hsl(43, 84%, 55%) 100%)",
              }}
            />

            {/* Timeline Items (responsive grid) */}
            <Grid container spacing={4}>
              {milestones.map((milestone, index) => (
                <Grid
                  item
                  key={index}
                  xs={12}
                  sm={6}
                  md={4}
                  sx={{ position: "relative" }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      pl: 8,
                      animation: `${slideInRight} 0.8s ease-out forwards`,
                      animationDelay: `${index * 0.1}s`,
                      opacity: 0,
                    }}
                  >
                    {/* Timeline Dot (kept for visual continuity) */}
                    <Box
                      sx={{
                        position: "absolute",
                        left: 24,
                        top: 16,
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        bgcolor: `${milestone.color}.main`,
                        border: 2,
                        borderColor: "background.paper",
                        boxShadow: 2,
                      }}
                    />

                    <Card
                      sx={{
                        ml: 4,
                        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
                        },
                      }}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                            alignItems: { sm: "center" },
                            justifyContent: "space-between",
                            mb: 2,
                            gap: 1,
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1.5,
                            }}
                          >
                            <Typography
                              variant="h4"
                              sx={{
                                fontWeight: "bold",
                                fontFamily: "Playfair Display, serif",
                                color: "primary.main",
                              }}
                            >
                              {milestone.year}
                            </Typography>
                            <Chip
                              label={milestone.category}
                              variant="outlined"
                              size="small"
                              color={milestone.color}
                            />
                          </Box>
                        </Box>

                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: "bold",
                            fontFamily: "Playfair Display, serif",
                            color: "text.primary",
                            mb: 1.5,
                          }}
                        >
                          {milestone.title}
                        </Typography>

                        <Typography
                          variant="body1"
                          sx={{
                            color: "text.secondary",
                            lineHeight: 1.6,
                          }}
                        >
                          {milestone.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Call to Action */}
          <Box sx={{ textAlign: "center", mt: 8 }}>
            <Card
              sx={{
                background:
                  "linear-gradient(135deg, hsl(210, 92%, 45%) 0%, hsl(145, 63%, 42%) 100%)",
                color: "white",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
                },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: "bold",
                    fontFamily: "Playfair Display, serif",
                    mb: 2,
                  }}
                >
                  The Journey Continues
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: "rgba(255, 255, 255, 0.9)",
                    mb: 3,
                    maxWidth: 512,
                    mx: "auto",
                    lineHeight: 1.6,
                  }}
                >
                  From startup struggles to IPO success, every milestone
                  represents countless lives impacted and a healthcare system
                  transformed.
                </Typography>
                <Chip
                  label="30+ Years of Innovation"
                  color="secondary"
                  sx={{
                    fontSize: "1.125rem",
                    px: 3,
                    py: 1,
                    bgcolor: "secondary.main",
                    color: "secondary.contrastText",
                  }}
                />
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Theme32Timeline;
