import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { Box, Typography } from "@mui/material";

const COLORS = ["#D32F2F", "#F57C00", "#2E7D32"];

export default function EstadoTrabajosChart({ disponibles, enProceso, finalizados }) {
  const data = [
    { name: "Disponibles", value: disponibles },
    { name: "En proceso", value: enProceso },
    { name: "Finalizados", value: finalizados },
  ];

  const total = disponibles + enProceso + finalizados;

  return (
    <Box textAlign="center">
      <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>
        Estado de trabajos
      </Typography>

      <Box sx={{ position: "relative", height: 240 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={70}
              outerRadius={95}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* CENTRO */}
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <Typography variant="h6" fontWeight={900}>
            {total}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Total
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}