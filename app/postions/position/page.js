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
    MenuItem,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
} from "@mui/material";

const positionSchema = z.object({
    positionName: z.string().min(2, "Position name must be at least 2 characters"),
    hierarchyLevel: z.string().min(1, "Hierarchy level is required"),
});

export default function PositionForm() {
    const [positions, setPositions] = useState([]);
    

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(positionSchema),
        defaultValues: {
            positionName: "",
            hierarchyLevel: "",
        },
    });

    useEffect(() => {
        fetchPositions();
    }, []);

    const fetchPositions = async () => {
        const res = await fetch("/api/positions");
        const data = await res.json();
        setPositions(data);
    };

    const onSubmit = async (data) => {
        const res = await fetch("/api/positions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        const result = await res.json();

        if (!res.ok) {
            alert(result.error); 
            return;
        }

        alert("Position Added Successfully");
        reset();
        fetchPositions();
    };


    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete?")) return;

        await fetch(`/api/positions?id=${id}`, {
            method: "DELETE",
        });

        fetchPositions();
    };

    
    return (
        <Container maxWidth="md">

            <Paper sx={{ mt: 6, p: 5, borderRadius: 3 }}>
                <Typography variant="h5" fontWeight="bold" align="center" gutterBottom>
                    Add Position
                </Typography>

                <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 3 }}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <Controller
                                name="positionName"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Position Name"
                                        fullWidth
                                        error={!!errors.positionName}
                                        helperText={errors.positionName?.message}
                                    />
                                )}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Controller
                                name="hierarchyLevel"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Hierarchy Level"
                                        select
                                        fullWidth
                                        sx={{ minWidth: 222 }}
                                        error={!!errors.hierarchyLevel}
                                        helperText={errors.hierarchyLevel?.message}
                                    >
                                        <MenuItem value="">Select Level</MenuItem>
                                        <MenuItem value="1">Level 1</MenuItem>
                                        <MenuItem value="2">Level 2</MenuItem>
                                        <MenuItem value="3">Level 3</MenuItem>
                                        <MenuItem value="4">Level 4</MenuItem>
                                    </TextField>
                                )}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Button type="submit" variant="contained" fullWidth size="large">
                                Save Position
                            </Button>
                        </Grid>
                    </Grid>
                </Box>
            </Paper>

            
            <Paper sx={{ mt: 4, p: 3 }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                    Positions List
                </Typography>

                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell><b>ID</b></TableCell>
                            <TableCell><b>Position Name</b></TableCell>
                            <TableCell><b>Hierarchy Level</b></TableCell>
                            <TableCell align="center"><b>Actions</b></TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {positions.map((pos) => (
                            <TableRow key={pos.id}>
                                <TableCell>{pos.id}</TableCell>
                                <TableCell>{pos.position_name}</TableCell>
                                <TableCell>Level {pos.hierarchy_level}</TableCell>


                                <TableCell align="center">

                                    <Button
                                        variant="contained"
                                        color="error"
                                        size="small"
                                        onClick={() => handleDelete(pos.id)}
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