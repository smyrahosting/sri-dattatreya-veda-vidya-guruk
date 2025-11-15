import {
  Box,
  Container,
  Typography,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";

const updatesData = [
  {
    id: 1,
    title: "25th Anniversary Celebtrations",
    image: "/assets/25thanniversary.png",
    pdf: "/assets/25thanniversary.pdf",
    description:
      "Sri Dattatreya Veda Gurukulam successfull the Annual Veda Sammelan with eminent scholars and students participating in traditional recitations and discussions.",
  },
  {
    id: 2,
    title: "Rajotatsva Celebrations",
    image: "/assets/Rajatotsvam.jpeg",
    pdf: "/assets/Rajatotsvam.pdf",
    description:
      "On the auspicious day of Guru Purnima, students paid homage to their Acharyas through Veda chanting and Guru Vandana at the Gurukulam premises.",
  },
  {
    id: 3,
    title: "Felicitation Ceremony Invitation",
    image: "/assets/sanmana-ahvanam.png",
    pdf: "/assets/sanmana-ahvanam.pdf",
    description:
      "Admissions for the 2025 academic year are now open for Veda Pathana and Shastra studies following the traditional Gurukula system.",
  },
];

const LatestUpdates = () => {
  return (
    <Box sx={{ backgroundColor: "#f8f9fa", py: { xs: 6, md: 10 } }}>
      <Container>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "#2e7d32",
            fontFamily: "'Roboto Slab', serif",
            fontStyle: "italic",
            mb: 6,
          }}
        >
          Latest Updates
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: { xs: 3, md: 5 },
          }}
        >
          {updatesData.map((update) => (
            <Box
              key={update.id}
              sx={{
                width: { xs: "100%", sm: "45%", md: "30%" },
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "transform 0.3s ease",
                "&:hover": { transform: "translateY(-6px)" },
                mb: { xs: 2, md: 0 },
              }}
            >
             
              <Box
                component="img"
                src={update.image}
                alt={update.title}
                sx={{
                  width: "100%",
                  height: { xs: 180, sm: 220, md: 460 },
                  objectFit: "cover",
                  borderRadius: 3,
                  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                }}
              />

          
              <Box
                sx={{
                  mt: 2,
                  p: 2,
                  fontFamily: "'Roboto Slab', serif",
                  minHeight: { xs: 120, sm: 140, md: 160 },
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    fontSize: { xs: "18px", sm: "20px", md: "22px" },
                    color: "#1b5e20",
                    mb: 2,
                    lineHeight: 1.4,
                  }}
                >
                  {update.title}
                </Typography>

                <Button
                onClick={() => {
                  const dataString = encodeURIComponent(JSON.stringify(update));
                  window.open(`/latest-updates/view?data=${dataString}`, "_blank");
                }}
                variant="contained"
                size="small"
                sx={{
                  backgroundColor: "#f57c00",
                  fontWeight: "bold",
                  textTransform: "none",
                  borderRadius: 2,
                  "&:hover": { backgroundColor: "#ef6c00" },
                }}
              >
                Read More
              </Button>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default LatestUpdates;
