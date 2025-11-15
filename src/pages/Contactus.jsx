import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  IconButton,
  Divider,
} from "@mui/material";
import {
  Facebook,
  Instagram,
  YouTube,
  LocationOn,
  Email,
  Phone,
  WhatsApp,
} from "@mui/icons-material";

const Contactus = () => {
  return (
    <Box
      sx={{
        py: 12,
        background: "linear-gradient(135deg, #f8f9fa 0%, #edf7ee 100%)",
        minHeight: "100vh",
      }}
    >
      <Container>
        
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "#2e7d32",
            fontFamily: "'Roboto Slab', serif",
            textTransform: "uppercase",
            mb: 6,
          }}
        >
          Contact Us
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: "stretch",
            gap: 4,
          }}
        >
          
          <Box
            sx={{
              flex: 1,
              p: 4,
              backgroundColor: "#ffffff",
              borderRadius: 3,
              boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#1b5e20",
                mb: 2,
                fontFamily: "'Roboto Slab', serif",
              }}
            >
              Our Address
            </Typography>

            <Box sx={{ display: "flex", alignItems: "flex-start", mb: 1 }}>
              <LocationOn sx={{ color: "#43a047", mr: 1, mt: 0.5 }} />
              <Typography variant="body1" sx={{ color: "#333", lineHeight: 1.8 }}>
                Sri Dattatreya Veda Vidya Gurukulam,“Veda Godavari Marg”, Seetharama Agraharam,Konthamuru, Rajamahendravaram
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
              <Email sx={{ color: "#43a047", mr: 1 }} />
              <Typography variant="body1" sx={{ color: "#333" }}>
                sdvvgurukulam@gmail.com
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              <Phone sx={{ color: "#43a047", mr: 1 }} />
              <Typography variant="body1" sx={{ color: "#333" }}>
               +91 9049045678
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#1b5e20",
                mb: 2,
                fontFamily: "'Roboto Slab', serif",
              }}
            >
              Follow Us
            </Typography>

            <Box sx={{ display: "flex", gap: 2 }}>
                
              <IconButton
                color="primary"
                href="https://www.facebook.com/sdvvgurukulam"
                target="_blank"
              >
                <Facebook sx={{ color: "#3b5998" }} />
              </IconButton>
                <IconButton
                color="primary"
                href="https://wa.me/919049045678?text=Hello%20Sri%20Dattatreya%20Veda%20Gurukulam,%20I%20would%20like%20to%20make%20an%20enquiry."
                target="_blank"
              >
                <WhatsApp sx={{ color: "#25D366" }} />
              </IconButton>

              <IconButton
                color="primary"
                href="https://instagram.com/sdvvgurukulam"
                target="_blank"
              >
                <Instagram sx={{ color: "#E1306C" }} />
              </IconButton>
              <IconButton 
              color="primary" 
              href="https://www.youtube.com/@sdvvgurukulam2000"
              target="_blank">
                <YouTube sx={{ color: "#FF0000" }} />
              </IconButton>
            </Box>
          </Box>

          <Box
            component="form"
            sx={{
              flex: 1,
              p: 4,
              backgroundColor: "#ffffff",
              borderRadius: 3,
              boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
            }}
            noValidate
            autoComplete="off"
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#1b5e20",
                mb: 1,
                fontFamily: "'Roboto Slab', serif",
              }}
            >
              Send Us a Message
            </Typography>

            <TextField
              fullWidth
              label="Your Name"
              variant="outlined"
              required
              size="small"
            />
            <TextField
              fullWidth
              label="Your Email"
              variant="outlined"
              required
              size="small"
            />
            <TextField
              fullWidth
              label="Subject"
              variant="outlined"
              size="small"
            />
            <TextField
              fullWidth
              label="Message"
              variant="outlined"
              multiline
              rows={4}
              required
            />
            <Button
              variant="contained"
              color="secondary"
              sx={{
                mt: 1,
                fontWeight: "bold",
                borderRadius: 2,
                textTransform: "none",
                width: { xs: "100%", md: "auto" },
                alignSelf: { xs: "center", md: "flex-start" },
              }}
            >
              Submit
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Contactus;
