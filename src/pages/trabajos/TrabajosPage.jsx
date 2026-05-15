import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  InputAdornment,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import BusinessCenterRoundedIcon from "@mui/icons-material/BusinessCenterRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";

import { obtenerTrabajos } from "../../services/trabajoService";
import { socket } from "../../services/api";

function estadoTrabajoConfig(estado) {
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

function estadoInformeConfig(estado) {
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

function prioridadConfig(prioridad) {
  switch (prioridad) {
    case "URGENTE":
      return {
        label: "Urgente",
        color: "#B71C1C",
        bg: "rgba(183,28,28,0.12)",
      };
    case "ALTA":
      return {
        label: "Alta",
        color: "#D32F2F",
        bg: "rgba(211,47,47,0.10)",
      };
    case "BAJA":
      return {
        label: "Baja",
        color: "#1565C0",
        bg: "rgba(21,101,192,0.12)",
      };
    case "MEDIA":
    default:
      return {
        label: "Media",
        color: "#F57C00",
        bg: "rgba(245,124,0,0.12)",
      };
  }
}

function formatearFecha(fecha) {
  if (!fecha) return "—";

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

function StatusChip({ config }) {
  return (
    <Chip
      label={config.label}
      size="small"
      sx={{
        color: config.color,
        backgroundColor: config.bg,
        fontWeight: 850,
        border: `1px solid ${config.color}22`,
        minWidth: 92,
        height: 26,
      }}
    />
  );
}

function SummaryCard({ title, value, icon, color }) {
  return (
    <Card
      sx={{
        height: 104,
        width: "100%",
      }}
    >
      <CardContent
        sx={{
          height: "100%",
          p: 2,
          display: "flex",
          alignItems: "center",
        }}
      >
        <Stack direction="row" spacing={1.4} alignItems="center" width="100%">
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: 2,
              bgcolor: `${color}12`,
              color,
              border: `1px solid ${color}22`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {icon}
          </Box>

          <Box minWidth={0}>
            <Typography
              variant="body2"
              color="text.secondary"
              fontWeight={800}
              noWrap
            >
              {title}
            </Typography>

            <Typography variant="h5" fontWeight={950} sx={{ mt: 0.2 }}>
              {value}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function TrabajosPage() {
  const navigate = useNavigate();

  const [trabajos, setTrabajos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("TODOS");
  const [informeFiltro, setInformeFiltro] = useState("TODOS");

  const cargarTrabajos = async () => {
    try {
      const data = await obtenerTrabajos();
      setTrabajos(data || []);
      setError("");
    } catch (err) {
      setError(
        err?.response?.data?.error || "No se pudieron cargar los trabajos"
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarTrabajos();

    socket.on("nuevo_trabajo", cargarTrabajos);
    socket.on("trabajo_actualizado", cargarTrabajos);
    socket.on("trabajos_refrescar", cargarTrabajos);

    return () => {
      socket.off("nuevo_trabajo", cargarTrabajos);
      socket.off("trabajo_actualizado", cargarTrabajos);
      socket.off("trabajos_refrescar", cargarTrabajos);
    };
  }, []);

  const trabajosFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return trabajos.filter((t) => {
      const nombreCreador = `${t.nombre_creador || ""} ${
        t.apellido_creador || ""
      }`
        .trim()
        .toLowerCase();

      const nombreAsignado = `${t.nombre_asignado || ""} ${
        t.apellido_asignado || ""
      }`
        .trim()
        .toLowerCase();

      const coincideTexto =
        texto === "" ||
        t.titulo?.toLowerCase().includes(texto) ||
        t.sector?.toLowerCase().includes(texto) ||
        t.descripcion?.toLowerCase().includes(texto) ||
        nombreCreador.includes(texto) ||
        nombreAsignado.includes(texto);

      const coincideEstado =
        estadoFiltro === "TODOS" || t.estado === estadoFiltro;

      const estadoInforme = t.estado_informe || "NO_COBRADO";

      const coincideInforme =
        informeFiltro === "TODOS" || estadoInforme === informeFiltro;

      return coincideTexto && coincideEstado && coincideInforme;
    });
  }, [trabajos, busqueda, estadoFiltro, informeFiltro]);

  const total = trabajos.length;
  const disponibles = trabajos.filter((t) => t.estado === "DISPONIBLE").length;
  const enProceso = trabajos.filter((t) => t.estado === "EN_PROCESO").length;
  const finalizados = trabajos.filter((t) => t.estado === "FINALIZADO").length;
  const noCobrados = trabajos.filter(
    (t) => t.estado_informe !== "COBRADO"
  ).length;

  return (
    <Box>
      <Card
        sx={{
          mb: 2.2,
          background:
            "linear-gradient(135deg, #0B1120 0%, #111827 60%, #7F1D1D 145%)",
          color: "#FFFFFF",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <CardContent sx={{ p: 2.6 }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", md: "center" }}
            spacing={2}
          >
            <Stack direction="row" spacing={1.4} alignItems="center">
              <Box
                sx={{
                  width: 50,
                  height: 50,
                  borderRadius: 2,
                  bgcolor: "rgba(211,47,47,0.18)",
                  color: "#FCA5A5",
                  border: "1px solid rgba(252,165,165,0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AssignmentRoundedIcon />
              </Box>

              <Box>
                <Typography variant="h5" fontWeight={950}>
                  Gestión de trabajos
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255,255,255,0.70)", mt: 0.35 }}
                >
                  Control administrativo de servicios, estados, responsables e
                  informes.
                </Typography>
              </Box>
            </Stack>

            <Button
              variant="contained"
              startIcon={<AddRoundedIcon />}
              onClick={() => navigate("/trabajos/nuevo")}
              sx={{
                bgcolor: "#D32F2F",
                px: 2.2,
                "&:hover": { bgcolor: "#B91C1C" },
              }}
            >
              Crear trabajo
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
            xl: "repeat(5, 1fr)",
          },
          gap: 2,
          mb: 2.2,
        }}
      >
        <SummaryCard
          title="Total trabajos"
          value={total}
          color="#1565C0"
          icon={<BusinessCenterRoundedIcon />}
        />

        <SummaryCard
          title="Disponibles"
          value={disponibles}
          color="#D32F2F"
          icon={<AssignmentRoundedIcon />}
        />

        <SummaryCard
          title="En proceso"
          value={enProceso}
          color="#F57C00"
          icon={<PendingActionsRoundedIcon />}
        />

        <SummaryCard
          title="Finalizados"
          value={finalizados}
          color="#2E7D32"
          icon={<TaskAltRoundedIcon />}
        />

        <SummaryCard
          title="No cobrados"
          value={noCobrados}
          color="#B71C1C"
          icon={<ReceiptLongRoundedIcon />}
        />
      </Box>

      <Paper
        sx={{
          p: 2,
          mb: 2.2,
          border: "1px solid rgba(15,23,42,0.08)",
          boxShadow:
            "0 2px 4px rgba(15,23,42,0.03), 0 12px 24px rgba(15,23,42,0.04)",
        }}
      >
        <Stack
          direction={{ xs: "column", lg: "row" }}
          spacing={1.6}
          alignItems="center"
        >
          <TextField
            placeholder="Buscar por título, sector, descripción, creador o asignado"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            fullWidth
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon sx={{ color: "text.secondary" }} />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            select
            size="small"
            label="Estado trabajo"
            value={estadoFiltro}
            onChange={(e) => setEstadoFiltro(e.target.value)}
            sx={{ minWidth: { xs: "100%", lg: 210 } }}
          >
            <MenuItem value="TODOS">Todos</MenuItem>
            <MenuItem value="DISPONIBLE">Disponible</MenuItem>
            <MenuItem value="EN_PROCESO">En proceso</MenuItem>
            <MenuItem value="FINALIZADO">Finalizado</MenuItem>
          </TextField>

          <TextField
            select
            size="small"
            label="Estado informe"
            value={informeFiltro}
            onChange={(e) => setInformeFiltro(e.target.value)}
            sx={{ minWidth: { xs: "100%", lg: 210 } }}
          >
            <MenuItem value="TODOS">Todos</MenuItem>
            <MenuItem value="NO_COBRADO">No cobrado</MenuItem>
            <MenuItem value="COBRADO">Cobrado</MenuItem>
          </TextField>
        </Stack>
      </Paper>

      {cargando && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {!cargando && !error && (
        <Paper
          sx={{
            overflow: "hidden",
            border: "1px solid rgba(15,23,42,0.08)",
            boxShadow:
              "0 2px 4px rgba(15,23,42,0.03), 0 12px 24px rgba(15,23,42,0.04)",
          }}
        >
          <Box sx={{ px: 2.2, py: 1.8 }}>
            <Typography variant="h6" fontWeight={900}>
              Listado operacional
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {trabajosFiltrados.length} registros encontrados
            </Typography>
          </Box>

          <Divider />

          <TableContainer
            sx={{
              width: "100%",
              overflowX: "auto",
              borderRadius: 0,
              border: "none",
            }}
          >
            <Table
              sx={{
                minWidth: 980,
              }}
            >
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 340 }}>Trabajo</TableCell>
                  <TableCell sx={{ width: 140 }}>Prioridad</TableCell>
                  <TableCell sx={{ width: 140 }}>Estado</TableCell>
                  <TableCell sx={{ width: 140 }}>Informe</TableCell>
                  <TableCell sx={{ width: 180 }}>Responsable</TableCell>
                  <TableCell sx={{ width: 160 }}>Fecha</TableCell>
                  <TableCell sx={{ width: 170 }} align="right">
                    Acciones
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {trabajosFiltrados.map((t) => {
                  const estado = estadoTrabajoConfig(t.estado);
                  const informe = estadoInformeConfig(t.estado_informe);
                  const prioridad = prioridadConfig(t.prioridad);

                  const responsable = `${t.nombre_asignado || ""} ${
                    t.apellido_asignado || ""
                  }`.trim();

                  return (
                    <TableRow
                      key={t.id_trabajo}
                      hover
                      sx={{
                        "& td": {
                          py: 1.5,
                          verticalAlign: "middle",
                        },
                        "&:hover": {
                          backgroundColor: "#F8FAFC",
                        },
                      }}
                    >
                      <TableCell>
                        <Stack direction="row" spacing={1.3} alignItems="center">
                          <Box
                            sx={{
                              width: 38,
                              height: 38,
                              borderRadius: 1.8,
                              bgcolor: estado.bg,
                              color: estado.color,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <AssignmentRoundedIcon fontSize="small" />
                          </Box>

                          <Box minWidth={0}>
                            <Typography fontWeight={850} noWrap>
                              {t.titulo || "Sin título"}
                            </Typography>

                            <Typography
                              variant="body2"
                              color="text.secondary"
                              noWrap
                              sx={{ maxWidth: 260 }}
                            >
                              {t.sector || "Sin sector"} •{" "}
                              {t.descripcion || "Sin descripción"}
                            </Typography>
                          </Box>
                        </Stack>
                      </TableCell>

                      <TableCell>
                        <StatusChip config={prioridad} />
                      </TableCell>

                      <TableCell>
                        <StatusChip config={estado} />
                      </TableCell>

                      <TableCell>
                        <StatusChip config={informe} />
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2" fontWeight={700} noWrap>
                          {responsable || "Sin asignar"}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2" fontWeight={650}>
                          {formatearFecha(t.fecha_creacion)}
                        </Typography>
                      </TableCell>

                      <TableCell align="right">
                        <Stack
                          direction="row"
                          spacing={1}
                          justifyContent="flex-end"
                        >
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<EditRoundedIcon />}
                            onClick={() =>
                              navigate(`/trabajos/${t.id_trabajo}/editar`)
                            }
                            sx={{ minWidth: 90 }}
                          >
                            Editar
                          </Button>

                          <Button
                            size="small"
                            variant="contained"
                            startIcon={<VisibilityRoundedIcon />}
                            onClick={() =>
                              navigate(`/trabajos/${t.id_trabajo}`)
                            }
                            sx={{ minWidth: 76 }}
                          >
                            Ver
                          </Button>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  );
                })}

                {trabajosFiltrados.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                      <Typography fontWeight={900}>
                        No se encontraron trabajos
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                      >
                        Prueba modificando los filtros o el texto de búsqueda.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}
    </Box>
  );
}