import {
  Card,
  CardContent,
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Chip,
} from "@mui/material";
import { BookOpen, Mic, Video, Users } from "lucide-react";

const Leadership = () => {
  const content = [
    {
      icon: BookOpen,
      title: "Articles & Insights",
      description:
        "Thought-provoking articles on entrepreneurship, healthcare innovation, and leadership",
      count: "50+ Articles",
      color: "primary.main",
    },
    {
      icon: Mic,
      title: "Podcast Appearances",
      description:
        "Sharing wisdom and experiences on leading business and entrepreneurship podcasts",
      count: "25+ Episodes",
      color: "secondary.main",
    },
    {
      icon: Video,
      title: "Video Interviews",
      description:
        "In-depth discussions on building sustainable businesses and social impact",
      count: "30+ Videos",
      color: "warning.main",
    },
    {
      icon: Users,
      title: "Mentorship Programs",
      description:
        "Guiding the next generation of entrepreneurs through structured mentorship",
      count: "100+ Mentees",
      color: "primary.main",
    },
  ];

  const topics = [
    "Entrepreneurial Mindset & Resilience",
    "Healthcare Innovation & Accessibility",
    "Building Scalable Business Models",
    "Leadership in Crisis Management",
    "Social Impact Through Business",
    "From Research to Entrepreneurship",
  ];

  return (
    <Box
      id="leadership"
      component="section"
      sx={{
        py: 10,
        backgroundColor: "grey.50",
        "@media (prefers-color-scheme: dark)": {
          backgroundColor: "grey.900",
        },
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
              Thought Leadership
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
              Sharing decades of entrepreneurial wisdom, scientific insights,
              and leadership experience to inspire and guide the next generation
              of innovators.
            </Typography>
          </Box>

          {/* Content Types */}
          <Grid container spacing={3} sx={{ mb: 8 }}>
            {content.map((item, index) => (
              <Grid item xs={12} md={6} lg={3} key={index}>
                <Card
                  sx={{
                    height: "100%",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    animation: `scaleIn 0.6s ease-out ${index * 0.1}s both`,
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: 4,
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      p: 3,
                      textAlign: "center",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        backgroundColor: item.color,
                        borderRadius: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                        mb: 2,
                      }}
                    >
                      <item.icon size={32} style={{ color: "white" }} />
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: "bold", color: "text.primary", mb: 1 }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        mb: 2,
                        lineHeight: 1.5,
                        flexGrow: 1,
                      }}
                    >
                      {item.description}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "primary.main", fontWeight: "bold" }}
                    >
                      {item.count}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Featured Content */}
          <Grid container spacing={6} sx={{ mb: 8, alignItems: "center" }}>
            <Grid item xs={12} lg={6}>
              <Box sx={{ animation: "fadeInUp 0.6s ease-out" }}>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: "bold",
                    fontFamily: "Playfair Display, serif",
                    color: "text.primary",
                    mb: 3,
                  }}
                >
                  Key Speaking Topics
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: "text.secondary", lineHeight: 1.6, mb: 3 }}
                >
                  Dr. Velumani's speaking engagements cover a wide range of
                  topics that blend scientific rigor with entrepreneurial
                  wisdom, offering audiences practical insights from his
                  remarkable journey.
                </Typography>
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
                >
                  {topics.map((topic, index) => (
                    <Box
                      key={index}
                      sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                    >
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          backgroundColor: "primary.main",
                          borderRadius: "50%",
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        variant="body1"
                        sx={{ color: "text.primary", fontWeight: "medium" }}
                      >
                        {topic}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} lg={6}>
              <Card
                sx={{
                  background:
                    "linear-gradient(135deg, #1976d2 0%, #388e3c 100%)",
                  color: "white",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  animation: "scaleIn 0.6s ease-out 0.2s both",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: 4,
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: "bold",
                      fontFamily: "Playfair Display, serif",
                      mb: 2,
                    }}
                  >
                    Latest Insights
                  </Typography>
                  <Typography
                    component="blockquote"
                    sx={{
                      fontSize: "1.125rem",
                      color: "rgba(255, 255, 255, 0.9)",
                      mb: 3,
                      fontStyle: "italic",
                      lineHeight: 1.6,
                    }}
                  >
                    "Innovation is not just about creating something new; it's
                    about creating something that makes a meaningful difference
                    in people's lives."
                  </Typography>
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    <Box
                      sx={{
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        borderRadius: 2,
                        p: 2,
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: "bold", mb: 1 }}
                      >
                        Recent Article
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "rgba(255, 255, 255, 0.8)" }}
                      >
                        "Building Healthcare Accessibility: Lessons from Three
                        Decades of Innovation"
                      </Typography>
                    </Box>
                    <Button
                      variant="contained"
                      sx={{
                        backgroundColor: "secondary.main",
                        "&:hover": {
                          backgroundColor: "secondary.dark",
                        },
                      }}
                      fullWidth
                    >
                      Read Latest Article
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Call to Action */}
          <Card
            sx={{
              backgroundColor: "background.paper",
              border: 2,
              borderColor: "primary.main",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-8px)",
                boxShadow: 4,
              },
            }}
          >
            <CardContent sx={{ p: 4, textAlign: "center" }}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                  fontFamily: "Playfair Display, serif",
                  color: "text.primary",
                  mb: 2,
                }}
              >
                Request Content or Collaboration
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  mb: 3,
                  maxWidth: 600,
                  mx: "auto",
                  lineHeight: 1.6,
                }}
              >
                Interested in featuring Dr. Velumani's insights in your
                publication, podcast, or event? Let's discuss how his
                experiences can add value to your audience.
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                  justifyContent: "center",
                }}
              >
                <Button variant="contained" color="primary">
                  Request Interview
                </Button>
                <Button variant="outlined">Media Kit</Button>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
};

export default Leadership;
