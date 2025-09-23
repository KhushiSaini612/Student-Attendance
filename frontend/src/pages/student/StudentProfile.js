import React from 'react';
import styled from 'styled-components';
import { 
  Card, CardContent, Typography, Grid, Box, Avatar, Container, Paper, Divider 
} from '@mui/material';
import { useSelector } from 'react-redux';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import CakeIcon from '@mui/icons-material/Cake';
import WcIcon from '@mui/icons-material/Wc';
import HomeIcon from '@mui/icons-material/Home';
import ContactEmergencyIcon from '@mui/icons-material/ContactEmergency';

const StudentProfile = () => {
  const { currentUser, response, error } = useSelector((state) => state.user);

  if (response) console.log(response);
  else if (error) console.log(error);

  const sclassName = currentUser.sclassName;
  const studentSchool = currentUser.school;

  return (
    <Container maxWidth="md">
      {/* Top Card with Avatar and Basic Info */}
      <StyledPaper elevation={4}>
        <Box display="flex" flexDirection="column" alignItems="center">
          <Avatar 
            alt="Student Avatar" 
            sx={{ 
              width: 180, 
              height: 180, 
              bgcolor: "#1976d2", 
              fontSize: "4rem", 
              fontWeight: "bold",
              boxShadow: "0px 6px 12px rgba(0,0,0,0.3)"
            }}
          >
            {String(currentUser.name).charAt(0)}
          </Avatar>
          <Typography variant="h4" component="h2" sx={{ mt: 2, fontWeight: "bold" }}>
            {currentUser.name}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Roll No: {currentUser.rollNum}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Class: {sclassName.sclassName}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            School: {studentSchool.schoolName}
          </Typography>
        </Box>
      </StyledPaper>

      {/* Personal Information Card */}
      <Card sx={{ borderRadius: 3, boxShadow: "0px 4px 12px rgba(0,0,0,0.2)", mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold", color: "black" }}>
            Personal Information
          </Typography>
          <Divider sx={{ mb: 2 }} />

          <Grid container spacing={2}>
  <Grid item xs={12} sm={6}>
    <InfoBox>
      <CakeIcon sx={{ mr: 1, color: "#1976d2" }} />
      <Typography variant="subtitle1">
        <strong>Date of Birth:</strong> January 1, 2000
      </Typography>
    </InfoBox>
  </Grid>
  <Grid item xs={12} sm={6}>
    <InfoBox>
      <WcIcon sx={{ mr: 1, color: "#1976d2" }} />
      <Typography variant="subtitle1">
        <strong>Gender:</strong> Male
      </Typography>
    </InfoBox>
  </Grid>
  <Grid item xs={12} sm={6}>
    <InfoBox>
      <EmailIcon sx={{ mr: 1, color: "#1976d2" }} />
      <Typography variant="subtitle1">
        <strong>Email:</strong> john.doe@example.com
      </Typography>
    </InfoBox>
  </Grid>
  <Grid item xs={12} sm={6}>
    <InfoBox>
      <PhoneIcon sx={{ mr: 1, color: "#1976d2" }} />
      <Typography variant="subtitle1">
        <strong>Phone:</strong> (123) 456-7890
      </Typography>
    </InfoBox>
  </Grid>
  <Grid item xs={12} sm={6}>
    <InfoBox>
      <HomeIcon sx={{ mr: 1, color: "#1976d2" }} />
      <Typography variant="subtitle1">
        <strong>Address:</strong> 123 Main Street, City, Country
      </Typography>
    </InfoBox>
  </Grid>
  <Grid item xs={12} sm={6}>
    <InfoBox>
      <ContactEmergencyIcon sx={{ mr: 1, color: "#1976d2" }} />
      <Typography variant="subtitle1">
        <strong>Emergency Contact:</strong> (987) 654-3210
      </Typography>
    </InfoBox>
  </Grid>
</Grid>

        </CardContent>
      </Card>
    </Container>
  );
};

export default StudentProfile;

// Styled Components
const StyledPaper = styled(Paper)`
  padding: 30px;
  margin: 30px 0;
  border-radius: 20px;
  background: linear-gradient(135deg, #ede7f6 30%, #fff 100%);
`;

const InfoBox = styled(Box)`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
`;
