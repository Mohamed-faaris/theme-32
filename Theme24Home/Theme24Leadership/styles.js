import { styled } from "@mui/material/styles";

export const LeadershipSection = styled("section")(({ theme }) => ({
  padding: theme.spacing(10, 0),
  backgroundColor: theme.palette.grey[50],
}));

export const LeadershipContainer = styled("div")({
  maxWidth: 1200,
  margin: "0 auto",
});

export const HeaderSection = styled("div")(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(8),
}));

export const ContentGrid = styled("div")(({ theme }) => ({
  marginBottom: theme.spacing(8),
}));

export const ContentCard = styled("div")(({ theme }) => ({
  height: "100%",
  padding: theme.spacing(3),
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[1],
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: theme.shadows[4],
  },
}));

export const ContentIcon = styled("div")(({ theme }) => ({
  width: 64,
  height: 64,
  borderRadius: theme.shape.borderRadius * 2,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto 16px",
}));

export const FeaturedGrid = styled("div")(({ theme }) => ({
  marginBottom: theme.spacing(8),
}));

export const TopicsList = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1.5),
}));

export const TopicItem = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
}));

export const TopicDot = styled("div")(({ theme }) => ({
  width: 8,
  height: 8,
  backgroundColor: theme.palette.primary.main,
  borderRadius: "50%",
  flexShrink: 0,
}));

export const FeaturedCard = styled("div")(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  color: "white",
  padding: theme.spacing(4),
  borderRadius: theme.shape.borderRadius,
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: theme.shadows[4],
  },
}));

export const QuoteBlock = styled("blockquote")(({ theme }) => ({
  fontSize: "1.125rem",
  color: "rgba(255, 255, 255, 0.9)",
  marginBottom: theme.spacing(3),
  fontStyle: "italic",
  lineHeight: 1.6,
}));

export const ArticleCard = styled("div")(({ theme }) => ({
  backgroundColor: "rgba(255, 255, 255, 0.1)",
  borderRadius: theme.shape.borderRadius * 2,
  padding: theme.spacing(2),
}));

export const CTACard = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  border: `2px solid ${theme.palette.primary.main}`,
  padding: theme.spacing(4),
  textAlign: "center",
  borderRadius: theme.shape.borderRadius,
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: theme.shadows[4],
  },
}));

export const CTAButtons = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  justifyContent: "center",
  [theme.breakpoints.up("sm")]: {
    flexDirection: "row",
  },
}));
