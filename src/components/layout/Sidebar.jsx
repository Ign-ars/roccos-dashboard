import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import AddBoxRoundedIcon from "@mui/icons-material/AddBoxRounded";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import EngineeringRoundedIcon from "@mui/icons-material/EngineeringRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  {
    label: "Inicio",
    path: "/dashboard",
    icon: <DashboardRoundedIcon />,
  },
  {
    label: "Trabajos",
    path: "/trabajos",
    icon: <AssignmentRoundedIcon />,
  },
  {
    label: "Crear trabajo",
    path: "/trabajos/nuevo",
    icon: <AddBoxRoundedIcon />,
  },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <Box
      sx={{
        width: 292,
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #0B1120 0%, #111827 48%, #171717 100%)",
        borderRight: "1px solid rgba(255,255,255,0.08)",
        display: { xs: "none", md: "flex" },
        flexDirection: "column",
        position: "sticky",
        top: 0,
        color: "#FFFFFF",
        boxShadow: "18px 0 45px rgba(15,23,42,0.18)",
      }}
    >
      <Toolbar
        sx={{
          px: 3,
          py: 3,
          minHeight: "106px !important",
          alignItems: "flex-start",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.6 }}>
          <Box
            sx={{
              width: 50,
              height: 50,
              borderRadius: 3,
              background:
                "linear-gradient(135deg, #D32F2F 0%, #991B1B 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              boxShadow: "0 16px 30px rgba(211,47,47,0.32)",
            }}
          >
            <BusinessRoundedIcon />
          </Box>

          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 950,
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
              }}
            >
              Rocco&apos;s
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "rgba(255,255,255,0.62)",
                fontWeight: 600,
              }}
            >
              Mantención Industrial
            </Typography>
          </Box>
        </Box>
      </Toolbar>

      <Box sx={{ px: 2.2, pt: 1 }}>
        <Typography
          variant="caption"
          sx={{
            color: "rgba(255,255,255,0.42)",
            fontWeight: 900,
            letterSpacing: 1.4,
            px: 1.5,
          }}
        >
          CENTRO OPERATIVO
        </Typography>

        <List sx={{ mt: 1.4 }}>
          {menuItems.map((item) => {
            const selected =
              location.pathname === item.path ||
              (item.path === "/trabajos" &&
                location.pathname.startsWith("/trabajos/") &&
                location.pathname !== "/trabajos/nuevo");

            return (
              <ListItemButton
                key={item.path}
                component={Link}
                to={item.path}
                selected={selected}
                sx={{
                  borderRadius: 3,
                  mb: 0.9,
                  px: 1.5,
                  py: 1.35,
                  color: selected ? "#FFFFFF" : "rgba(255,255,255,0.72)",
                  background: selected
                    ? "linear-gradient(90deg, rgba(211,47,47,0.28) 0%, rgba(211,47,47,0.10) 100%)"
                    : "transparent",
                  border: selected
                    ? "1px solid rgba(211,47,47,0.38)"
                    : "1px solid transparent",
                  position: "relative",
                  "&:before": selected
                    ? {
                        content: '""',
                        position: "absolute",
                        left: 0,
                        top: 12,
                        bottom: 12,
                        width: 4,
                        borderRadius: 6,
                        backgroundColor: "#EF4444",
                      }
                    : {},
                  "&:hover": {
                    backgroundColor: selected
                      ? "rgba(211,47,47,0.20)"
                      : "rgba(255,255,255,0.06)",
                    color: "#FFFFFF",
                  },
                  "&.Mui-selected": {
                    backgroundColor: "rgba(211,47,47,0.18)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: selected ? "#FFFFFF" : "rgba(255,255,255,0.52)",
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: selected ? 900 : 700,
                    fontSize: 15,
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>

      <Box sx={{ flexGrow: 1 }} />

      <Box sx={{ px: 3, pb: 3 }}>
        <Box
          sx={{
            p: 2.2,
            borderRadius: 4,
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.035))",
            border: "1px solid rgba(255,255,255,0.10)",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1 }}>
            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: 2,
                bgcolor: "rgba(211,47,47,0.18)",
                color: "#FCA5A5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <EngineeringRoundedIcon fontSize="small" />
            </Box>

            <Box>
              <Typography variant="body2" fontWeight={900}>
                Gestión técnica
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: "rgba(255,255,255,0.48)" }}
              >
                Operación interna
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
            <VerifiedRoundedIcon sx={{ fontSize: 16, color: "#22C55E" }} />
            <Typography
              variant="caption"
              sx={{ color: "rgba(255,255,255,0.68)", fontWeight: 650 }}
            >
              Trabajos, evidencias e informes técnicos.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
