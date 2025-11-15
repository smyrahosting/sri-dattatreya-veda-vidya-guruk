import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useLocation,Link } from "react-router-dom";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  useEffect(() => {

    if(!isHome){
      setScrolled(false);
      return;
    }

    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "History", path: "/history" },
    { label: "Acharyas & Consultants", path: "/acharyas" },
    { label: "Management", path: "/management" },
    { label: "Contact Us", path: "/contact-us" },
  ];

  return (
    <>
    
      <AppBar
        position="fixed"
        elevation={scrolled ? 4 : 0}
        sx={{
          transition: "all 0.4s ease",
          backgroundColor: isHome ? scrolled ? "#f8f9fa" : "transparent" : "#f8f9fa",
          backdropFilter: isHome && scrolled ? "blur(8px)" : "none",
          paddingY: isHome ? (scrolled ? 1 : 1.5) : 0.5,
          boxShadow: scrolled ? "#f8f9fa" : isHome ? "none" : "#f8f9fa",
          mb: isHome ? 0 : 10,
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transition: "all 0.3s ease",
            maxWidth: "1400px",
            mx: "auto",
            width: "100%",
            px: { xs: 2, md: 1 },
          }}
        >
          <Box

          component={Link}
          to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              ml: { xs: 1, md: 1 },
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src={
                isHome && !scrolled
                  ? "/assets/whitebg.svg" 
                  : "/assets/srisvg.svg"  
              }
              alt="Gurukulam Logo"
              sx={{
                width: {
                  xs: scrolled ? 200 : 220,  
                  sm: scrolled ? 240 : 280,   
                  md: scrolled ? 380 : 420,   
                  lg: scrolled ? 420 : 460,   
                },
                height: "auto",
                objectFit: "contain",
               transition: "all 0.4s ease",
                "&:hover": { transform: "scale(1.05)" },
              }}
            />
          </Box>

       

          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              justifyContent:"flex-end",
              gap: 3,
              flexGrow:1,
              transition: "all 0.3s ease",
              transform: scrolled ? "scale(0.97)" : "scale(1)",
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.label}
                component={Link}
                to={item.path}
                color="inherit"
               sx={{
                position: "relative",
                color: isHome? scrolled ? "#222222" : "#fff":"#222222",
                fontSize: "20px",
                fontWeight: "500",
                textTransform: "none",
                px: 1.5,
                "&::after": {
                  content: '""',
                  position: "absolute",
                  width: "0%",
                  height: "2px",
                  left: 0,
                  bottom: 0,
                  backgroundColor: "orange",
                  transition: "width 0.3s ease-in-out",
                },
                "&:hover::after": {
                  width: "100%",
                },
              }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          <IconButton
            color={scrolled ? "default" : "inherit"}
            edge="end"
            sx={{ 
              display: 
              { xs: "flex", md: "none",mr: 1,
                fontSize: "2rem", 
              } }}
            onClick={handleDrawerToggle}
          >
            <MenuIcon sx={{ fontSize: 32 }} />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          "& .MuiDrawer-paper": {
            backgroundColor: "#fff0d8",
            width: "60%",
            maxWidth: 300,
            p: 4,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            gap: 2,
          },
        }}
      >
        <List sx={{ width: "100%", textAlign: "center"}}>
          {navItems.map((item) => (
            <ListItem
              button
              key={item.label}
              component={Link}
              to={item.path}
              onClick={handleDrawerToggle}
              sx={{
                  mb: 1.5,
                  borderRadius: 1,
                  "&:hover": {
                    backgroundColor: "rgba(46,125,50,0.1)",
                  },
                }}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontSize: 16,
                  fontWeight: "500",
                  color: "#222",
                  fontFamily: "'Roboto Slab', serif",
                }}
              />
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
};

export default Navbar;
