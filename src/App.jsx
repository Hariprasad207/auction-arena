
import { Button, Typography, Container, Box } from "@mui/material";

function App() {
  return (
    <Container maxWidth="md">
      <Box sx={{ textAlign: "center", mt: 10 }}>

        <Typography variant="h3" color="primary">
          IPL Auction Arena
        </Typography>

        <Typography variant="h6" sx={{ mt: 2 }}>
          Welcome to the Auction Platform
        </Typography>

        <Button
          variant="contained"
          color="primary"
          sx={{ mt: 3 }}
        >
          Create Auction Room
        </Button>

        <Button
          variant="contained"
          color="secondary"
          sx={{ mt: 2, ml: 2 }}
        >
          Join Auction Room
        </Button>

      </Box>
    </Container>
  );
}

export default App;

