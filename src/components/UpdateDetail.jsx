import { useSearchParams } from "react-router-dom";
import { Box, Container, Typography } from "@mui/material";

const UpdateDetail = () => {
  const [searchParams] = useSearchParams();
  const dataString = searchParams.get("data");
  const update = dataString ? JSON.parse(decodeURIComponent(dataString)) : null;

  if (!update) {
    return (
      <Container sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h6" color="error">
          No update data found.
        </Typography>
      </Container>
    );
  }

  return (
    <Box sx={{ backgroundColor: "#f8f9fa", py: { xs: 6, md: 10 }, minHeight: "100vh" }}>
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
            mb: 4,
          }}
        >
          {update.title}
        </Typography>


        <Box
          sx={{
            width: "100%",
            height: "120vh",
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <object
            data={`${update.pdf}#toolbar=0&navpanes=0&scrollbar=0`}
            type="application/pdf"
            width="100%"
            height="100%"
          >
            <p>
              Your browser doesn’t support PDFs.{" "}
              <a href={update.pdf} target="_blank" rel="noopener noreferrer">
                Click here to view.
              </a>
            </p>
          </object>
        </Box>
      </Container>
    </Box>
  );
};

export default UpdateDetail;
