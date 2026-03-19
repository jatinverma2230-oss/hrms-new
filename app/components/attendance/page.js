


"use client";

import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Container,
  Paper,
  Typography,
  TextField,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box
} from "@mui/material";
import AdminNavbar from "../navbar";
import ResponsiveContent from "../ResponsiveContent";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers";
import { useSession } from "next-auth/react";

export default function AttendancePage() {

  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("");
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);
  const [rows, setRows] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);

  const [employee, setEmployee] = useState("");
  const [employees, setEmployees] = useState([]);

  const { data: session } = useSession();

  const [open, setOpen] = useState(false);
  const [detailsRows, setDetailsRows] = useState([]);

  console.log(detailsRows);
  const columns = [
    {
      field: "view",
      headerName: "View",
      flex:1, 
      headerAlign:"center",
      align:"center",
      renderCell: (params) => (
        <Button
          variant="contained"
          size="small"
          sx={{ textTransform: "none" }}
          onClick={() =>
            viewAttendance(params.row.employee_id, params.row.date)
          }
        >
          View
        </Button>
      )
    },
    { field: "name", headerName: "Employee", flex:1 ,headerAlign:"center",align:"center"},

    ...(session?.user?.role === "admin"
      ? [
        { field: "job_position", headerName: "Position", flex:1,headerAlign:"center",align:"center" },
        { field: "department", headerName: "Department", flex:1 ,headerAlign:"center",align:"center"},
      ]
      : []),

    { field: "date", headerName: "Date", flex:1,headerAlign:"center",align:"center" },
    { field: "login_time", headerName: "Login", flex:1,headerAlign:"center",align:"center" },
    { field: "logout_time", headerName: "Logout", flex:1,headerAlign:"center",align:"center" },
    { field: "total_hours", headerName: "Working Hours", flex:1,headerAlign:"center",align:"center"}


  ];

  const detailsColumns = [
    { field: "login_time", headerName: "Login Time",flex:1,headerAlign:"center",align:"center"},
    { field: "logout_time", headerName: "Logout Time", flex:1,headerAlign:"center",align:"center"},
    { field: "total_hrs", headerName: "Total Time", flex:1,headerAlign:"center",align:"center" }
  ];

  const fetchDepartments = async () => {
    const res = await fetch("/api/department");
    const data = await res.json();
    setDepartments(data);
  };

  const fetchPositions = async () => {
    const res = await fetch("/api/positions");
    const data = await res.json();
    setPositions(data);
  };

  const fetchEmployees = async () => {
    const res = await fetch("/api/hr");
    const data = await res.json();
    setEmployees(data);
  };

  const fetchAttendance = async () => {

    let url = `/api/attendance?department=${department}&position=${position}&employee=${employee}`;

    if (selectedDate) {
      const formattedDate = selectedDate.toISOString().split("T")[0];
      url += `&date=${formattedDate}`;
    }

    const res = await fetch(url);

    if (!res.ok) {
      console.error("Failed to fetch attendance:", res.status);
      return;
    }

    const data = await res.json();
    setRows(data);
  };

  const viewAttendance = async (employeeId, date) => {

    const res = await fetch(
      `/api/attendance/details?employee_id=${employeeId}&date=${date}`
    );

    const data = await res.json();

    setDetailsRows(data);
    setOpen(true);
  };

  useEffect(() => {
    fetchAttendance();
  }, [department, position, selectedDate, employee]);

  useEffect(() => {
    fetchDepartments();
    fetchPositions();
    fetchEmployees();
  }, []);



  const totalHoursFormatted = (() => {
    const totalSeconds = detailsRows.reduce((sum, row) => {
      if (!row.login_time || !row.logout_time) return sum;

      const [lh, lm, ls] = row.login_time.split(":").map(Number);
      const [oh, om, os] = row.logout_time.split(":").map(Number);

      const loginSeconds = lh * 3600 + lm * 60 + ls;
      const logoutSeconds = oh * 3600 + om * 60 + os;

      return sum + (logoutSeconds - loginSeconds);
    }, 0);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);

    return `${hours}h ${minutes}m`;
  })();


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
          borderRadius: 3
        }}
      >

        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 3
          }}
        >

          <Typography variant="h5" fontWeight="bold" mb={2} sx={{ color: "#1976d2" }}>
            Attendance
          </Typography>

          {session?.user?.role === "admin" && (

            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                mb: 3
              }}
            >

              <TextField
                select
                size="small"
                label="Employee"
                value={employee}
                onChange={(e) => setEmployee(e.target.value)}
                sx={{ width: 220 }}
              >
                <MenuItem value="">All</MenuItem>

                {employees.map((emp) => (
                  <MenuItem key={emp.id} value={emp.id}>
                    {emp.first_name} {emp.last_name}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                size="small"
                label="Department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                sx={{ width: 220 }}
              >
                <MenuItem value="">All</MenuItem>

                {departments.map((dep) => (
                  <MenuItem key={dep.id} value={dep.department_name}>
                    {dep.department_name}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                size="small"
                label="Position"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                sx={{ width: 220 }}
              >
                <MenuItem value="">All</MenuItem>

                {positions.map((pos) => (
                  <MenuItem key={pos.id} value={pos.position_name}>
                    {pos.position_name}
                  </MenuItem>
                ))}
              </TextField>


              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Select Date"
                  value={selectedDate}
                  onChange={(newValue) => setSelectedDate(newValue)}
                  slotProps={{
                    textField: {
                      size: "small",
                      sx: {
                        width: 220,
                        "& .MuiOutlinedInput-root": {
                          height: 36
                        },
                        "& .MuiInputBase-input": {
                          padding: "6px 8px"
                        }
                      }
                    }
                  }}
                />
              </LocalizationProvider>

            </Box>

          )}




          <div style={{ height: 400, marginTop: 20 }}>

            <DataGrid
              rows={rows}
              columns={columns}
              pageSize={5}
              getRowId={(row) => `${row.employee_id}-${row.date}`}
              sx={{
                // width:"fit-content",
                "& .MuiDataGrid-columnHeader": {
                  backgroundColor: "#1976d2",
                  color: "white",
                  fontSize: "14px",
                  fontWeight: "bold"
                }
              }}
            />

          </div>

        </Paper>

      </Container>
      </ResponsiveContent>



      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 1
          }
        }}
      >

        <DialogTitle fontWeight="bold" sx={{ color: "#1976d2" }}>
          Login / Logout Sessions
        </DialogTitle>

        <DialogContent>

          <div style={{ height: 300 }}>

            <DataGrid
              rows={detailsRows}
              columns={detailsColumns}
              pageSize={5}
              getRowId={(row) => row.id}
              sx={{
                "& .MuiDataGrid-columnHeader": {
                  backgroundColor: "#1976d2",
                  color: "white",
                  fontSize: "14px"
                }

              }}
            />

          </div>

          <Typography
            variant="subtitle1"
            fontWeight="bold"
            color="#1976d2"
            sx={{ mt: 2, textAlign: "right" }}
          >
            Total Time: {totalHoursFormatted}
          </Typography>

        </DialogContent>

        <DialogActions>
          <Button
            variant="contained"
            onClick={() => setOpen(false)}
          >
            Close
          </Button>
        </DialogActions>

      </Dialog>

    </>
  );
}

