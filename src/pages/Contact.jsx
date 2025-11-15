import { Box, TextField, Button, Typography } from "@mui/material";

const Contact = () => {
  return (
    <Box sx={{ p: 4, backgroundColor: "#fafafa", textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>Contact Us</Typography>
      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          maxWidth: 500,
          mx: "auto",
          gap: 2,
        }}
      >
        <TextField label="Full Name" variant="outlined" required />
        <TextField label="Email" variant="outlined" required />
        <TextField label="Message" multiline rows={4} variant="outlined" />
        <Button variant="contained" color="primary">Send</Button>
      </Box>
    </Box>
  );
};

export default Contact;
