"use client";
import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Container,
  Paper,
  Typography,
  Chip,
  Box
} from "@mui/material";
import AdminNavbar from "@/app/components/navbar";
import ResponsiveContent from "@/app/components/ResponsiveContent";

export default function LeaveHistory() {

  const [rows, setRows] = useState([]);

  const fetchLeaves = async () => {
    const res = await fetch("/api/leave");
    const data = await res.json();
    setRows(data);
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const columns = [

    {
      field: "from_date",
      headerName: "From Date",
      flex:1,
       headerAlign: "center",
       align: "center"
    },

    {
      field: "to_date",
      headerName: "To Date",
     flex:1,
       headerAlign: "center",
       align: "center"
    },

    {
      field: "reason",
      headerName: "Reason",
     flex:1,
       headerAlign: "center",
       align: "center"
    },
    {
      field: "admin_reason",
      headerName: "Admin Reason",
     flex:1,
       headerAlign: "center",
       align: "center"
    },

    {
      field: "status",
      headerName: "Status",
      flex:1,
      headerAlign:"center",
      align:"center",
      renderCell: (params) => {

        let color = "default";

        if (params.value === "Approved") color = "success";
        if (params.value === "Rejected") color = "error";
        if (params.value === "Pending") color = "warning";

        return (
          <Chip
            label={params.value}
            color={color}
            size="small"
            sx={{ fontWeight: "bold" }}
          />
        );
      }
    }
  ];

  return (
    <>
      <AdminNavbar />

      <ResponsiveContent>
      <Container maxWidth="xl" >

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
            sx={{ color: "#1976d2" }}
          >
            My Leave Requests
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            mb={3}
          >
            Track the status of your leave applications
          </Typography>

          <Box sx={{ height: 400 }}>

            <DataGrid
              rows={rows}
              columns={columns}
              pageSize={5}  
              getRowId={(row) => row.id}
              sx={{
               
                "& .MuiDataGrid-columnHeader": {
                  backgroundColor:"#1976d2",    
                  color: "white",
                  fontWeight: "bold"
                }
              }}
              disableRowSelectionOnClick
            />

          </Box>

        </Paper>

      </Container>
      </ResponsiveContent>
    </>
  );
}