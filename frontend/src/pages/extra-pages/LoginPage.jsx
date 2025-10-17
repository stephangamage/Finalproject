import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Lottie from 'react-lottie';
import animationData from 'assets/login.json';

const defaultTheme = createTheme();

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' }); // Initialize errors state
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    // Validate form before submitting
    if (validateForm()) {
      try {
        const response = await axios.post('http://localhost:9292/api/auth/login', { email, password });
        localStorage.setItem('userEmail', response.data);
        navigate('/');
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  // Function to validate the form
  const validateForm = () => {
    let valid = true;
    const newErrors = {};

    // Check if email is empty
    if (!email.trim()) {
      newErrors.email = 'Email is required';
      valid = false;
    }

    // Check if password is empty
    if (!password.trim()) {
      newErrors.password = 'Password is required';
      valid = false;
    }

    // Update errors state
    setErrors(newErrors);

    return valid;
  };

  return (
    <ThemeProvider theme={defaultTheme}>
      <Box sx={{ paddingTop: 8 }}>
        <Container component="main" maxWidth="lg">
          <CssBaseline />
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  backgroundColor: '#F4F6F8',
                  padding: 3,
                  borderRadius: '10px',
                  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
                  height: '100%'
                }}
              >
                <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
                  <LockOutlinedIcon />
                </Avatar>
                <Typography component="h1" variant="h5">
                  Sign in
                </Typography>
                <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="email"
                    label="Email Address"
                    name="email"
                    autoComplete="email"
                    autoFocus
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={Boolean(errors.email)} // Display error if email is empty
                    helperText={errors.email} // Helper text to display error message
                  />
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    name="password"
                    label="Password"
                    type="password"
                    id="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    error={Boolean(errors.password)} // Display error if password is empty
                    helperText={errors.password} // Helper text to display error message
                  />

                  <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }} onClick={() => navigate('/StudentDashboard')}>
                    Sign In
                  </Button>
                  <Grid container justifyContent="center">
                    <Grid item>
                      <Link component="button" variant="body2" onClick={() => navigate('/register')}>
                        {"Don't have an account? Sign Up"}
                      </Link>
                    </Grid>
                  </Grid>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: '#3F51B5',
                  borderRadius: '10px',
                  height: '100%',
                  padding: '20px',
                  cursor:"poine"
                }}
              >
                <Lottie
                  options={{
                    loop: true,
                    autoplay: true,
                    animationData: animationData
                  }}
                  style={{ width: '80%', height: '80%', cursor:"" }}
                />
              </Box>
            </Grid>
          </Grid>
          <Box sx={{ mt: 8, mb: 4 }} />
        </Container>
      </Box>
    </ThemeProvider>
  );
}
