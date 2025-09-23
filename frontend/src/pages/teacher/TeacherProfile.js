import React from 'react';
import styled from 'styled-components';
import { 
  Card, CardContent, Typography, Grid, Box, Avatar, Container, Paper, Divider 
} from '@mui/material';
import { useSelector } from 'react-redux';

// Icons
import EmailIcon from '@mui/icons-material/Email';
import SchoolIcon from '@mui/icons-material/School';
import ClassIcon from '@mui/icons-material/Class';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import PersonIcon from '@mui/icons-material/Person';

const TeacherProfile = () => {
  const { currentUser, response, error } = useSelector((state) => state.user);

  if (response) console.log(response);
  else if (error) console.log(error);

  const teachSclass = currentUser.teachSclass;
  const teachSubject = currentUser.teachSubject;
  const teachSchool = currentUser.school;

  return (
    <Container maxWidth="md">
      {/* Top Card with Avatar and Basic Info */}
      <StyledPaper elevation={4}>
        <Box display="flex" flexDirection="column" alignItems="center">
          <Avatar 
            alt="Teacher Avatar" 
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
            {currentUser.email}
          </Typography>
        </Box>
      </StyledPaper>

      {/* Professional Information Card */}
      <Card sx={{ borderRadius: 3, boxShadow: "0px 4px 12px rgba(0,0,0,0.2)", mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold", color: "black" }}>
            Professional Information
          </Typography>
          <Divider sx={{ mb: 2 }} />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <InfoBox>
                <PersonIcon sx={{ mr: 1, color: "#1976d2" }} />
                <Typography variant="subtitle1">
                  <strong>Name:</strong> {currentUser.name}
                </Typography>
              </InfoBox>
            </Grid>
            <Grid item xs={12} sm={6}>
              <InfoBox>
                <EmailIcon sx={{ mr: 1, color: "#1976d2" }} />
                <Typography variant="subtitle1">
                  <strong>Email:</strong> {currentUser.email}
                </Typography>
              </InfoBox>
            </Grid>
            <Grid item xs={12} sm={6}>
              <InfoBox>
                <ClassIcon sx={{ mr: 1, color: "#1976d2" }} />
                <Typography variant="subtitle1">
                  <strong>Class:</strong> {teachSclass.sclassName}
                </Typography>
              </InfoBox>
            </Grid>
            <Grid item xs={12} sm={6}>
              <InfoBox>
                <MenuBookIcon sx={{ mr: 1, color: "#1976d2" }} />
                <Typography variant="subtitle1">
                  <strong>Subject:</strong> {teachSubject.subName}
                </Typography>
              </InfoBox>
            </Grid>
            <Grid item xs={12} sm={12}>
              <InfoBox>
                <SchoolIcon sx={{ mr: 1, color: "#1976d2" }} />
                <Typography variant="subtitle1">
                  <strong>School:</strong> {teachSchool.schoolName}
                </Typography>
              </InfoBox>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
};

export default TeacherProfile;

// Styled Components
const StyledPaper = styled(Paper)`
  padding: 30px;
  margin: 30px 0;
  border-radius: 20px;
  background: linear-gradient(135deg, #e3f2fd 30%, #fff 100%);
`;

const InfoBox = styled(Box)`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
`;
