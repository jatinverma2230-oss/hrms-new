
"use client";
import { Controller } from "react-hook-form";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import {
    Container,
    Box,
    TextField,
    Typography,
    Button,
    Grid,
    Paper,
    MenuItem,
} from "@mui/material";
import AdminNavbar from "../../../components/navbar";
import ResponsiveContent from "../../../components/ResponsiveContent";


const employeeSchema = z.object({
    firstName: z.string().min(2, "First name required"),
    lastName: z.string().min(2, "Last name required"),
    contact: z.string().regex(/^[0-9]{10}$/, "Enter valid 10-digit mobile"),
    email: z.string().email("Invalid email"),
    jobposition: z.string().min(2, "Job position required"),
    department: z.string().min(2, "Department required"),
    dateofjoining: z.string().min(1, "Date of joining required"),
    employeeId: z.string().min(3, "Employee ID required"),
    role: z.string(),
    password: z.string(),
});

export default function AddEditEmployee() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    const [positions, setPositions] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);

    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(employeeSchema),
        defaultValues: { role: "employee" },
    });


    useEffect(() => {
        const fetchPositions = async () => {
            const res = await fetch("/api/positions");
            const data = await res.json();
            setPositions(data);
        };
        fetchPositions();
    }, []);


    useEffect(() => {
        const fetchDepartments = async () => {
            const res = await fetch("/api/department");
            const data = await res.json();
            setDepartments(data);
        };
        fetchDepartments();
    }, []);


    useEffect(() => {
        if (!id) return setLoading(false);

        const fetchEmployee = async () => {
            const res = await fetch("/api/hr");
            const data = await res.json();
            const emp = data.find((e) => e.id === parseInt(id));
          
            if (emp) {
                reset({
                    firstName: emp.first_name,
                    lastName: emp.last_name,
                    email: emp.email,
                    contact: emp.contact,
                    jobposition: emp.job_position,
                    department: emp.department,
                    dateofjoining: emp.date_of_joining,
                    employeeId: emp.employee_id,
                    role: emp.role || "Employee",                   
                    password: emp.password,
                });
            }
            setLoading(false);
        };
        fetchEmployee();
    }, [id, reset]);

    const onSubmit = async (data) => {
        const method = id ? "PUT" : "POST";
        const body = id ? { id, ...data } : data;

        const res = await fetch("/api/hr", {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });

        if (res.ok) {
            alert(`Employee ${id ? "updated" : "added"} successfully `);
            router.push("/admin/employee");
        } else {
            const error = await res.json();
            alert(error.error || "Something went wrong ❌");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <>
         <AdminNavbar />
         <ResponsiveContent>
        <Container maxWidth="sm" >
            <Paper elevation={3} sx={{ mt: -1, p: 4, borderRadius: 3 }}>
                <Typography variant="h5" fontWeight="bold" sx={{color:"#1976d2" , fontWeight:"bold"}} gutterBottom align="center">
                    {id ? "Edit Employee" : "Add New Employee"}
                </Typography>

                <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="First Name"
                                fullWidth
                                {...register("firstName")}
                                error={!!errors.firstName}
                                helperText={errors.firstName?.message}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Last Name"
                                fullWidth
                                {...register("lastName")}
                                error={!!errors.lastName}
                                helperText={errors.lastName?.message}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Work Email"
                                fullWidth
                                {...register("email")}
                                error={!!errors.email}
                                helperText={errors.email?.message}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Mobile Number"
                                fullWidth
                                {...register("contact")}
                                error={!!errors.contact}
                                helperText={errors.contact?.message}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <Controller
                                name="jobposition"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        label="Job Position"
                                        select
                                        fullWidth
                                        sx={{ minWidth: 222 }}
                                        {...field}
                                        error={!!errors.jobposition}
                                        helperText={errors.jobposition?.message}
                                    >
                                        <MenuItem value="">Select Position</MenuItem>
                                        {positions.map((pos) => (
                                            <MenuItem key={pos.id} value={pos.position_name}>
                                                {pos.position_name} (Level {pos.hierarchy_level})
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                )}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <Controller
                                name="department"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        label="Department"
                                        select fullWidth {...field}
                                        sx={{ minWidth: 222 }}>
                                        <MenuItem value="">Select Department</MenuItem>
                                        {departments.map((dept) => (
                                            <MenuItem key={dept.id} value={dept.department_name}>
                                                {dept.department_name}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                )}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Date of Joining"
                                type="date"
                                fullWidth
                                sx={{ minWidth: 222 }}
                                InputLabelProps={{ shrink: true }}
                                {...register("dateofjoining")}
                                error={!!errors.dateofjoining}
                                helperText={errors.dateofjoining?.message}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Role"
                                fullWidth
                                {...register("role")}
                                error={!!errors.role}
                                helperText={errors.role?.message}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Employee ID"
                                fullWidth
                                {...register("employeeId")}
                                error={!!errors.employeeId}
                                helperText={errors.employeeId?.message}
                            />
                        </Grid>

                       
                        <Grid item xs={12} sm={6}>
                            <Controller
                                name="password"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        label="Password"
                                        type="password"
                                        fullWidth
                                        {...field}
                                        error={!!errors.password}
                                        helperText={errors.password?.message}
                                    />
                                )}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <Button
                                variant="outlined"
                                fullWidth
                                size="large"
                                onClick={() => router.push("/admin/employee")}
                            >
                                Cancel
                            </Button>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <Button type="submit" variant="contained" fullWidth size="large">
                                {id ? "Update Employee" : "Add Employee"}
                            </Button>
                        </Grid>
                    </Grid>
                </Box>
            </Paper>
        </Container>
         </ResponsiveContent>
        </>
    );
}   




