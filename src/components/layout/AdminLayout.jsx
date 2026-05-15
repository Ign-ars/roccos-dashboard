import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AdminLayout() {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 12% 8%, rgba(211,47,47,0.13), transparent 28%), radial-gradient(circle at 90% 12%, rgba(15,23,42,0.11), transparent 30%), linear-gradient(135deg, #EEF1F5 0%, #F8FAFC 45%, #E6EAF0 100%)",
      }}
    >
      <Sidebar />

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <Topbar />

        <Box
          component="main"
          sx={{
            flex: 1,
            px: { xs: 2, md: 3.5, xl: 4.5 },
            py: { xs: 2, md: 3.5 },
            maxWidth: "1680px",
            width: "100%",
            mx: "auto",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}