import { styled } from "@mui/material/styles";

export const TimelineSection = styled("section")(({ theme }) => ({
  padding: theme.spacing(10, 0),
  backgroundColor: theme.palette.background.paper,
}));

export const TimelineContainer = styled("div")({
  maxWidth: 1024,
  margin: "0 auto",
});

export const TimelineWrapper = styled("div")({
  position: "relative",
});

export const TimelineLine = styled("div")(({ theme }) => ({
  position: "absolute",
  left: 32,
  top: 0,
  bottom: 0,
  width: 2,
  background: `linear-gradient(to bottom, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 50%, ${theme.palette.warning.main} 100%)`,
}));

export const TimelineItems = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(4),
}));

export const TimelineItem = styled("div")(({ theme }) => ({
  position: "relative",
  paddingLeft: theme.spacing(8),
}));

export const TimelineDot = styled("div")(({ theme }) => ({
  position: "absolute",
  left: 24,
  top: 16,
  width: 14,
  height: 14,
  borderRadius: "50%",
  border: `2px solid ${theme.palette.background.paper}`,
  boxShadow: theme.shadows[2],
}));

export const TimelineCard = styled("div")(({ theme }) => ({
  marginLeft: theme.spacing(4),
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
  },
}));

export const CardHeader = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  justifyContent: "space-between",
  marginBottom: theme.spacing(2),
  gap: theme.spacing(1),
  [theme.breakpoints.up("sm")]: {
    flexDirection: "row",
    alignItems: "center",
  },
}));

export const YearBadge = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
}));

export const CallToAction = styled("div")(({ theme }) => ({
  textAlign: "center",
  marginTop: theme.spacing(8),
}));

export const CTAContent = styled("div")(({ theme }) => ({
  padding: theme.spacing(4),
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  color: "white",
  borderRadius: theme.shape.borderRadius,
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
  },
}));
