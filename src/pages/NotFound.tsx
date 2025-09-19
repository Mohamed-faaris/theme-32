import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Box, Typography, Link } from "@mui/material";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "grey.100",
        "@media (prefers-color-scheme: dark)": {
          backgroundColor: "grey.900",
        },
      }}
    >
      <Box sx={{ textAlign: "center" }}>
        <Typography variant="h1" sx={{ mb: 2, fontWeight: "bold" }}>
          404
        </Typography>
        <Typography variant="h4" sx={{ mb: 2, color: "text.secondary" }}>
          Oops! Page not found
        </Typography>
        <Link
          href="/"
          sx={{
            color: "primary.main",
            textDecoration: "underline",
            "&:hover": {
              color: "primary.dark",
            },
          }}
        >
          Return to Home
        </Link>
      </Box>
    </Box>
  );
};

export default NotFound;
