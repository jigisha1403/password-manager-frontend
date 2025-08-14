import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import LockIcon from '@mui/icons-material/Lock';
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  function handleClick1(){
    navigate('/');
  }
  function handleClick2(){
    navigate('/login');
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          backgroundColor: "#2C3E50", // Professional dark navy-gray
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <Toolbar>
          <LockIcon sx={{ mr: 1, fontSize: 28, color: "#ECF0F1" }} />
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              fontWeight: "bold",
              color: "#ECF0F1",
              letterSpacing: "0.5px",
            }}
          >
            Lock-Magic
          </Typography>
          <Button
            sx={{
              color: "#ECF0F1",
              textTransform: "none",
              fontWeight: "500",
              mr: 1,
              "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
            }}
            onClick={handleClick1}
          >
            Sign Up
          </Button>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#3498DB",
              color: "#fff",
              textTransform: "none",
              fontWeight: "500",
              "&:hover": { backgroundColor: "#2980B9" },
            }}
            onClick={handleClick2}
          >
            Login
          </Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Navbar;


