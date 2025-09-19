import { styled } from "@mui/material/styles";

export const HeroSection = styled("section")({
  position: "relative",
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  overflow: "hidden",
});

export const BackgroundImage = styled("div")({
  position: "absolute",
  inset: 0,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
});

export const BackgroundOverlay = styled("div")(({ theme }) => ({
  position: "absolute",
  inset: 0,
  background:
    "linear-gradient(135deg, hsl(210, 92%, 45%) 0%, hsl(145, 63%, 42%) 50%, hsl(43, 84%, 55%) 100%)",
  opacity: 0.9,
}));

export const HeroContent = styled("div")({
  position: "relative",
  zIndex: 10,
});

export const TextContent = styled("div")(({ theme }) => ({
  color: "white",
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(4),
}));

export const StatsContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(4),
}));

export const StatItem = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: 12,
});

export const StatIcon = styled("div")(({ theme }) => ({
  width: 48,
  height: 48,
  borderRadius: theme.shape.borderRadius * 2,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

export const PortraitContainer = styled("div")({
  position: "relative",
});

export const PortraitImage = styled("img")(({ theme }) => ({
  width: "100%",
  maxWidth: 400,
  margin: "0 auto",
  borderRadius: theme.shape.borderRadius * 2,
  boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
  transition: "transform 0.3s ease",
  "&:hover": {
    transform: "translateY(-8px)",
  },
}));

export const CEOTag = styled("div")(({ theme }) => ({
  position: "absolute",
  bottom: -24,
  right: -24,
  width: 96,
  height: 96,
  backgroundColor: theme.palette.warning.main,
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: theme.shadows[2],
}));

export const ScrollIndicator = styled("div")({
  position: "absolute",
  bottom: 32,
  left: "50%",
  transform: "translateX(-50%)",
  color: "white",
  animation: "bounce 2s infinite",
});
