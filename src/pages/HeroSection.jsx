
import React from "react";
import Slider from "react-slick";
import { Box, Typography, Button } from "@mui/material";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const HeroSection = () => {
  const images = [
    "/assets/2.jpg",
    "/assets/founder_1.jpg",
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
  };

  return (
    <Box sx={{ position: "relative", width: "100%", height: { xs: "60vh", md: "90vh" } }}>
      <Slider {...settings}>
        {images.map((src, index) => (
          <Box key={index} sx={{ position: "relative" }}>
            <Box
              component="img"
              src={src}
              alt={`slide-${index}`}
              sx={{
                width: "100%",
                height: { xs: "60vh", md: "90vh" },
                objectFit: "cover",
                filter: "brightness(70%)",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
                textAlign: "center",
                px: 2,
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontWeight: "bold",
                  mb: 2,
                  fontSize: { xs: "1.8rem", md: "3rem" },
                }}
              >
                Welcome to Dattatreya Veda Gurukulam
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  maxWidth: "700px",
                  mb: 3,
                  fontSize: { xs: "1rem", md: "1.25rem" },
                }}
              >
                Preserving the ancient Vedic wisdom and passing it to future generations through traditional Gurukula education.
              </Typography>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                sx={{ fontWeight: "bold", borderRadius: 2 }}
              >
                Learn More
              </Button>
            </Box>
          </Box>
        ))}
      </Slider>
    </Box>
  );
};

export default HeroSection;
