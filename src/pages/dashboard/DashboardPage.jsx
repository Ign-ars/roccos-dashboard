import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import BusinessCenterRoundedIcon from "@mui/icons-material/BusinessCenterRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import EngineeringRoundedIcon from "@mui/icons-material/EngineeringRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

import EstadoTrabajosChart from "../../components/charts/EstadoTrabajosChart";

import { obtenerTrabajos } from "../../services/trabajoService";
import { socket } from "../../services/api";

import roccosLogo from "../../assets/roccos_logo.PNG";

const MotionCard = motion(Card);

function formatearFecha(fecha) {
  if (!fecha) return "Sin fecha";

  try {
    return new Date(fecha).toLocaleString("es-CL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return fecha;
  }
}

function obtenerEstadoTrabajo(estado) {
  switch (estado) {
    case "DISPONIBLE":
      return {
        label: "Disponible",
        color: "#D32F2F",
        bg: "rgba(211,47,47,0.10)",
      };

    case "EN_PROCESO":
      return {
        label: "En proceso",
        color: "#F57C00",
        bg: "rgba(245,124,0,0.12)",
      };

    case "FINALIZADO":
      return {
        label: "Finalizado",
        color: "#2E7D32",
        bg: "rgba(46,125,50,0.12)",
      };

    default:
      return {
        label: estado || "Sin estado",
        color: "#667085",
        bg: "rgba(102,112,133,0.12)",
      };
  }
}

function obtenerEstadoInforme(estado) {
  if (estado === "COBRADO") {
    return {
      label: "Cobrado",
      color: "#2E7D32",
      bg: "rgba(46,125,50,0.12)",
    };
  }

  return {
    label: "No cobrado",
    color: "#D32F2F",
    bg: "rgba(211,47,47,0.10)",
  };
}

function MetricCard({
  title,
  value,
  subtitle,
  icon,
  color,
  progress,
}) {
  return (
    <Card
      sx={{
        height: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 4,
          height: "100%",
          bgcolor: color,
        }}
      />

      <CardContent
        sx={{
          p: 2.4,
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <Box>
            <Typography
              variant="body2"
              color="text.secondary"
              fontWeight={800}
            >
              {title}
            </Typography>

            <Typography
              variant="h4"
              sx={{
                mt: 0.6,
                fontWeight: 950,
              }}
            >
              {value}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mt: 0.2,
                fontWeight: 600,
              }}
            >
              {subtitle}
            </Typography>
          </Box>

          <Box
            sx={{
              width: 46,
              height: 46,
              borderRadius: 2,
              bgcolor: `${color}12`,
              color,
              border: `1px solid ${color}25`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {icon}
          </Box>
        </Stack>

        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            mt: 2.2,
            height: 6,
            borderRadius: 999,
            bgcolor: "rgba(15,23,42,0.06)",

            "& .MuiLinearProgress-bar": {
              borderRadius: 999,
              bgcolor: color,
            },
          }}
        />
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();

  const [trabajos, setTrabajos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarDashboard = async () => {
    try {
      const data = await obtenerTrabajos();

      setTrabajos(data || []);
      setError("");
    } catch (err) {
      setError(err?.response?.data?.error || "Error al cargar");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDashboard();

    socket.on("nuevo_trabajo", cargarDashboard);
    socket.on("trabajo_actualizado", cargarDashboard);
    socket.on("trabajos_refrescar", cargarDashboard);

    return () => {
      socket.off("nuevo_trabajo", cargarDashboard);
      socket.off("trabajo_actualizado", cargarDashboard);
      socket.off("trabajos_refrescar", cargarDashboard);
    };
  }, []);

  const disponibles = trabajos.filter(
    (t) => t.estado === "DISPONIBLE"
  ).length;

  const enProceso = trabajos.filter(
    (t) => t.estado === "EN_PROCESO"
  ).length;

  const finalizados = trabajos.filter(
    (t) => t.estado === "FINALIZADO"
  ).length;

  const total = trabajos.length;

  const cobrados = trabajos.filter(
    (t) => t.estado_informe === "COBRADO"
  ).length;

  const noCobrados = trabajos.filter(
    (t) => t.estado_informe !== "COBRADO"
  ).length;

  const porcentajeFinalizados = total
    ? Math.round((finalizados / total) * 100)
    : 0;

  const porcentajeCobrado = total
    ? Math.round((cobrados / total) * 100)
    : 0;

  const recientes = useMemo(
    () => [...trabajos].slice(0, 5),
    [trabajos]
  );

  if (cargando) {
    return (
      <Box
        sx={{
          minHeight: "55vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: "relative",
        pb: 4,

        "&::after": {
          content: '""',
          position: "absolute",
          right: -100,
          top: 120,
          width: 420,
          height: 420,
          backgroundImage: `url(${roccosLogo})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          opacity: 0.035,
          pointerEvents: "none",
        },
      }}
    >
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* HERO */}
      <MotionCard
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        sx={{
          mb: 2.5,

          background:
            "linear-gradient(135deg, #0B1120 0%, #111827 55%, #7F1D1D 140%)",

          color: "#FFFFFF",

          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <CardContent
          sx={{
            p: 3,
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", md: "center" }}
            spacing={2}
          >
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 2.5,
                  bgcolor: "rgba(211,47,47,0.18)",
                  color: "#FCA5A5",
                  border: "1px solid rgba(252,165,165,0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <EngineeringRoundedIcon fontSize="large" />
              </Box>

              <Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 950,
                  }}
                >
                  Centro operativo Rocco&apos;s
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: "rgba(255,255,255,0.70)",
                    mt: 0.5,
                    maxWidth: 700,
                  }}
                >
                  Gestión técnica de trabajos, evidencias,
                  informes y operación industrial.
                </Typography>
              </Box>
            </Stack>

            <Button
              variant="contained"
              startIcon={<AddRoundedIcon />}
              onClick={() =>
                navigate("/trabajos/nuevo")
              }
              sx={{
                bgcolor: "#D32F2F",

                px: 2.4,
                py: 1.1,

                "&:hover": {
                  bgcolor: "#B91C1C",
                },
              }}
            >
              Crear trabajo
            </Button>
          </Stack>
        </CardContent>
      </MotionCard>

      {/* MÉTRICAS */}
      <Grid container spacing={2.2} sx={{ mb: 2.2 }}>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard
            title="Disponibles"
            value={disponibles}
            subtitle="Trabajos pendientes"
            color="#D32F2F"
            icon={<AssignmentRoundedIcon />}
            progress={
              total
                ? (disponibles / total) * 100
                : 0
            }
          />
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard
            title="En proceso"
            value={enProceso}
            subtitle="Servicios activos"
            color="#F57C00"
            icon={<PendingActionsRoundedIcon />}
            progress={
              total
                ? (enProceso / total) * 100
                : 0
            }
          />
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard
            title="Finalizados"
            value={finalizados}
            subtitle="Trabajos completados"
            color="#2E7D32"
            icon={<TaskAltRoundedIcon />}
            progress={
              total
                ? (finalizados / total) * 100
                : 0
            }
          />
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard
            title="Total general"
            value={total}
            subtitle="Registros operativos"
            color="#1565C0"
            icon={<InsightsRoundedIcon />}
            progress={100}
          />
        </Grid>
      </Grid>

      {/* CONTENIDO */}
      <Grid container spacing={2.2}>
        {/* ACTIVIDAD */}
        <Grid item xs={12} xl={8}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: 2.6 }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <Box>
                  <Typography
                    variant="h6"
                    fontWeight={900}
                  >
                    Actividad reciente
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    Últimos trabajos registrados.
                  </Typography>
                </Box>

                <Button
                  variant="outlined"
                  endIcon={
                    <ArrowForwardRoundedIcon />
                  }
                  onClick={() =>
                    navigate("/trabajos")
                  }
                >
                  Ver listado
                </Button>
              </Stack>

              <Divider sx={{ mb: 1 }} />

              <Stack divider={<Divider flexItem />}>
                {recientes.map((trabajo) => {
                  const estado =
                    obtenerEstadoTrabajo(
                      trabajo.estado
                    );

                  const informe =
                    obtenerEstadoInforme(
                      trabajo.estado_informe
                    );

                  return (
                    <Box
                      key={trabajo.id_trabajo}
                      sx={{
                        py: 1.5,

                        display: "grid",

                        gridTemplateColumns: {
                          xs: "1fr",
                          md: "1fr 130px 130px 80px",
                        },

                        alignItems: "center",

                        gap: 1.5,
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={1.3}
                        alignItems="center"
                      >
                        <Box
                          sx={{
                            width: 42,
                            height: 42,
                            borderRadius: 2,
                            bgcolor: estado.bg,
                            color: estado.color,

                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <BusinessCenterRoundedIcon />
                        </Box>

                        <Box>
                          <Typography
                            fontWeight={850}
                          >
                            {trabajo.titulo}
                          </Typography>

                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                              fontWeight: 600,
                            }}
                          >
                            {trabajo.sector} •{" "}
                            {formatearFecha(
                              trabajo.fecha_creacion
                            )}
                          </Typography>
                        </Box>
                      </Stack>

                      <Chip
                        label={estado.label}
                        size="small"
                        sx={{
                          bgcolor: estado.bg,
                          color: estado.color,
                          fontWeight: 850,
                        }}
                      />

                      <Chip
                        label={informe.label}
                        size="small"
                        sx={{
                          bgcolor: informe.bg,
                          color: informe.color,
                          fontWeight: 850,
                        }}
                      />

                      <Button
                        variant="contained"
                        size="small"
                        onClick={() =>
                          navigate(
                            `/trabajos/${trabajo.id_trabajo}`
                          )
                        }
                      >
                        Ver
                      </Button>
                    </Box>
                  );
                })}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* DERECHA */}
        <Grid item xs={12} xl={4}>
          <Stack spacing={2.2}>
            <Card>
              <CardContent sx={{ p: 2.6 }}>
                <Typography
                  variant="h6"
                  fontWeight={900}
                >
                  Distribución de estados
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mt: 0.5,
                    mb: 2,
                    fontWeight: 600,
                  }}
                >
                  Resumen operacional.
                </Typography>

                <EstadoTrabajosChart
                  disponibles={disponibles}
                  enProceso={enProceso}
                  finalizados={finalizados}
                />
              </CardContent>
            </Card>

            <Card>
              <CardContent sx={{ p: 2.6 }}>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ mb: 2 }}
                >
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: 2,
                      bgcolor:
                        "rgba(46,125,50,0.10)",

                      color: "#2E7D32",

                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <TrendingUpRoundedIcon />
                  </Box>

                  <Box>
                    <Typography
                      variant="h6"
                      fontWeight={900}
                    >
                      Rendimiento
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      Avance operacional.
                    </Typography>
                  </Box>
                </Stack>

                <Typography
                  variant="body2"
                  fontWeight={800}
                  sx={{ mb: 1 }}
                >
                  Trabajos finalizados
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={
                    porcentajeFinalizados
                  }
                  sx={{
                    height: 8,
                    borderRadius: 999,

                    bgcolor:
                      "rgba(15,23,42,0.06)",

                    "& .MuiLinearProgress-bar":
                      {
                        bgcolor: "#2E7D32",
                      },
                  }}
                />

                <Typography
                  variant="body2"
                  sx={{
                    mt: 0.8,
                    mb: 2.2,
                    fontWeight: 700,
                  }}
                >
                  {porcentajeFinalizados}%
                </Typography>

                <Typography
                  variant="body2"
                  fontWeight={800}
                  sx={{ mb: 1 }}
                >
                  Informes cobrados
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={porcentajeCobrado}
                  sx={{
                    height: 8,
                    borderRadius: 999,

                    bgcolor:
                      "rgba(15,23,42,0.06)",

                    "& .MuiLinearProgress-bar":
                      {
                        bgcolor: "#1565C0",
                      },
                  }}
                />

                <Typography
                  variant="body2"
                  sx={{
                    mt: 0.8,
                    fontWeight: 700,
                  }}
                >
                  {porcentajeCobrado}% •{" "}
                  {noCobrados} pendientes
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}