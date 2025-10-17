import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import Stack from '@mui/material/Stack';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { Formik } from 'formik';
import AnimateButton from 'components/@extended/AnimateButton';
import axios from 'axios';
import { API_URL } from 'constants/urls';

export default function AddUniversityCourse({ universities, courses }) {
  return (
    <>
      <Formik
        initialValues={{
          university: '',
          course: ''
        }}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            const response = await axios.post(`${API_URL}/universityCourses`, {
              university_id: values.university.universityId,
              course_id: values.course.courseId
            });
            console.log(response);

            // Refresh the page
            window.location.reload();
          } catch (error) {
            console.error('Failed to save university course', error);
          }
          setSubmitting(false);
        }}
      >
        {({ handleBlur, handleSubmit, isSubmitting, values, setFieldValue }) => (
          <form noValidate onSubmit={handleSubmit}>
            <Grid container direction="row" spacing={3}>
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
                  <InputLabel htmlFor="university">University</InputLabel>
                  <Autocomplete
                    id="university"
                    getOptionLabel={(option) => option.universityName}
                    options={universities} // replace with your actual options
                    onChange={(event, newValue) => {
                      setFieldValue('university', newValue);
                    }}
                    renderInput={(params) => (
                      <TextField {...params} variant="outlined" onBlur={handleBlur} name="university" value={values.university} fullWidth />
                    )}
                  />
                </Stack>
              </Grid>
              {/* button */}
              <Grid item xs={12}>
                <AnimateButton>
                  <Button disableElevation disabled={isSubmitting} fullWidth size="large" type="submit" variant="contained" color="primary">
                    Add University Course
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
