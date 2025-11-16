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
        py: { xs: 6, sm: 8, md: 12 },
        background: "linear-gradient(135deg, #f8f9fa 0%, #edf7ee 100%)",
        minHeight: "100vh",
      }}
    >
      <Container maxWidth="lg">
        
        {/* Heading */}
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "#2e7d32",
            fontFamily: "'Roboto Slab', serif",
            textTransform: "uppercase",
            mb: { xs: 4, md: 6 },
            fontSize: { xs: "24px", sm: "30px", md: "38px" },
          }}
        >
          Contact Us
        </Typography>

        {/* Main Wrapper */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: "stretch",
            gap: { xs: 3, sm: 4, md: 5 },
          }}
        >
          {/* LEFT BOX – ADDRESS */}
          <Box
            sx={{
              flex: 1,
              p: { xs: 3, sm: 4 },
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
                fontSize: { xs: "20px", md: "24px" },
              }}
            >
              Our Address
            </Typography>

            <Box sx={{ display: "flex", alignItems: "flex-start", mb: 1 }}>
              <LocationOn sx={{ color: "#43a047", mr: 1, mt: 0.5 }} />
              <Typography
                sx={{
                  color: "#333",
                  lineHeight: 1.7,
                  fontSize: { xs: "15px", sm: "16px", md: "22px" },
                }}
              >
                Sri Dattatreya Veda Vidya Gurukulam, <br />
                “Veda Godavari Marg”, Seetharama Agraharam, <br />
                Konthamuru, Rajamahendravaram
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
              <Email sx={{ color: "#43a047", mr: 1 }} />
              <Typography
                sx={{
                  color: "#333",
                  fontSize: { xs: "15px", sm: "16px", md: "22px" },
                }}
              >
                sdvvgurukulam@gmail.com
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              <Phone sx={{ color: "#43a047", mr: 1 }} />
              <Typography
                sx={{
                  color: "#333",
                  fontSize: { xs: "15px", sm: "16px", md: "22px" },
                }}
              >
                +91 9049045678
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography
              sx={{
                fontWeight: "bold",
                color: "#1b5e20",
                mb: 2,
                fontSize: { xs: "20px", md: "22px" },
                fontFamily: "'Roboto Slab', serif",
              }}
            >
              Follow Us On
            </Typography>

            <Box sx={{ display: "flex", gap: { xs: 1.5, sm: 2 } }}>
              <IconButton
                href="https://www.facebook.com/sdvvgurukulam"
                target="_blank"
              >
                <Facebook sx={{ color: "#3b5998", fontSize: 30 }} />
              </IconButton>

              <IconButton
                href="https://wa.me/919049045678?text=Hello%20Sri%20..."
                target="_blank"
              >
                <WhatsApp sx={{ color: "#25D366", fontSize: 30 }} />
              </IconButton>

              <IconButton
                href="https://instagram.com/sdvvgurukulam"
                target="_blank"
              >
                <Instagram sx={{ color: "#E1306C", fontSize: 30 }} />
              </IconButton>

              <IconButton
                href="https://www.youtube.com/@sdvvgurukulam2000"
                target="_blank"
              >
                <YouTube sx={{ color: "#FF0000", fontSize: 30 }} />
              </IconButton>
            </Box>
          </Box>

       
          <Box
            component="form"
            sx={{
              flex: 1,
              p: { xs: 3, sm: 4 },
              backgroundColor: "#ffffff",
              borderRadius: 3,
              boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
              display: "flex",
              flexDirection: "column",
              gap: { xs: 1.8, sm: 2.5 },
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#1b5e20",
                mb: 1,
                fontSize: { xs: "20px", md: "24px" },
                fontFamily: "'Roboto Slab', serif",
              }}
            >
              Send Us a Message
            </Typography>

            <TextField label="Your Name" fullWidth size="small" required />
            <TextField label="Your Email" fullWidth size="small" required />
            <TextField label="Subject" fullWidth size="small" />
            <TextField
              label="Message"
              fullWidth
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
                px: 4,
                py: 1.2,
                textTransform: "none",
                fontSize: { xs: "15px", sm: "16px", md: "17px" },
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
