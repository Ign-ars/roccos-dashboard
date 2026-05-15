import {
  AppBar,
  Avatar,
  Box,
  Button,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";

import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";

import SpaceDashboardRoundedIcon from "@mui/icons-material/SpaceDashboardRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import AddBoxRoundedIcon from "@mui/icons-material/AddBoxRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";

import { useLocation, useNavigate } from "react-router-dom";

function obtenerPagina(pathname) {
  if (pathname.startsWith("/trabajos/nuevo")) {
    return {
      titulo: "CREAR TRABAJO",
      icono: <AddBoxRoundedIcon sx={{ fontSize: 18 }} />,
    };
  }

  if (
    pathname.startsWith("/trabajos/") &&
    pathname !== "/trabajos"
  ) {
    return {
      titulo: "DETALLE TRABAJO",
      icono: <AssignmentRoundedIcon sx={{ fontSize: 18 }} />,
    };
  }

  if (pathname.startsWith("/trabajos")) {
    return {
      titulo: "TRABAJOS",
      icono: <AssignmentRoundedIcon sx={{ fontSize: 18 }} />,
    };
  }

  return {
    titulo: "INICIO",
    icono: <HomeRoundedIcon sx={{ fontSize: 18 }} />,
  };
}

export default function Topbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/login");
  };

  const nombreCompleto = usuario?.nombre
    ? `${usuario.nombre} ${usuario.apellido || ""}`.trim()
    : "Administrador";

  const inicial = usuario?.nombre?.charAt(0)?.toUpperCase() || "A";

  const pagina = obtenerPagina(location.pathname);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "rgba(248,250,252,0.82)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(15,23,42,0.08)",
        color: "text.primary",
        zIndex: 20,
      }}
    >
      <Toolbar
        sx={{
          minHeight: "76px !important",
          px: { xs: 2, md: 4 },
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        {/* IZQUIERDA */}
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{
            color: "#667085",
            fontWeight: 900,
            letterSpacing: 0.4,
          }}
        >
          <SpaceDashboardRoundedIcon
            sx={{
              color: "#D32F2F",
              fontSize: 20,
            }}
          />

          <Typography
            variant="body2"
            sx={{
              fontWeight: 900,
              color: "#667085",
            }}
          >
            PANEL ADMINISTRATIVO
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#D0D5DD",
              fontWeight: 900,
            }}
          >
            /
          </Typography>

          <Stack direction="row" spacing={0.6} alignItems="center">
            <Box
              sx={{
                color: "#D32F2F",
                display: "flex",
                alignItems: "center",
              }}
            >
              {pagina.icono}
            </Box>

            <Typography
              variant="body2"
              sx={{
                fontWeight: 900,
                color: "#D32F2F",
                letterSpacing: 0.3,
              }}
            >
              {pagina.titulo}
            </Typography>
          </Stack>
        </Stack>

        {/* DERECHA */}
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.4,
              px: 1.4,
              py: 1,
              borderRadius: 3,
              backgroundColor: "rgba(255,255,255,0.88)",
              border: "1px solid rgba(15,23,42,0.08)",
              boxShadow: "0 10px 24px rgba(15,23,42,0.04)",
            }}
          >
            <Avatar
              sx={{
                bgcolor: "primary.main",
                width: 40,
                height: 40,
                fontWeight: 950,
                boxShadow: "0 10px 24px rgba(211,47,47,0.22)",
              }}
            >
              {inicial}
            </Avatar>

            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Typography variant="body2" fontWeight={900} lineHeight={1.1}>
                {nombreCompleto}
              </Typography>

              <Stack
                direction="row"
                spacing={0.5}
                alignItems="center"
                sx={{ mt: 0.35 }}
              >
                <AdminPanelSettingsRoundedIcon
                  sx={{
                    fontSize: 15,
                    color: "text.secondary",
                  }}
                />

                <Typography variant="caption" color="text.secondary">
                  Administrador
                </Typography>
              </Stack>
            </Box>
          </Box>

          <Button
            variant="outlined"
            color="primary"
            startIcon={<LogoutRoundedIcon />}
            onClick={cerrarSesion}
            sx={{
              px: 2,
              py: 1,
              fontWeight: 900,
              borderRadius: 2.6,
              backgroundColor: "rgba(255,255,255,0.88)",
              borderColor: "rgba(211,47,47,0.20)",
              color: "primary.main",
              "&:hover": {
                backgroundColor: "rgba(211,47,47,0.06)",
                borderColor: "primary.main",
              },
            }}
          >
            Salir
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}