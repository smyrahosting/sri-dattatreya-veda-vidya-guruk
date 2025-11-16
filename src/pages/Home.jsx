import { Box, Typography, Container, Card, CardContent, IconButton } from "@mui/material";



import Slider from "react-slick";
import { useRef } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import LatestUpdates from "../components/LatestUpdates";

const Home = () => {
  const sliderRef = useRef(null);

  const images = [
    "/assets/hero1.jpeg",
    "/assets/hero2.jpeg",
    "/assets/hero3.JPG",
    "/assets/hero4.JPG",
  ];

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false, 
    fade: true,
    pauseOnHover:false,
    cssEase:"ease-in-out",
  };

  const handleNext = () => sliderRef.current.slickNext();
  const handlePrev = () => sliderRef.current.slickPrev();

  return (
    <Box sx={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: {
            xs: "45vh", 
            sm: "70vh", 
            md: "100vh",
          },
          overflow: "hidden",
        }}
      >
        <Slider ref={sliderRef} {...settings}>
          {images.map((src, index) => (
            <Box key={index}>
              <Box
                component="img"
                src={src}
                alt={`slide-${index}`}
                sx={{
                  width: "100%",
                  height: {
                    xs: "45vh",
                    sm: "70vh",
                    md: "100vh",
                  },
                  objectFit: "cover",
                  objectPosition: "center",
                  filter: "brightness(80%)",
                }}
              />
            </Box>
          ))}
        </Slider>

      
        <IconButton
          onClick={handlePrev}
          sx={{
            position: "absolute",
            top: "50%",
            left: 20,
            transform: "translateY(-50%)",
            color: "white",
            backgroundColor: "rgba(0,0,0,0.4)",
            "&:hover": { backgroundColor: "rgba(0,0,0,0.6)" },
            zIndex: 2,
          }}
        >
          <ArrowBackIosNewIcon />
        </IconButton>

        <IconButton
          onClick={handleNext}
          sx={{
            position: "absolute",
            top: "50%",
            right: 20,
            transform: "translateY(-50%)",
            color: "white",
            backgroundColor: "rgba(0,0,0,0.4)",
            "&:hover": { backgroundColor: "rgba(0,0,0,0.6)" },
            zIndex: 2,
          }}
        >
          <ArrowForwardIosIcon />
        </IconButton>
      </Box>

      
      <Container sx={{ mt: { xs: 4, md: 8 }, mb: 8 }}>
      <Card
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          borderRadius: 4,
          boxShadow: "0 6px 30px rgba(0,0,0,0.08)",
          background: "linear-gradient(135deg, #ffffff 0%, #edf7ee 100%)",
          overflow: "hidden",
          p: { xs: 3, md: 5 },
        }}
      >
        <CardContent sx={{ textAlign: "center" }}>
       
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1.5,
              mb: 2,
            }}
          >
            <Box
              component="img"
              src="/assets/title_left.png"
              alt="Decorative Flower Left"
              sx={{
                width: { xs: 28, sm: 35, md: 45 },
                height: "auto",
                objectFit: "contain",
                opacity: 0.9,
              }}
            />

            
            <Typography
              variant="h4"
              sx={{
                fontFamily: "'Roboto Slab'",
                fontWeight: "400 bold",
                fontStyle: "italic",
                color: "#2e7d32",
                fontSize: { xs: "15px", sm: "26px", md: "38px" },
                textAlign: "center",
                whiteSpace: { xs: "normal", md: "nowrap" }, 
              }}
            >
              Welcome to Sri Dattatreya Veda Vidya Gurukulam
            </Typography>


            <Box
              component="img"
              src="/assets/title_right.png"
              alt="Decorative Flower Right"
              sx={{
                width: { xs: 24, sm: 30, md: 45 },
                height: "auto",
                objectFit: "contain",
                opacity: 0.9,
              }}
            />
          </Box>

          <Typography
            variant="body1"
            sx={{
              fontFamily: "'Roboto Slab', serif",
              color: "#333",
              lineHeight: 1.8,
              fontSize: { xs: "0.95rem", md: "1.05rem" },
              textAlign: "justify",
              mb: 2,
            }}
          >
            The Vedas are the very essence of the Sanatana Vaideeka Hindu tradition.  
            Our Gurukulam was founded with the vision of preserving and propagating
            this eternal knowledge through the sacred Gurukula system. The Vedas,
            composed in Vedic Sanskrit, represent the oldest scriptures known to
            humanity and are regarded as <em>Anādi</em> (without beginning) and{" "}
            <em>Apauruṣeya</em> (of non-human origin).  
            They are believed to be eternal, existing with Eshwara, the Supreme Being,
            since time immemorial.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontFamily: "'Roboto Slab', serif",
              color: "#333",
              lineHeight: 1.8,
              fontSize: { xs: "0.85rem", sm: "0.95rem", md: "1.05rem" },
              textAlign: "justify",
              mb: 4,
              px: { xs: 1, md: 0 },
            }}
          >
            The Sanskrit word <strong>Veda</strong> means “knowledge”.  
            Our mission is to safeguard this timeless wisdom and inspire students
            to live by its values — fostering discipline, devotion, and spiritual
            growth while remaining rooted in Vedic culture.
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "center",
              alignItems: "center",
              gap: 3,
            }}
          >
            <Box
              component="img"
              src="/assets/Gemini2.png"
              alt="Vedic Learning"
              sx={{
                width: { xs: "100%", md: "45%" },
                height: { xs: "180px", md: "320px" },
                borderRadius: 3,
                mb: { xs: 2, md: 0 },
                objectFit: "cover",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                transition: "transform 0.4s ease",
                "&:hover": { transform: "scale(1.03)" },
              }}
            />
            <Box
              component="img"
              src="/assets/Gemini1.png"
              alt="Veda Recitation"
              sx={{
                width: { xs: "100%", md: "45%" },
                height: { xs: "220px", md: "320px" },
                borderRadius: 3,
                objectFit: "cover",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                transition: "transform 0.4s ease",
                "&:hover": { transform: "scale(1.03)" },
              }}
            />
          </Box>
        </CardContent>
      </Card>
    </Container>
    <LatestUpdates/>
    </Box>
  );
};

export default Home;
