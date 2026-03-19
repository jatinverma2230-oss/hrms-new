

"use client";

import { useEffect, useState } from "react";
import {
  Button,
  Container,
  Paper,
  Typography,
  Box
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useRouter } from "next/navigation";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AdminNavbar from "../../components/navbar";
import ResponsiveContent from "../../components/ResponsiveContent";


export default function EmployeePage() {

  const router = useRouter();


  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    const res = await fetch("/api/hr");
    const data = await res.json();

    const formatted = data.map((emp) => ({
      id: emp.id,
      first_name: emp.first_name,
      last_name: emp.last_name,
      email: emp.email,
      job_position: emp.job_position,
      department: emp.department,
      contact: emp.contact,
      employee_id: emp.employee_id,
      password: emp.password,
    }));

    setEmployees(formatted);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this employee?")) return;

    await fetch(`/api/hr?id=${id}`, { method: "DELETE" });
    fetchEmployees();
  };

  const columns = [
    {
      field: "actions",
      headerName: "Actions",
      flex: 1,
      headerAlign:"center",
      align:"center",
      sortable: false,
      renderCell: (params) => (
        <>
          <IconButton
            color="primary"
            onClick={() =>
              router.push(`/admin/employee/addEmp?id=${params.row.id}`)
            }
          >
            <EditIcon />
          </IconButton>

          <IconButton
            color="error"
            onClick={() => handleDelete(params.row.id)}
          >
            <DeleteIcon />
          </IconButton>
        </>
      ),
    },
    { field: "id", headerName: "ID", flex: 1 ,headerAlign:"center",align:"center" },
    { field: "first_name", headerName: "First Name", flex: 1 ,headerAlign:"center",align:"center"},
    { field: "last_name", headerName: "Last Name", flex: 1,headerAlign:"center",align:"center" },
    { field: "email", headerName: "Email", flex: 1,headerAlign:"center",align:"center"},
    { field: "job_position", headerName: "Position", flex: 1,headerAlign:"center",align:"center" },
    { field: "department", headerName: "Department", flex: 1 ,headerAlign:"center",align:"center"},
    { field: "contact", headerName: "Mobile", flex: 1 ,headerAlign:"center",align:"center"},
    { field: "employee_id", headerName: "Employee ID", flex: 1,headerAlign:"center",align:"center" },
    { field: "password", headerName: "Password", flex: 1 ,headerAlign:"center",align:"center"},

  ];

  return (
    <>
      <AdminNavbar />

      <ResponsiveContent>
        <Box
          sx={{
            minHeight: "100vh",
            background: "linear-gradient(135deg,#eef2ff,#f8fafc)",
            py: 1,
          }}
        >

          <Container maxWidth="xl">

          <Paper
            elevation={6}
            sx={{
              p: 4,
              borderRadius: 1,
            }}
          >


            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Typography variant="h5" fontWeight="bold" sx={{color:"#1976d2"}}>
                Employee Management
              </Typography>

              <Button
                variant="contained"
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                }}
                onClick={() => router.push("/admin/employee/addEmp")}
              >
                Add Employee
              </Button>
            </Box>


            <div style={{ height: 520, width: "100%" }}>
              <DataGrid
                rows={employees}
                columns={columns}
                pageSizeOptions={[5, 10]}
                sx={{
                  "& .MuiDataGrid-columnHeader": {
                    backgroundColor:"#1976d2",
                    color: "white",
                    fontWeight: "bold"
                  }
                }}
                initialState={{
                  pagination: {
                    paginationModel: { pageSize: 5, page: 0 },
                  },
                }}
                disableRowSelectionOnClick
               
              />
            </div>

          </Paper>

        </Container>
        </Box>
      </ResponsiveContent>
    </>
  );
}