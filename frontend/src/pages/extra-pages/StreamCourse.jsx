import { Box, Grid, Stack, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from 'constants/urls';
import MainCard from 'components/MainCard';
import AddStreamCourse from 'pages/forms/auth-forms/AddStreamCourse';
import CustomTable from 'pages/dashboard/CustomTable';
import { createData, createHeadCell } from 'utils/tableUtils';

const StreamCourse = () => {
  const [streams, setStreams] = useState([]);
  const [courses, setCourses] = useState([]);
  const [streamCourses, setStreamCourses] = useState([]);

  const fetchStreamCourses = async () => {
    try {
      const response = await axios.get(`${API_URL}/streamCourses`);
      setStreamCourses(response.data);
    } catch (error) {
      console.error('Failed to fetch stream courses', error);
    }
  };

  const fetchStreams = async () => {
    try {
      const response = await axios.get(`${API_URL}/stream`);
      setStreams(response.data);
    } catch (error) {
      console.error('Failed to fetch streams', error);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await axios.get(`${API_URL}/courses`);
      setCourses(response.data);
    } catch (error) {
      console.error('Failed to fetch courses', error);
    }
  };

  const streamCourseHeadCells = [createHeadCell('stream', 'Stream'), createHeadCell('course', 'Course', 'left')];
  const columnNames = ['stream', 'course'];

  const streamCourseRows = streamCourses.map((streamCourse) => createData(columnNames, [streamCourse.stream_id, streamCourse.course_id]));

  useEffect(() => {
    fetchStreams();
    fetchCourses();
    fetchStreamCourses();
  }, []);

  return (
    <Box sx={{ minHeight: { xs: 'calc(100vh - 210px)', sm: 'calc(100vh - 134px)', md: 'calc(100vh - 112px)' } }}>
      <Grid container xs={12}>
        <Grid item xs={6}>
          <MainCard
            sx={{ maxWidth: { xs: 400, lg: 475 }, margin: { xs: 2.5, md: 3 }, '& > *': { flexGrow: 1, flexBasis: '50%' } }}
            content={false}
            border={false}
            boxShadow
            shadow={(theme) => theme.customShadows.z1}
          >
            <Box sx={{ p: { xs: 2, sm: 3, md: 4, xl: 5 } }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: { xs: -0.5, sm: 0.5 } }}>
                    <Typography variant="h3">Add Stream Course</Typography>
                  </Stack>
                </Grid>
                <Grid item xs={12}>
                  <AddStreamCourse streams={streams} courses={courses} />
                </Grid>
              </Grid>
            </Box>
          </MainCard>
        </Grid>
        {/* table */}
        <Grid item xs={6}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Typography variant="h5">Streams & Courses</Typography>
            </Grid>
            <Grid item />
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <CustomTable headCells={streamCourseHeadCells} rows={streamCourseRows} />
          </MainCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default StreamCourse;
