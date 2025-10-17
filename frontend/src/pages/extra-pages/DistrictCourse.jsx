import { Box, Grid, Stack, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from 'constants/urls';
import MainCard from 'components/MainCard';
import AddDistrictCourse from 'pages/forms/auth-forms/AddDistrictCourse';
import CustomTable from 'pages/dashboard/CustomTable';
import { createData, createHeadCell } from 'utils/tableUtils';

const DistrictCourse = () => {
  const [districts, setDistricts] = useState([]);
  const [courses, setCourses] = useState([]);
  const [districtCourses, setDistrictCourses] = useState([]);

  const fetchDistrictCourses = async () => {
    try {
      const response = await axios.get(`${API_URL}/districtCourses`);
      setDistrictCourses(response.data);
    } catch (error) {
      console.error('Failed to fetch district courses', error);
    }
  };

  const fetchDistricts = async () => {
    try {
      const response = await axios.get(`${API_URL}/district`);
      setDistricts(response.data);
    } catch (error) {
      console.error('Failed to fetch districts', error);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await axios.get(`${API_URL}/courses`);
      setCourses(response.data);
    } catch (error) {
      console.error('Failed to fetch districts', error);
    }
  };

  const districtCourseHeadCells = [
    createHeadCell('stream', 'Stream'),
    createHeadCell('course', 'Course', 'left'),
    createHeadCell('zscore', 'Z Score', 'left')
  ];
  const columnNames = ['stream', 'course', 'zscore'];

  const districtCourseRows = districtCourses.map((districtCourse) =>
    createData(columnNames, [districtCourse.district_id, districtCourse.course_id, districtCourse.z_score])
  );

  useEffect(() => {
    fetchDistricts();
    fetchCourses();
    fetchDistrictCourses();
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
                    <Typography variant="h3">Add District Course</Typography>
                  </Stack>
                </Grid>
                <Grid item xs={12}>
                  <AddDistrictCourse districts={districts} courses={courses} />
                </Grid>
              </Grid>
            </Box>
          </MainCard>
        </Grid>
        {/* table */}
        <Grid item xs={6}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Typography variant="h5">Districts & Courses</Typography>
            </Grid>
            <Grid item />
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <CustomTable headCells={districtCourseHeadCells} rows={districtCourseRows} />
          </MainCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DistrictCourse;
