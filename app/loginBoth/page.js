


// "use client";

// import { useEffect } from "react";
// import { signIn, useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";

// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";

// import {
//   Container,
//   Paper,
//   Typography,
//   TextField,
//   Button,
//   Box,
//   Divider,
// } from "@mui/material";

// const loginSchema = z.object({
//   email: z.string().email("Enter valid email"),
//   password: z.string().min(4, "Password must be at least 4 characters"),
// });

// export default function LoginPage() {
//   const router = useRouter();
//   const { data: session } = useSession();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: zodResolver(loginSchema),
//   });

//   const onSubmit = async (data) => {
//     await signIn("credentials", {
//       email: data.email,
//       password: data.password,
//       redirect: false,
//     });
//   };

//   useEffect(() => {
//     if (session?.user?.role === "admin") {
//       router.push("/admin/employee");
//     }

//     if (session?.user?.role === "employee") {
//       router.push("/employee/dashboard");
//     }
//   }, [session, router]);

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         background: "linear-gradient(135deg,#e0e7ff,#f8fafc)",
//         display: "flex",
//         alignItems: "center",
//       }}
//     >
//       <Container maxWidth="sm">

//         <Paper
//           elevation={8}
//           sx={{
//             p: 5,
//             borderRadius: 4,
//           }}
//         >
//           <Typography
//             variant="h4"
//             fontWeight="bold"
//             align="center"
//             sx={{ mb: 1 }}
//           >
//             HRMS Portal
//           </Typography>

//           <Typography
//             variant="body2"
//             align="center"
//             sx={{ color: "text.secondary", mb: 3 }}
//           >
//             Sign in to access your dashboard
//           </Typography>

//           <Box component="form" onSubmit={handleSubmit(onSubmit)}>

//             <TextField
//               fullWidth
//               label="Email Address"
//               margin="normal"
//               {...register("email")}
//               error={!!errors.email}
//               helperText={errors.email?.message}
//             />

//             <TextField
//               fullWidth
//               label="Password"
//               type="password"
//               margin="normal"
//               {...register("password")}
//               error={!!errors.password}
//               helperText={errors.password?.message}
//             />

//             <Button
//               fullWidth
//               variant="contained"
//               type="submit"
//               size="large"
//               sx={{
//                 mt: 3,
//                 borderRadius: 2,
//                 textTransform: "none",
//                 fontSize: 16,
//               }}
//             >
//               Sign In
//             </Button>

//           </Box>

//           <Divider sx={{ my: 3 }}>OR</Divider>

//           <Button
//             variant="outlined"
//             fullWidth
//             size="large"
//             sx={{
//               borderRadius: 2,
//               textTransform: "none",
//             }}
//             onClick={() => router.push("/components/signup")}
//           >
//             Create Admin Account
//           </Button>

//         </Paper>

//       </Container>
//     </Box>
//   );
// }







"use client";

import { useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Divider,
} from "@mui/material";

const loginSchema = z.object({
  email: z.string().email("Enter valid email"),
  password: z.string().min(4, "Password must be at least 4 characters"),
});

export default function LoginPage() {
  const router = useRouter();
  const { data: session } = useSession();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });
  };

  useEffect(() => {
    if (session?.user?.role === "admin") {
      router.push("/admin/employee");
    }
    if (session?.user?.role === "employee") {
      router.push("/employee/dashboard");
    }
  }, [session, router]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f0f2f5",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          boxShadow: 6,
          borderRadius: 4,
          overflow: "hidden",
          minHeight: "600px",
        }}
      >
      
        <Box
          sx={{
            flex: 1,
            backgroundImage: `url('/hr-login.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            marginLeft:-3,  
          }}
        />

    
        <Box
          sx={{
            flex: 1,
            p: 6,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            backgroundColor: "white",
            marginRight:-6,
          }}
        >
          <Typography
            variant="h4"
            fontWeight="bold"
            align="center"
            sx={{ mb: 2 }}
          >
            HRMS Portal
          </Typography>

          <Typography
            variant="body2"
            align="center"
            sx={{ color: "text.secondary", mb: 3 }}
          >
            Sign in to access your dashboard
          </Typography>

          <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            <TextField
              fullWidth
              label="Email Address"
              margin="normal"
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              margin="normal"
              {...register("password")}
              error={!!errors.password}
              helperText={errors.password?.message}
            />

            <Button
              fullWidth
              variant="contained"
              type="submit"
              size="large"
              sx={{
                mt: 3,
                borderRadius: 2,
                textTransform: "none",
                fontSize: 16,
              }}
            >
              Sign In
            </Button>
          </Box>

          <Divider sx={{ my: 3 }}>OR</Divider>

          <Button
            variant="outlined"
            fullWidth
            size="large"
            sx={{
              borderRadius: 2,
              textTransform: "none",
            }}
            onClick={() => router.push("/components/signup")}
          >
            Create Admin Account
          </Button>
        </Box>
      </Container>
    </Box>
  );
}