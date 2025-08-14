import { Box, Container, Typography } from "@mui/material";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        py: 2,
        backgroundColor: "#f8f9fa", // Same clean white as the Password card
        
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="body2"
          align="center"
          sx={{
            fontSize: "0.9rem",
            color: "text.secondary",
            letterSpacing: "0.3px",
          }}
        >
          © Jigisha {new Date().getFullYear()} — All rights reserved
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
