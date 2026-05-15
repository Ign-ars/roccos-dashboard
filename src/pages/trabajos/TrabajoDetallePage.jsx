import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
import PaidRoundedIcon from "@mui/icons-material/PaidRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";

import {
  actualizarEstadoInforme,
  obtenerFotosTrabajo,
  obtenerTrabajoPorId,
} from "../../services/trabajoService";

function estadoTrabajoConfig(estado) {
  switch (estado) {
    case "DISPONIBLE":
      return {
        label: "Disponible",
        color: "#D32F2F",
        bg: "rgba(211,47,47,0.08)",
      };

    case "EN_PROCESO":
      return {
        label: "En proceso",
        color: "#F57C00",
        bg: "rgba(245,124,0,0.10)",
      };

    case "FINALIZADO":
      return {
        label: "Finalizado",
        color: "#2E7D32",
        bg: "rgba(46,125,50,0.10)",
      };

    default:
      return {
        label: estado || "Sin estado",
        color: "#667085",
        bg: "rgba(102,112,133,0.10)",
      };
  }
}

function prioridadConfig(prioridad) {
  switch (prioridad) {
    case "URGENTE":
      return {
        label: "Urgente",
        color: "#B71C1C",
        bg: "rgba(183,28,28,0.10)",
      };

    case "ALTA":
      return {
        label: "Alta",
        color: "#D32F2F",
        bg: "rgba(211,47,47,0.08)",
      };

    case "BAJA":
      return {
        label: "Baja",
        color: "#1565C0",
        bg: "rgba(21,101,192,0.10)",
      };

    case "MEDIA":
    default:
      return {
        label: "Media",
        color: "#F57C00",
        bg: "rgba(245,124,0,0.10)",
      };
  }
}

function estadoInformeConfig(estado) {
  if (estado === "COBRADO") {
    return {
      label: "Cobrado",
      color: "#2E7D32",
      bg: "rgba(46,125,50,0.10)",
    };
  }

  return {
    label: "No cobrado",
    color: "#D32F2F",
    bg: "rgba(211,47,47,0.08)",
  };
}

function StatusChip({ config }) {
  return (
    <Chip
      label={config.label}
      size="small"
      sx={{
        color: config.color,
        backgroundColor: config.bg,
        fontWeight: 800,
        borderRadius: 2,
      }}
    />
  );
}

function formatearFecha(fecha) {
  if (!fecha) return "No disponible";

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

function DetailRow({ label, value }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "150px 1fr" },
        gap: 1.5,
        py: 1.25,
        borderBottom: "1px solid #EEF0F3",
      }}
    >
      <Typography variant="body2" color="text.secondary" fontWeight={800}>
        {label}
      </Typography>

      <Typography variant="body2" fontWeight={750}>
        {value || "No disponible"}
      </Typography>
    </Box>
  );
}

function SidePanel({ icon, title, subtitle, children }) {
  return (
    <Box
      sx={{
        backgroundColor: "#FFFFFF",
        border: "1px solid rgba(17,24,39,0.08)",
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          px: 2.5,
          py: 2.2,
          borderBottom: "1px solid #EEF0F3",
          background:
            "linear-gradient(135deg, rgba(211,47,47,0.025) 0%, #FFFFFF 70%)",
        }}
      >
        <Stack direction="row" spacing={1.2} alignItems="center">
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 2,
              bgcolor: "rgba(211,47,47,0.08)",
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {icon}
          </Box>

          <Box>
            <Typography variant="h6" fontWeight={900}>
              {title}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {subtitle}
            </Typography>
          </Box>
        </Stack>
      </Box>

      <Box sx={{ p: 2.5 }}>{children}</Box>
    </Box>
  );
}

