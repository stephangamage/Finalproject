import React, { useState } from 'react';
import axios from 'axios';
import { API_URL } from 'constants/urls';
import { Button, TextField, Typography, Grid, Box } from '@mui/material';
import Nav from 'components/Nav';
import backgroundImage from 'assets/weeee.jpg';

const CheckResults = () => {
  const [index, setIndex] = useState('');
  const [studentData, setStudentData] = useState(null);

  const handleCheckResults = async () => {
    try {
      const response = await axios.get(`${API_URL}/studentresults/${index}`);
      setStudentData(response.data);
    } catch (error) {
      console.error('Failed to fetch student data', error);
    }
  };

  return (
    <>
      <Nav />
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          opacity: 0.7,
          zIndex: -1
        }}
      >
        <Grid container justifyContent="center" alignItems="center" spacing={2} sx={{ height: '100vh' }}>
          <Grid container item xs={6} justifyContent="center" alignItems="center" direction="column" rowGap={3} sx={{ px: '50px' }}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                rowGap: '30px',
                px: '50px',
                py: '60px',
                bgcolor: 'white',
                boxShadow: 3,
                width: '70%',
                borderRadius: '20px'
              }}
            >
              <TextField label="Index Number" variant="outlined" value={index} onChange={(e) => setIndex(e.target.value)} />
              <Button variant="contained" color="primary" onClick={handleCheckResults}>
                Check Results
              </Button>
            </Box>
          </Grid>
          <Grid container item xs={6}>
            {studentData && (
              <Box sx={{ bgcolor: 'white', width: '70%', p: '40px', boxShadow: 3, borderRadius: '20px' }}>
                <Typography variant="h2" sx={{ mb: '20px', textDecoration: 'underline' }}>
                  Student Results:
                </Typography>
                <Typography variant="h4">
                  Full Name: <span style={{ fontWeight: 'normal' }}>{studentData.fullname}</span>
                </Typography>
                <Typography variant="h4">
                  Stream: <span style={{ fontWeight: 'normal' }}>{studentData.stream}</span>
                </Typography>
                <Typography variant="h4">
                  Z Score: <span style={{ fontWeight: 'normal' }}>{studentData.zscore}</span>
                </Typography>
                <Typography variant="h4">
                  District Rank: <span style={{ fontWeight: 'normal' }}>{studentData.district_rank}</span>
                </Typography>
                <Typography variant="h4">
                  Island Rank: <span style={{ fontWeight: 'normal' }}>{studentData.island_rank}</span>
                </Typography>
                <Typography variant="h4">
                  Subject 1: <span style={{ fontWeight: 'normal' }}>{studentData.subject1}</span>
                </Typography>
                <Typography variant="h4">
                  Subject 2: <span style={{ fontWeight: 'normal' }}>{studentData.subject2}</span>
                </Typography>
                <Typography variant="h4">
                  Subject 3: <span style={{ fontWeight: 'normal' }}>{studentData.subject3}</span>
                </Typography>
              </Box>
            )}
          </Grid>
        </Grid>
      </div>
    </>
  );
};

export default CheckResults;
