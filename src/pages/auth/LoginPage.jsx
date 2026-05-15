import { useState } from "react";
import { Alert, Box, Button, Card, CardContent, Container, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../../services/authService";

export default function LoginPage() {
  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);

    try {
      const data = await loginAdmin(correo, password);

      if (data.usuario?.rol !== "ADMIN") {
        setError("Solo los administradores pueden ingresar al panel.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", JSON.stringify(data.usuario));
      navigate("/dashboard");
    } catch (err) {
      setError(err?.response?.data?.error || "No se pudo iniciar sesión");
    } finally {
      setCargando(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Card sx={{ width: "100%", borderRadius: 4 }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Panel Administrativo
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Ingresa con tu cuenta de administrador
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Box component="form" onSubmit={handleLogin}>
              <TextField
                fullWidth
                label="Correo"
                margin="normal"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
              />

              <TextField
                fullWidth
                label="Contraseña"
                type="password"
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, py: 1.4 }}
                disabled={cargando}
              >
                {cargando ? "Ingresando..." : "Ingresar"}
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}