import {
  Button,
  Card,
  CardContent,
  FormControl,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import {useEffect, useState} from "react";
import { useNavigate } from "react-router-dom"

const data = {
  name: "",
  email: "",
  password:""
};

function SignUp() {

  const [signIn, setSignIn] = useState(false);
  const [formData, setFormData] = useState(data);

  const navigate = useNavigate();

  useEffect( ()=>{
    if(signIn){
      navigate("/login");
    }
  } , [signIn, navigate]);

  function handleChange(e:React.ChangeEvent<HTMLInputElement>){
    setFormData({...formData, [e.target.name]: e.target.value})
  };

  async function handleSubmit(e: React.FormEvent){
    e.preventDefault();

    try{
      const res = await axios.post("http://localhost:3000/auth/signup", formData, 
        {
          headers: {"Content-Type":"application/json"},
        });
        console.log("ans", res.data);

      if(res.data.success){
        setSignIn(true);
      }
      else{
        alert(res.data.message);
      }
    }

    catch(error){
      setSignIn(false);
    }
  }

  return (
    <Grid
      container
      justifyContent="center"
      alignItems="center"
      sx={{
        minHeight: "calc(100vh - 128px)", 
        backgroundColor: "#f8f9fa",
        padding: 2,
      }}
    >
      <Grid size={{xs:12, sm:8, lg:4}}>
        <Card
          sx={{
            borderRadius: 3,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            backgroundColor: "#fff",
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Typography
              variant="h4"
              component="h2"
              sx={{
                fontWeight: "bold",
                textAlign: "center",
                color: "#2C3E50",
                mb: 3,
              }}
            >
              Sign-Up
            </Typography>

            <FormControl fullWidth>
              <TextField
                label="Name"
                name="name"
                value={formData.name}
                variant="outlined"
                onChange={handleChange}
                sx={{ mb: 2 }}
              />
              <TextField
                label="Email"
                name="email"
                value={formData.email}
                type="email"
                onChange={handleChange}
                variant="outlined"
                sx={{ mb: 2 }}
              />
              <TextField
                label="Password"
                name="password"
                value={formData.password}
                type="password"
                onChange={handleChange}
                variant="outlined"
                sx={{ mb: 3 }}
              />

              <Button 
                variant="contained"
                onClick={handleSubmit}
                sx={{
                  py: 1.2,
                  fontSize: "1rem",
                  borderRadius: 2,
                  textTransform: "none",
                  backgroundColor: "#3498DB",
                  "&:hover": { backgroundColor: "#2980B9" },
                }}
              >
                Sign Up
              </Button>
            </FormControl>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default SignUp;
