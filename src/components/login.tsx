import { Button, FormControl, Grid, TextField, Typography, Paper } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const initialForm = { email: "", password: "" };

function Login() {
  const [login, setLogin] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const navigate = useNavigate();

  useEffect(() => {
    const interceptor = axios.interceptors.response.use(
      (res) => res,
      async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            const refreshToken = localStorage.getItem("refreshToken");
            if (!refreshToken) throw new Error("No refresh token found");

            const res = await axios.post("http://localhost:3000/auth/refresh", {
              token: refreshToken,
            });

            if (res.data.accessToken) {
              localStorage.setItem("accessToken", res.data.accessToken);
              originalRequest.headers["Authorization"] = `Bearer ${res.data.accessToken}`;
              return axios(originalRequest);
            }
          } catch (err) {
            localStorage.clear();
            navigate("/login");
          }
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.response.eject(interceptor);
    };
  }, [navigate]);

  // Navigate after login
  useEffect(() => {
    if (login) {
      navigate("/passwords");
    }
  }, [login, navigate]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/auth/login",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("Login response:", res.data); 

      if (res.data.success) {
        localStorage.setItem("accessToken", res.data.accessToken);
        localStorage.setItem("refreshToken", res.data.refreshToken || res.data.RefreshToken);

        //console.log("Tokens stored in localStorage");
        setLogin(true);
      } else {
        alert(res.data.message || "Login failed");
      }
    } catch (error: any) {
      console.error("Login error:", error);
      alert(error.response?.data?.message || "Login request failed");
      setLogin(false);
    }
  }

  return (
    <Grid
      container
      justifyContent="center"
      alignItems="center"
      sx={{
        minHeight: "80vh",
        backgroundColor: "#f8f9fa",
        padding: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          padding: 4,
          borderRadius: 3,
          width: "100%",
          maxWidth: 400,
        }}
      >
        <FormControl fullWidth component="form" onSubmit={handleSubmit}>
          <Typography
            variant="h5"
            component="h2"
            sx={{
              marginBottom: 2,
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            Login
          </Typography>
          <TextField
            label="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            variant="outlined"
            sx={{ marginBottom: 2, borderRadius: 2 }}
          />
          <TextField
            label="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            type="password"
            variant="outlined"
            sx={{ marginBottom: 3, borderRadius: 2 }}
          />
          <Button
            variant="contained"
            type="submit"
            sx={{
              paddingY: 1,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 500,
            }}
          >
            Login
          </Button>
        </FormControl>
      </Paper>
    </Grid>
  );
}

export default Login;
