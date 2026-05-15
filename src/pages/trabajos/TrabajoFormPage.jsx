import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import EditNoteRoundedIcon from "@mui/icons-material/EditNoteRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";

import { useNavigate, useParams } from "react-router-dom";

import {
  actualizarTrabajo,
  crearTrabajo,
  obtenerTrabajoPorId,
} from "../../services/trabajoService";

import roccosLogo from "../../assets/roccos_logo.PNG";

const prioridades = [
  { value: "BAJA", label: "Baja" },
  { value: "MEDIA", label: "Media" },
  { value: "ALTA", label: "Alta" },
  { value: "URGENTE", label: "Urgente" },
];

export default function TrabajoFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const esEdicion = Boolean(id);

  const [titulo, setTitulo] = useState("");
  const [sector, setSector] = useState("");
  const [prioridad, setPrioridad] = useState("MEDIA");
  const [descripcion, setDescripcion] = useState("");

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const [guardando, setGuardando] = useState(false);
  const [cargando, setCargando] = useState(esEdicion);

  const limpiarFormulario = () => {
    setTitulo("");
    setSector("");
    setPrioridad("MEDIA");
    setDescripcion("");
  };

  useEffect(() => {
    const cargarTrabajo = async () => {
      if (!esEdicion) return;

      try {
        const data = await obtenerTrabajoPorId(id);

        setTitulo(data.titulo || "");
        setSector(data.sector || "");
        setPrioridad(data.prioridad || "MEDIA");
        setDescripcion(data.descripcion || "");
      } catch (err) {
        setError(err?.response?.data?.error || "No se pudo cargar el trabajo.");
      } finally {
        setCargando(false);
      }
    };

    cargarTrabajo();
  }, [id, esEdicion]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMensaje("");
    setError("");

    if (!titulo.trim() || !sector.trim() || !descripcion.trim()) {
      setError("Completa todos los campos obligatorios.");
      return;
    }

    setGuardando(true);

    const payload = {
      titulo: titulo.trim(),
      sector: sector.trim(),
      descripcion: descripcion.trim(),
      prioridad,
    };

    try {
      if (esEdicion) {
        const data = await actualizarTrabajo(id, payload);
        setMensaje(data.mensaje || "Trabajo actualizado correctamente.");

        setTimeout(() => {
          navigate(`/trabajos/${id}`);
        }, 700);
      } else {
        const data = await crearTrabajo(payload);
        setMensaje(data.mensaje || "Trabajo creado correctamente.");
        limpiarFormulario();
      }
    } catch (err) {
      setError(err?.response?.data?.error || "No se pudo guardar el trabajo.");
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) {
    return (
      <Box sx={{ py: 6 }}>
        <Typography>Cargando trabajo...</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        pb: 4,
        "&::after": {
          content: '""',
          position: "absolute",
          right: { xs: -100, lg: 10 },
          top: { xs: 120, lg: 80 },
          width: { xs: 260, lg: 460 },
          height: { xs: 260, lg: 460 },
          backgroundImage: `url(${roccosLogo})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          opacity: 0.03,
          filter: "grayscale(10%)",
          pointerEvents: "none",
          zIndex: 0,
        },
      }}
    >
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
          <Button
            variant="outlined"
            startIcon={<ArrowBackRoundedIcon />}
            sx={{ bgcolor: "#fff" }}
            onClick={() => navigate(esEdicion ? `/trabajos/${id}` : "/trabajos")}
          >
            Volver
          </Button>
        </Stack>

        <Card
          sx={{
            maxWidth: 1280,
            backgroundColor: "rgba(255,255,255,0.94)",
            backdropFilter: "blur(8px)",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
            <Stack direction="row" spacing={1.4} alignItems="center" sx={{ mb: 1 }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2,
                  bgcolor: "rgba(211,47,47,0.08)",
                  color: "primary.main",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <EditNoteRoundedIcon />
              </Box>

              <Box>
                <Typography variant="h6" fontWeight={850}>
                  Información del trabajo
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Completa los datos necesarios para la orden de trabajo.
                </Typography>
              </Box>
            </Stack>

            <Divider sx={{ my: 3 }} />

            {mensaje && (
              <Alert severity="success" sx={{ mb: 3 }}>
                {mensaje}
              </Alert>
            )}

            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={2.5}>
                <Grid item xs={12} md={5}>
                  <TextField
                    fullWidth
                    label="Título del trabajo"
                    placeholder="Ej: Mantención de bomba hidráulica"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                  />
                </Grid>

                <Grid item xs={12} md={3}>
                  <TextField
                    select
                    fullWidth
                    label="Prioridad"
                    value={prioridad}
                    onChange={(e) => setPrioridad(e.target.value)}
                  >
                    {prioridades.map((item) => (
                      <MenuItem key={item.value} value={item.value}>
                        {item.label}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Sector"
                    placeholder="Ej: Planta norte / Bodega / Taller"
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                  />
                </Grid>

                <Grid item xs={12} sx={{ flexBasis: "100%", maxWidth: "100%" }}>
                  <TextField
                    fullWidth
                    label="Descripción"
                    placeholder="Describe de forma clara el trabajo que debe realizarse"
                    multiline
                    minRows={11}
                    maxRows={16}
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    sx={{
                      width: "100%",
                      "& .MuiInputBase-root": {
                        width: "100%",
                        minHeight: 290,
                        alignItems: "flex-start",
                        paddingTop: 1.5,
                      },
                      "& textarea": {
                        width: "100% !important",
                        lineHeight: 1.8,
                      },
                    }}
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 3 }} />

              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<SaveRoundedIcon />}
                  disabled={guardando}
                  sx={{ px: 3, py: 1.25 }}
                >
                  {guardando
                    ? esEdicion
                      ? "Guardando cambios..."
                      : "Publicando..."
                    : esEdicion
                    ? "Guardar cambios"
                    : "Publicar trabajo"}
                </Button>

                {!esEdicion && (
                  <Button
                    type="button"
                    variant="outlined"
                    onClick={limpiarFormulario}
                    disabled={guardando}
                    sx={{ px: 3, py: 1.25, bgcolor: "#fff" }}
                  >
                    Limpiar formulario
                  </Button>
                )}
              </Stack>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}