import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Avatar,
} from "@mui/material";

const managementData = [
  {
    name: "Dr. T.V. Narayana Rao Garu",
    designation: "Honarary Secretary, Sri Dattatreya Vedavidya Gurukulam",
    description: `
      Dr. T.V. Narayana Rao Garu is the Honarary Secretary of 
      Sri Dattatreya Vedavidya Gurukulam, Konthamuru – Katheru Road, 
      Rajamahendravaram and an eminent, philosophized devotee of Lord Sri Rama.

      He is a well-reputed and distinguished urologist, 
      founder and chairman of Soujanya Hospitals, Rajamahendravaram. 
      His research papers and medical contributions have been recognized by the global medical community.
    `,
    image: "/assets/M1.jpg",
  },
  {
    name: "Sri Duvvuri Venkata Narasimha Subba Rao Garu",
    designation: "Honorary Member, Sri Dattatreya Vedavidya Gurukulam",
    description: `
      Sri Duvvuri Venkata Narasimha Subba Rao Garu has been associated with 
      Sri Dattatreya Veda Vidya Gurukulam since its inception as an Honorary Member. 
      He has been actively contributing to the successful journey and growth 
      of the Gurukulam.

      He hails from a traditional Brahmin family in Rajamahendravaram, 
      holds a Bachelor of Commerce degree, and also completed CAIIB. 
      He served in the State Bank of India and retired from his financial services career 
      with great distinction.
    `,
    image: "/assets/M2.jpg",
  },
    {
    name: "Sri Jayanthi Satya Venkata Umapathi Sarma Garu",
    designation: "President, Sri Dattatreya Vedavidya Gurukulam",
    description: `
        Sri Jayanthi Satya Venkata Umapathi Sarma Garu, President of 
        Sri Dattatreya Vedavidya Gurukulam, Konthamuru – Katheru Road, Rajamahendravaram, 
        has been associated with the Gurukulam since its inception as the Honorary Treasurer. 
        He is regarded as one of the strongest pillars behind the successful journey and 
        growth of the Gurukulam.

        He is the son-in-law of Brahmasri “Shri Jyothishya Vigynana Bhaskara” 
        and “Mahamahopadhyaya” Madhura Krishna Murthy Sastry of Rajamahendravaram. 
        Sarma Garu is happily married, and his only son is currently pursuing Vedic education — 
        a true reflection of his Vedic ideals and lifestyle.
    `,
    image: "/assets/M3.jpg",
  },
    {
    name: "Shri Viswanadham Surya Prakasa Rao Garu",
    designation: "President, Sri Dattatreya Vedavidya Gurukulam",
    description: `
        Shri Viswanadham Surya Prakasa Rao Garu is the Honourable President of 
        Sri Dattatreya Vedavidya Gurukulam, Konthamuru – Katheru Road, Rajamahendravaram. 
        He hails from a reputed family of Chartered Accountants. 
        His father, Late Sri Viswanadham Bhaskar Rama Sarma, was one of the first 50 Chartered Accountants in India 
        and founded the firm M/s Sarma & Co. 
        Among his seven sons, six are Chartered Accountants, and one is a doctor settled in the United Kingdom.
        
        He is happily married to Smt. Meenakshi Garu, and they are blessed with two sons — 
        Sri Viswanadham Bhaskar Rama Sarma and Sri V.V.S. Krishna Rao — both well-settled in tax practice.
    `,
    image: "/assets/M4.jpg",
  },
     
];

const Management = () => {
  return (
    <Box
      sx={{
        py: 12,
        background: "linear-gradient(135deg, #fefae0 0%, #f4f7ed 100%)",
      }}
    >
      <Container>
        <Typography
          variant="h4"
          align="center"
          sx={{
            fontWeight: "bold",
            color: "#2e7d32",
            textTransform: "uppercase",
            mb: 6,
            fontFamily: "'Roboto Slab', serif",
            letterSpacing: 1.2,
          }}
        >
          Management
        </Typography>

        {managementData.map((x, index) => (
          <Card
            key={index}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              mb: 5,
              borderRadius: 4,
              boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
              overflow: "hidden",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
              },
              background: "linear-gradient(145deg, #ffffff 0%, #fafafa 100%)",
            }}
          >
          
            <Box
              sx={{
                flex: { xs: "none", md: "0 0 300px" },
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                p: 3,
              }}
            >
              {/* <Avatar
                src={acharya.image}
                alt={acharya.name}
                sx={{
                  width: { xs: 180, md: 200 },
                  height: { xs: 180, md: 200 },
                  border: "5px solid #c8e6c9",
                  boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
                }}
              /> */}
              <Box
              component="img"
              src={x.image}
              alt={x.name}
              sx={{
                width: { xs: 200, md: 240 },
                height: { xs: 180, md: 200 },
                borderRadius: "16px", 
                objectFit: "cover",
                boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.03)",
                },
              }}
            />
            </Box>

           
            <CardContent
              sx={{
                flex: 1,
                p: { xs: 3, md: 4 },
                textAlign: { xs: "center", md: "left" },
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  color: "#1b5e20",
                  mb: 1,
                  fontFamily: "'Roboto Slab', serif",
                  fontSize: "24px",
                }}
              >
                {x.name}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "#555",
                  fontStyle: "italic",
                  mb: 1.5,
                  fontFamily: "'Roboto Slab', serif",
                   fontSize: "18px",
                }}
              >
               <strong>Designation:</strong> {x.designation}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "#333",
                  lineHeight: 1.8,
                  mb: 1,
                  textAlign: "justify",
                   fontSize: "16px",
                }}
              >
                {x.description}
              </Typography>

            </CardContent>
          </Card>
        ))}
      </Container>
    </Box>
  );
};

export default Management;
