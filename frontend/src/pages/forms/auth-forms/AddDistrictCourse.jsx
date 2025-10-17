import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { Formik } from 'formik';
import AnimateButton from 'components/@extended/AnimateButton';
import axios from 'axios';
import { API_URL } from 'constants/urls';

export default function AddDistrictCourse({ districts, courses }) {
  return (
    <>
      <Formik
        initialValues={{
          district: '',
          zscore: '',
          course: ''
        }}
        onSubmit={async (values, { setSubmitting }) => {
          const zScoreValue = parseFloat(values.zscore);
          if (isNaN(zScoreValue)) {
            alert('Please enter a valid Z Score value');
            return;
          }
          console.log('zScoreValue: ', zScoreValue);
          try {
            const response = await axios.post(`${API_URL}/districtCourses`, {
              district_id: values.district.districtId,
              course_id: values.course.courseId,
              z_score: zScoreValue
            });
            console.log(response);

            // Refresh the page
            window.location.reload();
          } catch (error) {
            console.error('Failed to save district course', error);
          }
          setSubmitting(false);
        }}
      >
        {({ handleBlur, handleChange, handleSubmit, isSubmitting, values, setFieldValue }) => (
          <form noValidate onSubmit={handleSubmit}>
            <Grid container direction="row" spacing={3}>
              <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="district">District</InputLabel>
                  <Autocomplete
                    id="district"
                    getOptionLabel={(option) => option.districtName}
                    options={districts} // replace with your actual options
                    onChange={(event, newValue) => {
                      setFieldValue('district', newValue);
                    }}
                    renderInput={(params) => (
                      <TextField {...params} variant="outlined" onBlur={handleBlur} name="district" value={values.district} fullWidth />
                    )}
                  />
                </Stack>
              </Grid>

              <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="course">Course</InputLabel>
                  <Autocomplete
                    id="course"
                    getOptionLabel={(option) => option.courseName}
                    options={courses} // replace with your actual options
                    onChange={(event, newValue) => {
                      setFieldValue('course', newValue);
                    }}
                    renderInput={(params) => (
                      <TextField {...params} variant="outlined" onBlur={handleBlur} name="course" value={values.course} fullWidth />
                    )}
                  />
                </Stack>
              </Grid>
              <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="zscore">Z Score</InputLabel>
                  <OutlinedInput
                    fullWidth
                    id="zscore"
                    value={values.zscore}
                    name="zscore"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="3.6"
                    inputProps={{
                      type: 'number',
                      pattern: '\\d*'
                    }}
                  />
                </Stack>
              </Grid>

              {/* button */}
              <Grid item xs={12}>
                <AnimateButton>
                  <Button disableElevation disabled={isSubmitting} fullWidth size="large" type="submit" variant="contained" color="primary">
                    Add District Course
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
