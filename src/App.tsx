import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2", // Approximate for hsl(210, 92%, 45%)
    },
    secondary: {
      main: "#4caf50", // Approximate for hsl(145, 63%, 42%)
    },
    warning: {
      main: "#ff9800", // Approximate for hsl(43, 84%, 55%)
    },
  },
  typography: {
    fontFamily: "Inter, sans-serif",
    h1: {
      fontFamily: "Playfair Display, serif",
    },
    h2: {
      fontFamily: "Playfair Display, serif",
    },
    h3: {
      fontFamily: "Playfair Display, serif",
    },
    h4: {
      fontFamily: "Playfair Display, serif",
    },
    h5: {
      fontFamily: "Playfair Display, serif",
    },
    h6: {
      fontFamily: "Playfair Display, serif",
    },
  },
});

const App = () => (
  <ThemeProvider theme={theme}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
