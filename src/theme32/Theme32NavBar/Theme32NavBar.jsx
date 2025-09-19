import { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  Link,
} from "@mui/material";
import { Button } from "@mui/material";
import { Menu, X } from "lucide-react";

const Theme32NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Journey", href: "#journey" },
    { label: "Leadership", href: "#leadership" },
    { label: "Speaking", href: "#speaking" },
    { label: "Media", href: "#media" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "white",
          backdropFilter: "blur(8px)",
          boxShadow: "none",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {/* Logo */}
          <Box
            sx={{
              fontFamily: "Playfair Display, serif",
              fontWeight: "bold",
              fontSize: "1.5rem",
              color: "primary.main",
            }}
          >
            Dr. A. Velumani
          </Box>

          {/* Desktop Navigation */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 4,
            }}
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                sx={{
                  color: "text.primary",
                  textDecoration: "none",
                  fontWeight: "medium",
                  "&:hover": { color: "primary.main" },
                }}
              >
                {item.label}
              </Link>
            ))}
            <Button variant="contained" color="primary">
              Get in Touch
            </Button>
          </Box>

          {/* Mobile Menu Button */}
          <IconButton
            edge="end"
            color="inherit"
            aria-label="menu"
            sx={{ display: { xs: "block", md: "none" } }}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="right"
        open={isOpen}
        onClose={() => setIsOpen(false)}
        sx={{ display: { xs: "block", md: "none" } }}
      >
        <List sx={{ width: 250 }}>
          {navItems.map((item) => (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                component="a"
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
          <ListItem disablePadding>
            <ListItemButton onClick={() => setIsOpen(false)}>
              <Button variant="contained" color="primary" fullWidth>
                Get in Touch
              </Button>
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};

export default Theme32NavBar;
