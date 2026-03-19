


"use client";

import { useState } from "react";
import {
  TextField,
  Button,
  Container,
  Paper,
  Typography,
  Box
} from "@mui/material";
import AdminNavbar from "@/app/components/navbar";
import ResponsiveContent from "@/app/components/ResponsiveContent";

export default function ApplyLeave() {

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");

  const applyLeave = async () => {

    await fetch("/api/leave", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        from_date: fromDate,
        to_date: toDate,
        reason
      })
    });

    alert("Leave Applied");

    setFromDate("");
    setToDate("");
    setReason("");
  };

  return (
    <>
      <AdminNavbar />

      <ResponsiveContent>
      <Container maxWidth="sm" >

        <Paper
          elevation={6}
          sx={{
            p: 4,
            borderRadius: 3
          }}
        >

          <Typography
            variant="h5"
            fontWeight="bold"
            gutterBottom
            textAlign="center"
            sx={{color:"#1976d2"}}
          >
            Apply Leave
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            textAlign="center"
            mb={3}
          >
            Submit your leave request to the admin
          </Typography>

          <Box display="flex" flexDirection="column" gap={2}>

            <TextField
              type="date"
              label="From Date"
              InputLabelProps={{ shrink: true }}
              fullWidth
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />

            <TextField
              type="date"
              label="To Date"
              InputLabelProps={{ shrink: true }}
              fullWidth
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />

            <TextField
              label="Reason"
              multiline
              rows={4}
              fullWidth
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />

            <Button
              variant="contained"
              size="large"
              sx={{
                mt: 1,
                py: 1.2,
                fontWeight: "bold",
                borderRadius: 2
              }}
              onClick={applyLeave}
            >
              Apply Leave
            </Button>

          </Box>

        </Paper>

      </Container>
      </ResponsiveContent>
    </>
  );
}