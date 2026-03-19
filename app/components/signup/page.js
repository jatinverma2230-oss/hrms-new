


"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { z } from "zod";

import {
  Container,
  Box,
  TextField,
  Typography,
  Button,
  Paper,
} from "@mui/material";

const formSchema = z
  .object({
    firstName: z.string().min(3, "Min length should be 3").max(20),
    lastName: z.string().min(3).max(20),
    contact: z.string().regex(/^[0-9]{10}$/, "Enter valid 10-digit number"),
    email: z.string().email("Invalid email"),
  role: z.string().min(2, "Role is required").max(50),
    password: z
      .string()
      .min(4, "Minimum 4 characters required"),
      
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    message: "Passwords don't match",
    path: ["confirm"],
  });

export default function MyForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data) => {
    const res = await fetch("/api/hr", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      alert("User saved to PostgreSQL ✅");
      reset();
      router.push("/admin/login");
    } else {
      alert("Error saving user ❌");
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ mt: 8, p: 4, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom align="center">
          User Registration
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          sx={{ mt: 2 }}
        >
          <TextField
            label="First Name"
            fullWidth
            margin="normal"
            {...register("firstName")}
            error={!!errors.firstName}
            helperText={errors.firstName?.message}
          />

          <TextField
            label="Last Name"
            fullWidth
            margin="normal"
            {...register("lastName")}
            error={!!errors.lastName}
            helperText={errors.lastName?.message}
          />

          <TextField
            label="Contact Number"
            fullWidth
            margin="normal"
            {...register("contact")}
            error={!!errors.contact}
            helperText={errors.contact?.message}
          />

          <TextField
            label="Role"
            fullWidth
            margin="normal"
            {...register("role")}
            error={!!errors.role}
            helperText={errors.role?.message}
          />

          <TextField
            label="Email"
            type="email"
            fullWidth
            margin="normal"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <TextField
            label="Confirm Password"
            type="password"
            fullWidth
            margin="normal"
            {...register("confirm")}
            error={!!errors.confirm}
            helperText={errors.confirm?.message}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            sx={{ mt: 3, py: 1.2 }}
          >
            Submit
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}