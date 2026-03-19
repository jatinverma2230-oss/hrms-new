
"use client";

import { Container, Paper, Typography, Grid, Box } from "@mui/material";
import { useSession } from "next-auth/react";
import AdminNavbar from "@/app/components/navbar";
import ResponsiveContent from "@/app/components/ResponsiveContent";

export default function Dashboard() {

  const { data: session } = useSession();

  const name = session?.user?.name;
  const role = session?.user?.role;

  return (
    <>
      <AdminNavbar />

      <ResponsiveContent>
      <Container maxWidth="lg">

        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 3,
            mb: 4
          }}
        >
          <Typography variant="h5" fontWeight="bold">
            Welcome, {name} 👋
          </Typography>

          <Typography sx={{ mt: 1 }} color="text.secondary">
            Role: {role}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Manage your attendance, leave requests and employee data from here.
          </Typography>
        </Paper>

      </Container>
      </ResponsiveContent>
    </>
  );
}