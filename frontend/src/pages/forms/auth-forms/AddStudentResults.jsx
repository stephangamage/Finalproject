import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';

// material-ui
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// third party
import * as Yup from 'yup';
import { Formik } from 'formik';

// project import
import AnimateButton from 'components/@extended/AnimateButton';
import { strengthColor, strengthIndicator } from 'utils/password-strength';
import { API_URL } from 'constants/urls';
import axios from 'axios';

export default function AddStudentResults() {
  const [level, setLevel] = useState();
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const changePassword = (value) => {
    const temp = strengthIndicator(value);
    setLevel(strengthColor(temp));
  };

  useEffect(() => {
    changePassword('');
  }, []);

  return (
    <>
      <Formik
        initialValues={{
          index: '',
          fullname: '',
          stream: '',
          zscore: '',
          district_rank: '',
          island_rank: '',
          subject1: '',
          subject1_result: '',
          subject2: '',
          subject2_result: '',
          subject3: '',
          subject3_result: ''
        }}
        onSubmit={(values, { setSubmitting }) => {
          try {
            const data = {
              student_index: values.index,
              fullname: values.fullname,
              stream: values.stream,
              zscore: values.zscore,
              district_rank: values.district_rank,
              island_rank: values.island_rank,
              subject1: `${values.subject1} (${values.subject1_result})`,
              subject2: `${values.subject2} (${values.subject2_result})`,
              subject3: `${values.subject3} (${values.subject3_result})`
            };

            console.log('data: ', data);

            axios
              .post(`${API_URL}/studentresults`, data)
              .then((response) => {
                console.log(response.data);
                window.location.reload();
              })
              .catch((error) => {
                console.error(error);
              })
              .finally(() => {
                setSubmitting(false);
              });
          } catch (error) {
            console.error('Failed to save student result', error);
          }
        }}
      >
        {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
          <form noValidate onSubmit={handleSubmit}>
            <Grid container direction="row" spacing={3}>
              <Grid container item xs={6} spacing={3}>
                <Grid item xs={12}>
                  <Stack spacing={1}>
                    <InputLabel htmlFor="index">Index Number</InputLabel>
                    <OutlinedInput
                      fullWidth
                      id="index"
                      value={values.index}
                      name="index"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="265356526"
                      inputProps={{}}
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12}>
                  <Stack spacing={1}>
                    <InputLabel htmlFor="fullname">Full Name</InputLabel>
                    <OutlinedInput
                      fullWidth
                      id="fullname"
                      value={values.fullname}
                      name="fullname"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="John Doe"
                      inputProps={{}}
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Stack spacing={1}>
                    <InputLabel htmlFor="stream">Stream</InputLabel>
                    <OutlinedInput
                      id="stream"
                      type="stream"
                      value={values.stream}
                      name="stream"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="Maths"
                      fullWidth
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Stack spacing={1}>
                    <InputLabel htmlFor="zscore">Z Score</InputLabel>
                    <OutlinedInput
                      fullWidth
                      id="zscore"
                      type="zscore"
                      value={values.zscore}
                      name="zscore"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="1.46"
                      inputProps={{}}
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Stack spacing={1}>
                    <InputLabel htmlFor="district_rank">District Rank</InputLabel>
                    <OutlinedInput
                      id="district_rank"
                      type="district_rank"
                      value={values.district_rank}
                      name="district_rank"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="10"
                      fullWidth
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Stack spacing={1}>
                    <InputLabel htmlFor="island_rank">Island Rank</InputLabel>
                    <OutlinedInput
                      fullWidth
                      id="island_rank"
                      type="island_rank"
                      value={values.island_rank}
                      name="island_rank"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="100"
                      inputProps={{}}
                    />
                  </Stack>
                </Grid>
              </Grid>
              <Grid container item xs={6} spacing={3}>
                <Grid item xs={12} md={6}>
                  <Stack spacing={1}>
                    <InputLabel htmlFor="subject1">Subject 1</InputLabel>
                    <OutlinedInput
                      id="subject1"
                      type="subject1"
                      value={values.subject1}
                      name="subject1"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="Combined Maths"
                      fullWidth
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Stack spacing={1}>
                    <InputLabel htmlFor="subject1_result">Result</InputLabel>
                    <OutlinedInput
                      fullWidth
                      id="subject1_result"
                      type="subject1_result"
                      value={values.subject1_result}
                      name="subject1_result"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="B"
                      inputProps={{}}
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Stack spacing={1}>
                    <InputLabel htmlFor="subject2">Subject 2</InputLabel>
                    <OutlinedInput
                      id="subject2"
                      type="subject2"
                      value={values.subject2}
                      name="subject2"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="Physics"
                      fullWidth
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Stack spacing={1}>
                    <InputLabel htmlFor="subject2_result">Result</InputLabel>
                    <OutlinedInput
                      fullWidth
                      id="subject2_result"
                      type="subject2_result"
                      value={values.subject2_result}
                      name="subject2_result"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="B"
                      inputProps={{}}
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Stack spacing={1}>
                    <InputLabel htmlFor="subject3">Subject 3</InputLabel>
                    <OutlinedInput
                      id="subject3"
                      type="subject3"
                      value={values.subject3}
                      name="subject3"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="ICT"
                      fullWidth
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Stack spacing={1}>
                    <InputLabel htmlFor="subject3_result">Result</InputLabel>
                    <OutlinedInput
                      fullWidth
                      id="subject3_result"
                      type="subject3_result"
                      value={values.subject3_result}
                      name="subject3_result"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="B"
                      inputProps={{}}
                    />
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6} sx={{ height: '100%' }}></Grid>
              </Grid>

              {/* button */}
              <Grid item xs={12}>
                <AnimateButton>
                  <Button disableElevation disabled={isSubmitting} fullWidth size="large" type="submit" variant="contained" color="primary">
                    Add Result
                  </Button>
                </AnimateButton>
              </Grid>
            </Grid>
          </form>
        )}
      </Formik>
    </>
  );
}
