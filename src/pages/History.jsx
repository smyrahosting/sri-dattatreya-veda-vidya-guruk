import React from "react";
import {
  Box,
  Typography,
  Grid,
  Container,
  Card,
  CardMedia,
  CardContent,
  Divider,
  IconButton,
} from "@mui/material";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const History = () => {
  const PrevArrow = (props) => {
    const { onClick } = props;
    return (
      <IconButton
        onClick={onClick}
        sx={{
          position: "absolute",
          left: 8,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 10,
          backgroundColor: "rgba(255,255,255,0.8)",
          "&:hover": { backgroundColor: "rgba(255,255,255,0.95)" },
          boxShadow: 2,
          display: { xs: "none", md: "flex" },
        }}
        aria-label="Previous"
      >
        <ArrowBackIosNewIcon />
      </IconButton>
    );
  };

  const NextArrow = (props) => {
    const { onClick } = props;
    return (
      <IconButton
        onClick={onClick}
        sx={{
          position: "absolute",
          right: 8,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 10,
          backgroundColor: "rgba(255,255,255,0.8)",
          "&:hover": { backgroundColor: "rgba(255,255,255,0.95)" },
          boxShadow: 2,
          display: { xs: "none", md: "flex" },
        
        }}
        aria-label="Next"
      >
        <ArrowForwardIosIcon />
      </IconButton>
    );
  };


  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    pauseOnHover: false,
    responsive: [
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,  
        slidesToScroll: 1,
        arrows: false,     
      },
    },
  ],
    
  };

  return (
    <Box sx={{ backgroundColor: "#f9f9f9", py: { xs: 4, md: 8 } ,marginTop:8}}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12}>
            <Box sx={{ position: "relative", overflow: "hidden", borderRadius: 2 }}>
              <Slider {...settings}>
                <Box sx={{px:2}}>
                  <Box
                    component="img"
                    src="/assets/h1.jpg"
                    alt="Gurukulam History"
                    sx={{
                      width: "100%",
                      height: { xs: "180px", sm: "220px", md: "400px" },
                      objectFit: "cover",
                      borderRadius: 2,
                      boxShadow: 3,
                    }}
                  />
                </Box>
                <Box sx={{px:2}}>
                  <Box
                    component="img"
                    src="/assets/h2.jpg"
                    alt="Traditional Learning"
                    sx={{
                      width: "100%",
                      height: { xs: "180px", sm: "220px", md: "400px" },
                      objectFit: "cover",
                      borderRadius: 2,
                      boxShadow: 3,
                    }}
                  />
                </Box>
                <Box sx={{px:2}}>
                  <Box
                    component="img"
                    src="/assets/h3.jpg"
                    alt="Traditional Learning"
                    sx={{
                      width: "100%",
                      height: { xs: "180px", sm: "220px", md: "400px" },
                      objectFit: "cover",
                      borderRadius: 2,
                      boxShadow: 3,
                    }}
                  />
                </Box>
              </Slider>
            </Box>
          </Grid>
        </Grid>

        
        <Box sx={{ mt: 6, textAlign: "center" }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: "bold", color: "#333", mb: 2,fontSize: { xs: "22px", md: "32px" }, }}
          >
            Our History
          </Typography>
          <Typography
            variant="body1"
            sx={{ 
              maxWidth: "800px",
              mx: "auto", 
              lineHeight: 1.8,
              fontSize: { xs: "15px", sm: "17px", md: "22px" },
              px: { xs: 1, md: 0 },
              textAlign: "justify", }}
          >
            Sri Dattatreya Veda Vidya Gurukulam is a registered non-profitable trust
            founded in the year 2000 in Rajamahendravaram, Andhra Pradesh.
            This is an exclusive residential vedapatasala with modern amenities,
            located near the banks of the holy river Godavari, in a serene and
            conducive environment. It was founded by Brahma Sri Gullapalli
            Seetarama Chandra Murthy Ghanapathi, and since its inception, the
            Gurukulam has been nurturing young Brahmacharis in Vedas, Sastras, and Sanskrit.
          </Typography>
          <Typography
            variant="body1"
           sx={{ 
              maxWidth: "800px",
              mx: "auto", 
              lineHeight: 1.8,
              fontSize: { xs: "15px", sm: "17px", md: "22px" },
              px: { xs: 1, md: 0 },
              textAlign: "justify", }}
          >
            The Vedagurukulam has spacious halls for Veda Adhyanam, reading rooms,
            dining areas, a modern kitchen, a playground, and comfortable boarding
            facilities with RO water — providing an ideal atmosphere for spiritual
            and academic excellence.
          </Typography>
        </Box>

        <Box sx={{ mt: 10 }}>
          <Typography
            variant="h4"
            align="center"
            sx={{ fontWeight: "bold", color: "#0d1b2a", mb: 4,fontSize: { xs: "22px", md: "32px" }}}
          >
            Our Vision
          </Typography>

          <Box sx={{ maxWidth: "850px", mx: "auto", lineHeight: 1.8 ,fontSize:"22px"}}>
            <Typography variant="body1" 
              sx={{ 
              maxWidth: "800px",
              mx: "auto", 
              lineHeight: 1.8,
              fontSize: { xs: "15px", sm: "17px", md: "22px" },
              px: { xs: 1, md: 0 },
              textAlign: "justify", }}
            >
              1. The preservation of our ancient culture and tradition with
              “Samskaras” as the essential essence of Oral Recitation of Vedas in the
              Gurukula System.
            </Typography>
            <Typography variant="body1" 
              sx={{ 
              maxWidth: "800px",
              mx: "auto", 
              lineHeight: 1.8,
              fontSize: { xs: "15px", sm: "17px", md: "22px" },
              px: { xs: 1, md: 0 },
              textAlign: "justify", }}
            >
              2. To promote Higher Vedic and Sastric studies such as Veda Bhashyam,
              Shadangam, Nyaya, Meemansa, and Vedanta among Vidyarthis who have
              completed basic studies.
            </Typography>
            <Typography variant="body1" 
              sx={{ 
              maxWidth: "800px",
              mx: "auto", 
              lineHeight: 1.8,
              fontSize: { xs: "15px", sm: "17px", md: "22px" },
              px: { xs: 1, md: 0 },
              textAlign: "justify", }}
            >
              3. Sri Dattatreya Veda Vidya Gurukulam aims to support and encourage
              students pursuing traditional shastras under the tutelage of their
              chosen gurus, sustaining the rich legacy of Vedic learning.
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            py: 8,
            px: { xs: 2, md: 6 },
            background: "linear-gradient(135deg, #f4f9f4 0%, #eaf4ec 100%)",
          }}
        >
          <Typography
            variant="h4"
            align="center"
            sx={{ fontWeight: "bold", color: "#0d1b2a", mb: 4 }}
          >
            Founder
          </Typography>

          <Grid
            container
            spacing={4}
            alignItems="flex-start"
            justifyContent="center"
            sx={{
              backgroundColor: "#fff",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              borderRadius: "20px",
              overflow: "hidden",
              p: { xs: 2, md: 4 },
            }}
          >
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  borderRadius: "16px",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                  overflow: "hidden",
                }}
              >
                <CardMedia
                  component="img"
                  image="/assets/founder.jpg"
                  alt="Founder Image"
                  sx={{
                    objectFit: "cover",
                    height:{ xs: 260, sm: 300, md: 450 },
                    transition: "transform 0.5s ease",
                    "&:hover": { transform: "scale(1.05)" },
                  }}
                />
              </Card>
            </Grid>

            <Grid item xs={12} md={8}>
              <Card sx={{ boxShadow: "none", background: "transparent" }}>
                <CardContent>
                  <Typography
                    variant="h5"
                    gutterBottom
                    sx={{
                      fontWeight: "bold",
                      color: "#1b5e20",
                      mb: 2,
                      fontSize: { xs: "20px", sm: "22px", md: "28px" },
                      fontFamily: "Roboto slab",

                    }}
                  >
                    Shri Gullapalli Sitaramachandra Murthy Ghanapathi
                  </Typography>

                  <Typography
                    variant="subtitle1"
                    sx={{ mb: 3, color: "#444", fontStyle: "italic",fontSize: { xs: "14px", sm: "16px", md: "20px" } }}
                  >
                    Founder and Principal of Sri Dattatreya Veda Vidya Gurukulam,
                    Konthamuru – Katheru Road, Rajamahendravaram.
                  </Typography>

                  <Divider sx={{ my: 2, borderColor: "#c8e6c9" }} />

                  <Typography
                    variant="body1"
                    sx={{
                      whiteSpace: "pre-line",
                      lineHeight: 1.9,
                      fontSize: { xs: "14px", sm: "16px", md: "20px" },
                      px: { xs: 1, md: 0 },
                      color: "#333",

                    }}
                  >
                    {"\n"}<strong>Credentials of Gullapalli Sitaramachandra Murthy Ghanapathi</strong>
                    {"\n\n"}<strong>Date of Birth:</strong> 15-02-1966 – “Vishwavasu” Telugu year
                    {"\n"} <strong>Father:</strong> “Vedatapasvi” “Kashipandita” Sri. Gullapalli Anjaneya Ghanapathi Garu
                    {"\n"}<strong>Mother:</strong> Smt. Yajna Mahalakshmi Chinamma
                    {"\n\n"}🎓 <strong>Academic Credentials:</strong>
                    {"\n"}• Sri Krishnayajurveda Salakshana Ghanantham
                    {"\n"}• Vedangamulu (Sadangamulamulu and its origin)
                    {"\n"}• Complete Vidyaranya Veda Bhashyam
                    {"\n"}• Shastra Prakarana Granthamulu, Pratisakhyam, Shrouta Smarthamulu,
                    Prasthanatrya Sreesankara Bhashyamulu, and more.
                    {"\n\n"}<strong>Vedic Services:</strong>
                    {"\n"}• Founded Sri Dattatreya Veda Vidya Gurukulam in 2000 and has been mentoring many students.
                    {"\n"}• Known for discipline, dedication, and spiritual service in Vedic education.
                    {"\n\n"}<strong>Titles and Accolades include:</strong>
                    {"\n"}Vedavidyalankara, Swadhyayaratna, VedardhaPrakashaka, Veda Bhaskara,
                    Vedacharya, Amnayavidvanmani, Vedavidyanidhi, UttamadhyapakaPuraskaram,
                    Vedajyoti, Bharatajyoti, The Best Citizens of India, Amnayavachaspati,
                    Vedavidyavachaspati, Jeeyar Award, Veedardhachudamani, Vedanidhi, and many others.
                    {"\n\n"}His dedicated and disciplined Vedic lifestyle continues to inspire and
                    set a great benchmark in the Vedic society.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default History;