export default function TrabajoDetallePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trabajo, setTrabajo] = useState(null);
  const [fotos, setFotos] = useState([]);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const cargarDetalle = async () => {
    try {
      const [trabajoData, fotosData] = await Promise.all([
        obtenerTrabajoPorId(id),
        obtenerFotosTrabajo(id),
      ]);

      setTrabajo(trabajoData);
      setFotos(fotosData || []);
    } catch (err) {
      setError(
        err?.response?.data?.error ||
          "No se pudo cargar el detalle"
      );
    }
  };

  useEffect(() => {
    cargarDetalle();
  }, [id]);

  if (!trabajo) return null;

  const estadoTrabajo = estadoTrabajoConfig(trabajo.estado);
  const prioridad = prioridadConfig(trabajo.prioridad);
  const estadoInforme = estadoInformeConfig(trabajo.estado_informe);

  const nombreCreador = `${trabajo.nombre_creador || ""} ${
    trabajo.apellido_creador || ""
  }`.trim();

  const nombreAsignado = `${trabajo.nombre_asignado || ""} ${
    trabajo.apellido_asignado || ""
  }`.trim();

  const nombreCobradoPor = `${trabajo.nombre_cobrado_por || ""} ${
    trabajo.apellido_cobrado_por || ""
  }`.trim();

  const cambiarEstadoInforme = async (nuevoEstado) => {
    try {
      const data = await actualizarEstadoInforme(id, {
        estado_informe: nuevoEstado,
      });

      setMensaje(data.mensaje || "Estado actualizado.");
      await cargarDetalle();
    } catch (err) {
      setError(
        err?.response?.data?.error ||
          "No se pudo actualizar el estado."
      );
    }
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          sx={{ bgcolor: "#fff", width: "fit-content" }}
          onClick={() => navigate("/trabajos")}
        >
          Volver
        </Button>

        <Button
          variant="contained"
          startIcon={<EditRoundedIcon />}
          onClick={() => navigate(`/trabajos/${id}/editar`)}
        >
          Editar trabajo
        </Button>
      </Stack>

      {mensaje && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {mensaje}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={2.5}>
        {/* PANEL IZQUIERDO */}
        <Grid item xs={12} lg={8.5}>
          <Box
            sx={{
              backgroundColor: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.08)",
              borderRadius: 3,
              overflow: "hidden",
              height: "100%",
            }}
          >
            {/* HEADER */}
            <Box
              sx={{
                px: 3,
                py: 2.5,
                borderBottom: "1px solid #EEF0F3",
                background:
                  "linear-gradient(135deg, rgba(211,47,47,0.04) 0%, #FFFFFF 60%)",
              }}
            >
              <Stack
                direction={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                spacing={2}
              >
                <Stack direction="row" spacing={2}>
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: 2,
                      backgroundColor: "rgba(211,47,47,0.08)",
                      color: "primary.main",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <WorkRoundedIcon />
                  </Box>

                  <Box>
                    <Typography variant="h5" fontWeight={950}>
                      {trabajo.titulo}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      {trabajo.sector || "Sin sector"}
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={1} flexWrap="wrap">
                  <StatusChip config={estadoTrabajo} />
                  <StatusChip config={prioridad} />
                  <StatusChip config={estadoInforme} />
                </Stack>
              </Stack>
            </Box>

            {/* CONTENIDO */}
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={900} sx={{ mb: 2.5 }}>
                Información general
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <DetailRow label="Sector" value={trabajo.sector} />
                  <DetailRow label="Prioridad" value={prioridad.label} />
                  <DetailRow label="Creado por" value={nombreCreador} />
                  <DetailRow label="Asignado a" value={nombreAsignado} />
                </Grid>

                <Grid item xs={12} md={6}>
                  <DetailRow
                    label="Fecha creación"
                    value={formatearFecha(trabajo.fecha_creacion)}
                  />

                  <DetailRow
                    label="Fecha toma"
                    value={formatearFecha(trabajo.fecha_toma)}
                  />

                  <DetailRow
                    label="Hora inicio"
                    value={formatearFecha(trabajo.hora_inicio)}
                  />

                  <DetailRow
                    label="Hora término"
                    value={formatearFecha(trabajo.hora_termino)}
                  />
                </Grid>
              </Grid>

              {/* DESCRIPCIÓN */}
              <Box sx={{ mt: 5 }}>
                <Typography variant="h6" fontWeight={900}>
                  Descripción del trabajo
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  Detalle técnico o administrativo.
                </Typography>

                <Divider sx={{ my: 2.2 }} />

                <Typography variant="body1" sx={{ lineHeight: 1.9 }}>
                  {trabajo.descripcion || "Sin descripción"}
                </Typography>
              </Box>

              {/* OBSERVACIONES */}
              <Box sx={{ mt: 5 }}>
                <Typography variant="h6" fontWeight={900}>
                  Observaciones finales
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  Comentarios ingresados al finalizar.
                </Typography>

                <Divider sx={{ my: 2.2 }} />

                <Typography variant="body1" sx={{ lineHeight: 1.9 }}>
                  {trabajo.observaciones_cierre ||
                    "Sin observaciones finales."}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Grid>

        {/* PANEL DERECHO */}
        <Grid item xs={12} lg={3.5}>
          <Stack spacing={2.5}>
            {/* ESTADO INFORME */}
            <SidePanel
              icon={<PaidRoundedIcon />}
              title="Estado informe"
              subtitle="Control administrativo"
            >
              <DetailRow
                label="Estado"
                value={estadoInforme.label}
              />

              <DetailRow
                label="Fecha cobro"
                value={formatearFecha(trabajo.fecha_cobro)}
              />

              <DetailRow
                label="Cobrado por"
                value={nombreCobradoPor}
              />

              <Button
                fullWidth
                variant={
                  trabajo.estado_informe === "COBRADO"
                    ? "outlined"
                    : "contained"
                }
                onClick={() =>
                  cambiarEstadoInforme(
                    trabajo.estado_informe === "COBRADO"
                      ? "NO_COBRADO"
                      : "COBRADO"
                  )
                }
                sx={{ mt: 2 }}
              >
                {trabajo.estado_informe === "COBRADO"
                  ? "Marcar no cobrado"
                  : "Marcar cobrado"}
              </Button>
            </SidePanel>

            {/* PDF */}
            <SidePanel
              icon={<PictureAsPdfIcon />}
              title="Documento PDF"
              subtitle="Informe generado"
            >
              {trabajo.pdf_url ? (
                <Button
                  fullWidth
                  variant="contained"
                  component="a"
                  href={`http://localhost:3000${trabajo.pdf_url}`}
                  target="_blank"
                  rel="noreferrer"
                  startIcon={<PictureAsPdfIcon />}
                >
                  Ver PDF
                </Button>
              ) : (
                <Typography color="text.secondary">
                  Sin PDF disponible.
                </Typography>
              )}
            </SidePanel>

            {/* EVIDENCIAS */}
            <SidePanel
              icon={<PhotoLibraryIcon />}
              title="Evidencias"
              subtitle="Registro fotográfico"
            >
              {fotos.length === 0 ? (
                <Typography color="text.secondary">
                  No hay evidencias.
                </Typography>
              ) : (
                <Grid container spacing={1}>
                  {fotos.map((foto) => (
                    <Grid item xs={6} key={foto.id_foto}>
                      <Box
                        component="a"
                        href={`http://localhost:3000${foto.url_imagen}`}
                        target="_blank"
                        rel="noreferrer"
                        sx={{
                          display: "block",
                          textDecoration: "none",
                        }}
                      >
                        <Box
                          component="img"
                          src={`http://localhost:3000${foto.url_imagen}`}
                          alt="foto"
                          sx={{
                            width: "100%",
                            height: 90,
                            objectFit: "cover",
                            borderRadius: 2,
                            border: "1px solid #E5E7EB",
                            transition: "0.18s ease",
                            "&:hover": {
                              transform: "scale(1.02)",
                              boxShadow:
                                "0 10px 20px rgba(17,24,39,0.12)",
                            },
                          }}
                        />
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              )}
            </SidePanel>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}