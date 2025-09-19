import { styled } from "@mui/material/styles";
import { Box, Container, Grid, Typography, Link, IconButton, Divider } from "@mui/material";

export const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[900],
  color: theme.palette.common.white,
}));

export const FooterContent = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(8),
  paddingBottom: theme.spacing(8),
  paddingLeft: theme.spacing(3),
  paddingRight: theme.spacing(3),
}));

export const FooterGrid = styled(Grid)(({ theme }) => ({
  marginBottom: theme.spacing(4),
}));

export const BrandSection = styled(Grid)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  [theme.breakpoints.up('lg')]: {
    marginBottom: 0,
  },
}));

export const BrandTitle = styled(Typography)(({ theme }) => ({
  fontWeight: "bold",
  fontFamily: "Playfair Display, serif",
  marginBottom: theme.spacing(2),
}));

export const BrandDescription = styled(Typography)(({ theme }) => ({
  color: theme.palette.grey[300],
  marginBottom: theme.spacing(3),
  lineHeight: 1.6,
}));

export const SocialLinksContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
}));

export const SocialIconButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: "rgba(255, 255, 255, 0.1)",
  color: theme.palette.common.white,
  "&:hover": {
    backgroundColor: theme.palette.primary.main,
  },
}));

export const FooterLinksSection = styled(Grid)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

export const FooterCategoryTitle = styled(Typography)(({ theme }) => ({
  fontWeight: "semibold",
  marginBottom: theme.spacing(2),
}));

export const FooterLinksList = styled(Box)(() => ({
  listStyle: "none",
  padding: 0,
  margin: 0,
}));

export const FooterLinkItem = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(1.5),
}));

export const FooterLink = styled(Link)(({ theme }) => ({
  color: theme.palette.grey[300],
  textDecoration: "none",
  "&:hover": {
    color: theme.palette.common.white,
  },
}));

export const FooterDivider = styled(Divider)(({ theme }) => ({
  backgroundColor: "rgba(255, 255, 255, 0.1)",
  marginTop: theme.spacing(6),
  marginBottom: theme.spacing(6),
}));

export const BottomSection = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  alignItems: "center",
  gap: theme.spacing(2),
  [theme.breakpoints.up('md')]: {
    flexDirection: "row",
  },
}));

export const CopyrightSection = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  color: theme.palette.grey[300],
}));

export const CopyrightText = styled(Typography)(() => ({
  fontSize: "0.875rem",
}));

export const LegalLinksContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(3),
}));

export const LegalLink = styled(Link)(({ theme }) => ({
  color: theme.palette.grey[300],
  textDecoration: "none",
  "&:hover": {
    color: theme.palette.common.white,
  },
  fontSize: "0.875rem",
}));