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
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const data = {
  websiteUrl: "",
  userName: "",
  password:""
}

function Password() {
  const navigate = useNavigate();
  //const [pass, setPass] = useState(false);
  const [formData, setFormData] = useState(data);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>){
    setFormData({...formData, [e.target.name]: e.target.value})
  };

  async function handleSubmit(){
    try{
      const token = localStorage.getItem("accessToken");
      if(!token){
        alert("Please login again");
        navigate('/login')
        return;
      }


      const res = await axios.post("http://localhost:3000/passwords", formData,
        {
          headers: {"Content-Type":"application/json",
                    Authorization: `bearer ${token}`
          }
        }
      );
      

      if(res.data.success){
        alert("Password saved successfully!")
        setFormData(data);
      }
      else{
        alert("There is some error. Save password again")
      }
    }
    catch(error){
      throw new Error("Not able to submit values")
    }
  }

  function handleClick(){
    navigate('/get')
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
                mb: 1,
              }}
            >
              Lock-Magic
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{
                textAlign: "center",
                color: "text.secondary",
                mb: 3,
              }}
            >
              Your trusted guardian in the digital world
            </Typography>

            <FormControl fullWidth>
              <TextField
                label="Website URL"
                name="websiteUrl"
                value={formData.websiteUrl}
                onChange={handleChange}
                variant="outlined"
                sx={{ mb: 2 }}
              />

              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid size={{xs:12, sm:6}}>
                  <TextField label="Username" name="userName" value={formData.userName} onChange={handleChange}
                  variant="outlined" fullWidth />
                </Grid>
                <Grid size={{xs:12, sm:6}}>
                  <TextField
                    label="Password" name="password" value={formData.password} onChange={handleChange}
                    type="password"
                    variant="outlined"
                    fullWidth
                  />
                </Grid>
              </Grid>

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
                  marginBottom:'10px'
                }}
              >
                Save Password
              </Button>
              <Button
                variant="contained"
                onClick={handleClick}
                sx={{
                  py: 1.2,
                  fontSize: "1rem",
                  borderRadius: 2,
                  textTransform: "none",
                  backgroundColor: "#3498DB",
                  "&:hover": { backgroundColor: "#2980B9" },
                }}
              >
                Get All Passwords
              </Button>
            </FormControl>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default Password;

