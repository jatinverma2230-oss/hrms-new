"use client";

import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Box,
    Grid,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
} from "@mui/material";


const departmentSchema = z.object({
    departmentName: z
        .string()
        .min(2, "Department name must be at least 2 characters"),
    description: z
        .string()
        .min(5, "Description must be at least 5 characters"),
});

export default function DepartmentForm() {
    const [departments, setDepartments] = useState([]);

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(departmentSchema),
        defaultValues: {
            departmentName: "",
            description: "",
        },
    });

    
    const fetchDepartments = async () => {
        const res = await fetch("/api/department"); // GET API
        const data = await res.json();
        setDepartments(data);
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    // Submit form
    const onSubmit = async (data) => {
        const res = await fetch("/api/department", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        const result = await res.json();

        if (!res.ok) {
            alert(result.error); 
            return;
        }

        alert("Department Added Successfully");
        reset();
        fetchDepartments();
    };


    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete?")) return;

        await fetch(`/api/department?id=${id}`, {
            method: "DELETE",
        });

        fetchDepartments();
    };


    return (
        <Container maxWidth="md">
            {/* ---------------- Form ---------------- */}
            <Paper sx={{ mt: 6, p: 5, borderRadius: 3 }}>
                <Typography variant="h5" fontWeight="bold" align="center" gutterBottom>
                    Add Department
                </Typography>

                <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 3 }}>
                    <Grid container spacing={2}>
                        {/* Department Name */}
                        <Grid item xs={12}>
                            <Controller
                                name="departmentName"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Department Name"
                                        fullWidth
                                        error={!!errors.departmentName}
                                        helperText={errors.departmentName?.message}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Description */}
                        <Grid item xs={12}>
                            <Controller
                                name="description"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Description"
                                        multiline
                                        rows={3}
                                        fullWidth
                                        error={!!errors.description}
                                        helperText={errors.description?.message}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Submit Button */}
                        <Grid item xs={12}>
                            <Button type="submit" variant="contained" fullWidth size="large">
                                Save Department
                            </Button>
                        </Grid>
                    </Grid>
                </Box>
            </Paper>


            <Paper sx={{ mt: 4, p: 3 }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                    Departments List
                </Typography>

                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell><b>ID</b></TableCell>
                            <TableCell><b>Department Name</b></TableCell>
                            <TableCell><b>Description</b></TableCell>
                            <TableCell><b>Action</b></TableCell>

                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {departments.map((dep) => (
                            <TableRow key={dep.id}>
                                <TableCell>{dep.id}</TableCell>
                                <TableCell>{dep.department_name}</TableCell>
                                <TableCell>{dep.description}</TableCell>
                                <TableCell align="center">

                                    <Button
                                        variant="contained"
                                        color="error"
                                        size="small"
                                        onClick={() => handleDelete(dep.id)}
                                    >
                                        Delete
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Container>
    );
}