import { Button } from "@mui/material";
import { Box, Container, Grid, Typography } from "@mui/material";
import { ArrowRight, Award, Users, TrendingUp } from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const Theme32Hero = () => {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, hsl(210, 92%, 45%) 0%, hsl(145, 63%, 42%) 50%, hsl(43, 84%, 55%) 100%)",
            opacity: 0.9,
          }}
        />
      </Box>

      {/* Content */}
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 10, px: 3 }}>
        <Grid container spacing={6} alignItems="center">
          {/* Text Content */}
          <Grid item xs={12} lg={6}>
            <Box
              sx={{
                color: "white",
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: "medium", color: "warning.light" }}
                >
                  From Scientist to Healthcare Visionary
                </Typography>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: "3rem", lg: "4rem", xl: "5rem" },
                    fontWeight: "bold",
                    fontFamily: "Playfair Display, serif",
                    lineHeight: 1.1,
                  }}
                >
                  Dr. Arokiaswamy
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      background:
                        "linear-gradient(135deg, hsl(210, 92%, 45%) 0%, hsl(145, 63%, 42%) 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Velumani
                  </Box>
                </Typography>
                <Typography
                  variant="h4"
                  sx={{ color: "grey.200", fontWeight: "light" }}
                >
                  From Zero to Healthcare Hero
                </Typography>
              </Box>

              <Typography
                variant="h6"
                sx={{ color: "grey.300", maxWidth: 448, lineHeight: 1.6 }}
              >
                Transforming healthcare accessibility through innovation,
                entrepreneurship, and visionary leadership. The inspiring
                journey of building India's largest diagnostic chain from a
                single vision.
              </Typography>

              {/* Stats */}
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: "primary.main",
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Award sx={{ width: 24, height: 24, color: "white" }} />
                  </Box>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                      30+
                    </Typography>
                    <Typography variant="body2" sx={{ color: "grey.300" }}>
                      Years Innovation
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: "secondary.main",
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Users sx={{ width: 24, height: 24, color: "white" }} />
                  </Box>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                      10M+
                    </Typography>
                    <Typography variant="body2" sx={{ color: "grey.300" }}>
                      Lives Impacted
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: "warning.main",
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <TrendingUp
                      sx={{
                        width: 24,
                        height: 24,
                        color: "warning.contrastText",
                      }}
                    />
                  </Box>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                      ₹8000Cr+
                    </Typography>
                    <Typography variant="body2" sx={{ color: "grey.300" }}>
                      Company Valuation
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* CTA Buttons */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    bgcolor: "white",
                    color: "primary.main",
                    "&:hover": { bgcolor: "grey.100" },
                  }}
                >
                  Explore Journey
                  <ArrowRight sx={{ ml: 1, width: 20, height: 20 }} />
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: "white",
                    color: "white",
                    "&:hover": { bgcolor: "white", color: "primary.main" },
                  }}
                >
                  Book Speaking
                </Button>
              </Box>
            </Box>
          </Grid>

          {/* Portrait */}
          <Grid item xs={12} lg={6}>
            <Box sx={{ position: "relative" }}>
              <Box sx={{ position: "relative" }}>
                <Box
                  component="img"
                  src={heroPortrait}
                  alt="Dr. Arokiaswamy Velumani"
                  sx={{
                    width: "100%",
                    maxWidth: 400,
                    mx: "auto",
                    borderRadius: 4,
                    boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      transition: "transform 0.3s ease",
                    },
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: -24,
                    right: -24,
                    width: 96,
                    height: 96,
                    bgcolor: "warning.main",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ color: "warning.contrastText", fontWeight: "bold" }}
                  >
                    CEO
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Scroll Indicator */}
      <Box
        sx={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          color: "white",
        }}
      >
        <Box sx={{ animation: "bounce 2s infinite" }}>
          <Box
            sx={{
              width: 24,
              height: 40,
              border: "2px solid white",
              borderRadius: 4,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: 4,
                height: 12,
                bgcolor: "white",
                borderRadius: 2,
                mt: 1.5,
                animation: "pulse 2s infinite",
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Theme32Hero;