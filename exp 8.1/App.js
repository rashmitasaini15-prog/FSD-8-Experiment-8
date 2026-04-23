import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  TextField,
  Button,
  Container,
  Typography,
  Box,
  Alert,
  CircularProgress
} from "@mui/material";
function App() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const onSubmit = (data) => {
    setLoading(true);
    setResponse(null);

    setTimeout(() => {
      if (data.email === "student@gmail.com" && data.password === "123456") {
        setResponse({ type: "success", text: "Login Successful" });
      } else {
        setResponse({ type: "error", text: "Invalid Email or Password" });
      }
      setLoading(false);
    }, 1500);
  };
  return (
    <Container maxWidth="sm">
      <Box mt={8} p={4} boxShadow={3} borderRadius={2}>
        <Typography variant="h5" align="center" gutterBottom>
          Login Form
        </Typography>

        {response && (
          <Alert severity={response.type} sx={{ mb: 2 }}>
            {response.text}
          </Alert>
        )}
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email format"
              }
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Minimum 6 characters required"
              }
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
          <Box mt={2}>
            <Button
              variant="contained"
              type="submit"
              fullWidth
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : "Login"}
            </Button>
          </Box>
        </form>
      </Box>
    </Container>
  );
}
export default App;
