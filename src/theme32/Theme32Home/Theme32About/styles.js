import { styled } from "@mui/material/styles";

export const AboutSection = styled("section")(({ theme }) => ({
  padding: theme.spacing(10, 0),
  backgroundColor: theme.palette.grey[100],
}));

export const AboutContainer = styled("div")({
  maxWidth: 1024,
  margin: "0 auto",
});

export const HeaderSection = styled("div")(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(8),
}));

export const StoryGrid = styled("div")(({ theme }) => ({
  marginBottom: theme.spacing(8),
}));

export const StoryText = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(3),
}));

export const StoryTitle = styled("h3")(({ theme }) => ({
  fontWeight: "bold",
  fontFamily: "Playfair Display, serif",
  color: theme.palette.text.primary,
}));

export const StoryContent = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  color: theme.palette.text.secondary,
  lineHeight: 1.7,
}));

export const HighlightsGrid = styled("div")({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: 16,
});

export const HighlightCard = styled("div")(({ theme }) => ({
  padding: theme.spacing(3),
  textAlign: "center",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[1],
  transition: "transform 0.3s ease",
  "&:hover": {
    transform: "translateY(-4px)",
  },
}));

export const HighlightIcon = styled("div")(({ theme }) => ({
  width: 64,
  height: 64,
  borderRadius: theme.shape.borderRadius * 2,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto 16px",
}));

export const PhilosophyCard = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  padding: theme.spacing(4, 6),
  textAlign: "center",
  borderRadius: theme.shape.borderRadius,
  transition: "transform 0.3s ease",
  "&:hover": {
    transform: "translateY(-4px)",
  },
}));
