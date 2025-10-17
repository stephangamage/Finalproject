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

export default function AddStreamCourse({ streams, courses }) {
  return (
    <>
      <Formik
        initialValues={{
          stream: '',
          course: ''
        }}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            const response = await axios.post(`${API_URL}/streamCourses`, {
              stream_id: values.stream.streamId,
              course_id: values.course.courseId
            });
            console.log(response);

            // Refresh the page
            window.location.reload();
          } catch (error) {
            console.error('Failed to save stream course', error);
          }
          setSubmitting(false);
        }}
      >
        {({ handleBlur, handleSubmit, isSubmitting, values, setFieldValue }) => (
          <form noValidate onSubmit={handleSubmit}>
            <Grid container direction="row" spacing={3}>
              <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel htmlFor="stream">Stream</InputLabel>
                  <Autocomplete
                    id="stream"
                    getOptionLabel={(option) => option.streamName}
                    options={streams} // replace with your actual options
                    onChange={(event, newValue) => {
                      setFieldValue('stream', newValue);
                    }}
                    renderInput={(params) => (
                      <TextField {...params} variant="outlined" onBlur={handleBlur} name="stream" value={values.stream} fullWidth />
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

              {/* button */}
              <Grid item xs={12}>
                <AnimateButton>
                  <Button disableElevation disabled={isSubmitting} fullWidth size="large" type="submit" variant="contained" color="primary">
                    Add Stream Course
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
