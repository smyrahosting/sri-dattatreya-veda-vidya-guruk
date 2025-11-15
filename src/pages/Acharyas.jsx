import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Avatar,
} from "@mui/material";

const acharyasData = [
  {
    name: "Acharya Sri Gullapalli Sree Rama Sarma Ghanapathi",
    parents: "S/o. Sri Gullapalli Viswanatha Ghanapathi and Smt. Uma Devi garu.",
    education:
      "Completed Sri Krishna Yajurveda Ganantham, Pancha Kavyas, Vyakarna Koumudi, Sri Krishna Yajurveda – Titriya Prathi Shakya.",
    mentors:
      "Mentored by Brahma Sri Gullapalli Viswanatha Ghanapathi Garu, Brahma Sri Gullapalli Dattatreya Ghanapathi Garu, Brahma Sri Kompella Satyanarayana Sastry Garu.",
    image: "/assets/Acharya1.jpg",
  },
  {
    name: "Acharya Sri Vedantam Srinivas Pavana Ganapathi",
    parents:
      "S/o. Sri Vedantam Sri Surya Narayana and Smt. Vedantam Nagavalli Mahalakshmi garu.",
    education:
      "Completed Krishna Yajurveda Krama and studied Meemamsa, Vyakarana, and Vedanta Shastra.",
    mentors:
      "Mentored by Brahma Sri Seetha Ramachandra Ghanapathi, Brahma Sri Kadilaya Ghanapathi Garu, Brahma Sri Gullapalli Dattatreya Ghanapathi Garu and pursuing Sahityam and Shastra Prakarana Granthas from Brahma Sri Dr. Maddullapalli Dattatreya Sastry Garu.",
    image: "/assets/Acharya2.jpeg",
  },
  {
    name: "Acharya Sri Pydimarri V N S S Chandrashekara Sharma Ghanapathi",
    parents:
      "S/o. Pydimarri Sheshadri Sastry and Smt. Venkat Satya Subadhra garu.",
    education:
      "Completed Sri Krishna Yajurveda Ghanantham, Sri Krishna Yajurveda – Titriya Prathi Shakya, Apasthamba Gruhya Sutram, Smartham.",
    mentors:
      "Mentored by Brahma Sri Gullapalli Seeta Ramachandra Ghanapathi Garu, Brahma Sri Kadilaya SeetaRama Ghanapathi Garu, Brahma Sri Gullapalli Dattatreya Ghanapathi Garu and pursuing Sahityam and Shastra Prakarana Granthas from Brahma Sri Dr. Maddullapalli Dattatreya Sastry Garu.",
    image: "/assets/Acharya3.jpg",
  },
  {
    name: "Acharya Sri Gullapalli Venkanta Vyagrasubramanya Anjaneya Ghanapathi",
    parents:
      "S/o. Brahma Sri Seetha Ramachandra Ghanapathi and Smt. Sree Lakshmi Lalitha Gayatri garu.",
    education:
      "Completed Sri Krishna Yajurveda Ghanantham, Sri Krishna Yajurveda – Titriya Prathi Shakya, Apasthamba Gruhya Sutram, Smartham.",
    mentors:
      "Mentored by Brahma Sri Gullapalli Seetharama Chandra Ghanapathi Garu, Brahma Sri Kadiyala Seetarama Ghanapathi Garu, Brahma Sri Gullapalli Dattatreya Ghanapathi Garu and pursuing Sahityam and Shastra Prakarana Granthas from Brahma Sri Dr. Maddullapalli Dattatreya Sastry Garu.",
    image: "/assets/Acharya4.jpg",
  },
  {
    name: "Acharya Sri Gullapalli Lakshminarayana Dattatreya Ghanapathi",
    parents:
      "S/o. Brahma Sri Seetha Ramachandra Ghanapathi and Smt. Sree Lakshmi Lalitha Gayatri garu.",
    education:
      "Completed Sri Krishna Yajurveda Ganantham, Sri Krishna Yajurveda – Titriya Prathi Shakya, Apasthamba Gruhya Sutram, Smartham.",
    mentors:
      "Mentored by Brahma Sri Gullapalli Seetharama Chandra Ghanapathi Garu, Brahma Sri Kadiyala Seetarama Ghanapathi Garu, Brahma Sri Gullapalli Dattatreya Ghanapathi Garu and pursuing Sahityam and Shastra Prakarana Granthas from Brahma Sri Dr. Maddullapalli Dattatreya Sastry Garu.",
    image: "/assets/Acharya5.jpg",
  },
];

const Acharyas = () => {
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
          Acharyas & Consultants
        </Typography>

        {acharyasData.map((acharya, index) => (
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
              src={acharya.image}
              alt={acharya.name}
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
                {acharya.name}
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
                {acharya.parents}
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
                <strong>Education:</strong> {acharya.education}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "#333",
                  lineHeight: 1.8,
                  textAlign: "justify",
                   fontSize: "16px",
                }}
              >
                <strong>Mentors:</strong> {acharya.mentors}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Container>
    </Box>
  );
};

export default Acharyas;
