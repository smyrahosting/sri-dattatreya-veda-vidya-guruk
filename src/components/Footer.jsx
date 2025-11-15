import { Box, Typography, Link, Grid, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { WhatsApp } from "@mui/icons-material";

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#f8f9fa",
        color: "#0d1b2a",
        pt: 6,
        pb: 3,
        px: { xs: 4, md: 10 },
        fontFamily: "'Roboto Slab', serif",
        borderTop: "1px solid #ddd",
      }}
    >
      
      <Grid
        container
        spacing={4}
        alignItems="flex-start"
        justifyContent="space-between"
      >
        <Grid item xs={12} md={4}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: { xs: "center", md: "flex-start" },
              gap: 1,
            }}
          >
            <Box
              component="img"
              src="/assets/srisvg.svg"
              alt="Dattatreya Veda Gurukulam Logo"
              sx={{
                width: { xs: 240, sm: 300, md: 380 }, 
                height: "auto",
                mb: 1,
              }}
            />
            <Typography
              variant="body2"
              sx={{
                lineHeight: 1.6,
                fontSize: { xs: "15px", sm: "16px", md: "18px" },
                fontWeight: 500,
                textAlign: { xs: "center", md: "left" },
                maxWidth: 360,
              }}
            >
              Sri Dattatreya Veda Vidya Gurukulam, <br />
              Konthamuru – Katheru Road, <br />
              Rajamahendravaram, Andhra Pradesh, India. <br />
              Email:{" "}
              <Link
                href="mailto:sdvvgurukulam@gmail.com"
                sx={{
                  color: "#2e7d32",
                  fontWeight: 600,
                  fontSize: { xs: "16px", sm: "16px", md: "18px" },
                  textDecoration: "none",
                  "&:hover": { color: "#f57c00" },
                }}
              >
                sdvvgurukulam@gmail.com
              </Link>
              <br />
              <IconButton
                href="https://wa.me/919049045678?text=Hello%20Sri%20Dattatreya%20Veda%20Gurukulam,%20I%20would%20like%20to%20make%20an%20enquiry."
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: "#25D366",
                  transition: "transform 0.3s ease, color 0.3s ease",
                  "&:hover": {
                    color: "#2e7d32",
                    transform: "scale(1.2)",
                  },
                }}
              >
                <WhatsApp />
              </IconButton>
              :{" "}
              <Link
                href="https://wa.me/919049045678?text=Hello%20Sri%20Dattatreya%20Veda%20Gurukulam,%20I%20would%20like%20to%20make%20an%20enquiry."
                sx={{
                  color: "#2e7d32",
                  fontWeight: 600,
                  fontSize: "18px",
                  textDecoration: "none",
                  "&:hover": { color: "#f57c00" },
                }}
              >
                9049045678
              </Link>
            </Typography>
          </Box>
        </Grid>

        
        <Grid
          item
          xs={12}
          md={4}
          sx={{
            display: { xs: "none", md: "flex" },
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
            }}
          >
            <iframe
              width="100%"
              height="240"
              src="https://www.youtube.com/embed/2MfMejiDFqk?start=90&autoplay=1&mute=1&loop=1&playlist=2MfMejiDFqk"
              title="Sri Dattatreya Veda Gurukulam"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                borderRadius: "12px",
                width: "420px",
              }}
              sx={{
              display: { xs: "none", md: "flex" },
              justifyContent: "center",
              alignItems: "center",
              px: 2,
            }}
            ></iframe>
          </Box>
        </Grid>

       
        <Grid item xs={12} md={4}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: { xs: "center", md: "flex-start" },
              textAlign: { xs: "center", md: "left" },
              gap: {xs: 0.6, md: 1.5 },
            }}
          >
            <Typography
              sx={{
                fontWeight: "600",
                fontSize: { xs: "18px", md: "20px" },
                fontFamily: "'Roboto Slab', serif",
                mb: 1,
                marginLeft:{xs:"90px"},
                color: "#2e7d32",
                textAlign: { xs: "center", md: "left" },
              }}
            >
              Quick Links
            </Typography>

            {[
              { label: "Home", href: "/" },
              { label: "History", href: "/history" },
              { label: "Acharyas & Consultants", href: "/acharyas" },
              { label: "Management", href: "/management" },
              { label: "Contact Us", href: "/contact-us" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                sx={{
                  color: "#0d1b2a",
                  fontSize: { xs: "15px", sm: "16px", md: "18px" },
                  fontWeight: "500",
                  textDecoration: "none",
                  textAlign: { xs: "center", md: "left" },
                  marginLeft:{xs:"60px"},
                  transition: "color 0.3s ease",
                  "&:hover": { color: "#f57c00" },
                }}
              >
                {item.label}
              </Link>
            ))}
          </Box>
        </Grid>
      </Grid>

      
      <Box
        sx={{
          mt: 6,
          pt: 2,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: "center",
          textAlign: { xs: "center", md: "left" },
          gap: { xs: 2, md: 0 },
        }}
      >
        <Typography variant="body2" sx={{ color: "#555", fontSize: "18px" }}>
          © {new Date().getFullYear()} Sri Dattatreya Veda Vidya Gurukulam | All
          Rights Reserved
        </Typography>

        <Box>
          <IconButton
            href="https://www.facebook.com/sdvvgurukulam"
            target="_blank"
            sx={{
              color: "#3b5998",
              transition: "transform 0.3s ease",
              "&:hover": { transform: "scale(1.5)" },
            }}
          >
            <FacebookIcon />
          </IconButton>

          <IconButton
            href="https://www.instagram.com/sdvvgurukulam"
            target="_blank"
            sx={{
              color: "#E1306C",
              transition: "transform 0.3s ease",
              "&:hover": { transform: "scale(1.5)" },
            }}
          >
            <InstagramIcon />
          </IconButton>

          <IconButton
            href="https://wa.me/919049045678?text=Hello%20Sri%20Dattatreya%20Veda%20Gurukulam,%20I%20would%20like%20to%20make%20an%20enquiry."
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              color: "#25D366",
              transition: "transform 0.3s ease",
              "&:hover": { transform: "scale(1.5)" },
            }}
          >
            <WhatsApp />
          </IconButton>

          <IconButton
            href="https://www.youtube.com/@sdvvgurukulam2000"
            target="_blank"
            sx={{
              color: "#FF0000",
              transition: "transform 0.3s ease",
              "&:hover": { transform: "scale(1.5)" },
            }}
          >
            <YouTubeIcon />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
