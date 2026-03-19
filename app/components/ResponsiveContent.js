"use client";

import { Box } from "@mui/material";
import { useDrawer } from "../context/DrawerContext";

const drawerWidth = 220;

export default function ResponsiveContent({ children }) {
  const { open } = useDrawer();

  return (
    <Box
      sx={{
        marginLeft: open ? `${drawerWidth}px` : "0px",
        transition: "margin-left 0.3s ease-in-out",
        p: 3,
      }}
    >
      <Box sx={{ mt: 8 }}>
        {children}
      </Box>
    </Box>
  );
}
