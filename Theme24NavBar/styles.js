import { styled } from "@mui/material/styles";

export const StyledAppBar = styled("div")(({ theme }) => ({
  position: "fixed",
  backgroundColor: "white",
  backdropFilter: "blur(8px)",
  boxShadow: "none",
  borderBottom: "1px solid",
  borderColor: theme.palette.divider,
  width: "100%",
}));

export const StyledToolbar = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 24px",
  minHeight: "64px",
});

export const Logo = styled("div")(({ theme }) => ({
  fontFamily: "Playfair Display, serif",
  fontWeight: "bold",
  fontSize: "1.5rem",
  color: theme.palette.primary.main,
}));

export const NavLinks = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(4),
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

export const NavLink = styled("a")(({ theme }) => ({
  color: theme.palette.text.primary,
  textDecoration: "none",
  fontWeight: "medium",
  "&:hover": {
    color: theme.palette.primary.main,
  },
}));

export const MobileMenuButton = styled("button")(({ theme }) => ({
  display: "block",
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
  background: "none",
  border: "none",
  cursor: "pointer",
  color: theme.palette.text.primary,
}));

export const DrawerList = styled("div")({
  width: 250,
});
