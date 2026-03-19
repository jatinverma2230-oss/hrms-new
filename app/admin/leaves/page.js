
"use client";

import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Button,
  Container,
  Paper,
  Typography,
  Chip,
  Box
} from "@mui/material";
import AdminNavbar from "@/app/components/navbar";
import ResponsiveContent from "@/app/components/ResponsiveContent";
import ThumbDownOffAltIcon from '@mui/icons-material/ThumbDownOffAlt';
import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField } from "@mui/material";

export default function LeaveRequests() {

  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [statusType, setStatusType] = useState("");
  const [adminReason, setAdminReason] = useState("");

  const [rows, setRows] = useState([]);

  const fetchLeaves = async () => {

    const res = await fetch("/api/leave");

    if (!res.ok) {
      console.error("Error:", res.status);
      return;
    }

    const data = await res.json();
    setRows(data);
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const updateLeave = async () => {

    if (statusType === "Rejected" && !adminReason.trim()) {
      alert("Reason is required for rejection");
      return;
    }

    await fetch("/api/leave", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: selectedId,
        status: statusType,
        admin_reason: adminReason
      })
    });

    setOpen(false);
    fetchLeaves();
  };

  const columns = [

    {
      field: "approve",
      headerName: "Approve",
      flex:1,
      headerAlign:"center",
      align:"center",
      renderCell: (params) => {
        if (params.row.status !== "pending") return null;
        return (
          <Button
            variant="contained"
            color="success"
            size="small"
            onClick={() => {
              setSelectedId(params.row.id);
              setStatusType("Approved");
              setAdminReason("");
              setOpen(true);
            }}
          >
            <ThumbUpOffAltIcon />
          </Button>
        );
      }
    },
    {
      field: "reject",
      headerName: "Reject",
      flex:1,
      headerAlign:"center",
      align:"center",
      renderCell: (params) => {
        if (params.row.status !== "pending") return null;
        return (
          <Button
            variant="contained"
            color="error"
            size="small"
            onClick={() => {
              setSelectedId(params.row.id);
              setStatusType("Rejected");
              setAdminReason("");
              setOpen(true);
            }}
          >
            <ThumbDownOffAltIcon />
          </Button>
        );
      }
    },

    {
      field: "status",
      headerName: "Status",
     flex:1,
     headerAlign:"center",
     align:"center",
      renderCell: (params) => {
        const value = params.value;

        return (
          <Chip
            label={value}
            color={
              value === "Approved"
                ? "success"
                : value === "Rejected"
                  ? "error"
                  : "warning"
            }
            variant="outlined"
          />
        );
      }
    },
    { field: "admin_reason", headerName: "Admin Description",flex:1 ,headerAlign:"center",align:"center"},
    { field: "employee_name", headerName: "Employee", flex:1,headerAlign:"center",align:"center" },
    { field: "from_date", headerName: "From", flex:1,headerAlign:"center",align:"center" },
    { field: "to_date", headerName: "To",flex:1,headerAlign:"center",align:"center" },
    { field: "reason", headerName: "Leave Description", flex:1,headerAlign:"center",align:"center" }


  ];

  return (
    <>
      <AdminNavbar />

      <ResponsiveContent>
      <Container
        maxWidth="xl"
        sx={{
          mb: 5,
          minHeight: "100vh",
          background: "linear-gradient(135deg,#eef2f7,#dfe9f3)",
          p: 4,
          borderRadius: 1
        }}
      >

        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 1
          }}
        >

          <Typography variant="h5" fontWeight="bold" mb={3} sx={{ color: "#1976d2" }}>
            Leave Requests
          </Typography>

          <Box sx={{ height: 420 }}>

            <div style={{ height: 400, marginTop: 20 }}>
              <DataGrid
                rows={rows}
                columns={columns}
                pageSize={5}
                getRowId={(row) => row.id}
                sx={{
                  "& .MuiDataGrid-columnHeader": {
                    backgroundColor: "#1976d2", 
                    color: "white"
                  }
                }}
              />
            </div>

          </Box>

        </Paper>

      </Container>
      </ResponsiveContent>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">

        <DialogTitle>
          {statusType === "Approved" ? "Approve Leave" : "Reject Leave"}
        </DialogTitle>

        <DialogContent>
          <TextField
            label="Admin Reason"
            fullWidth
            multiline
            rows={3}
            value={adminReason}
            onChange={(e) => setAdminReason(e.target.value)}
            sx={{ mt: 2 }}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>

          <Button
            variant="contained"
            color={statusType === "Approved" ? "success" : "error"}
            onClick={updateLeave}
          >
            Submit
          </Button>
        </DialogActions>

      </Dialog>
    </>
  );
}

