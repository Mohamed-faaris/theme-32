import { useTheme } from "@mui/material/styles";
import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return <Sonner theme={isDark ? "dark" : "light"} {...props} />;
};

export { Toaster, toast };
