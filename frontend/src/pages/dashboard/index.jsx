import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import MainCard from 'components/MainCard';
import AnalyticEcommerce from 'components/cards/statistics/AnalyticEcommerce';
import CustomTable from './CustomTable';

import { createData, createHeadCell } from 'utils/tableUtils';
import OrderList from 'components/dashboard/OrderList';
import { useEffect, useState } from 'react';
import { API_URL } from 'constants/urls';

export default function DashboardDefault() {
  const [streams, setStreams] = useState([]);
  const [universityRows, setUniversityRows] = useState([]);
  const [courseRows, setCourseRows] = useState([]);
  const [districtRows, setDistrictRows] = useState([]);
  const [studentResults, setStudentResults] = useState([]);

  // stream data
  axios
    .get(`${API_URL}/stream`)
    .then((response) => {
      setStreams(response.data);
    })
    .catch((error) => {
      console.log(error);
    });

  // university data
  const universityHeadCells = [
    createHeadCell('university_id', 'University ID'),
    createHeadCell('university_name', 'University Name', 'left')
  ];
  const universityColumnsNames = ['university_id', 'university_name'];
  axios
    .get(`${API_URL}/universitys`)
    .then((response) => {
      const rows = response.data.map((row) => {
        return createData(universityColumnsNames, [row.universityId, row.universityName]);
      });

      setUniversityRows(rows);
    })
    .catch((error) => {
      console.log(error);
    });

  // course data
  const courseHeadCells = [createHeadCell('course_id', 'Course ID'), createHeadCell('course_name', 'Course Name', 'left')];
  const courseColumnsNames = ['course_id', 'course_name'];

  axios
    .get(`${API_URL}/courses`)
    .then((response) => {
      const rows = response.data.map((row) => {
        return createData(courseColumnsNames, [row.courseId, row.courseName]);
      });

      setCourseRows(rows);
    })
    .catch((error) => {
      console.log(error);
    });

  // district data
  const districtHeadCells = [createHeadCell('district_id', 'District ID'), createHeadCell('district_name', 'District Name', 'left')];
  const districtColumnsNames = ['district_id', 'district_name'];
  axios
    .get(`${API_URL}/district`)
    .then((response) => {
      const rows = response.data.map((row) => {
        return createData(districtColumnsNames, [row.districtId, row.districtName]);
      });

      setDistrictRows(rows);
    })
    .catch((error) => {
      console.log(error);
    });

  useEffect(() => {
    // student results data
    axios
      .get(`${API_URL}/studentresults`) // replace with your actual API endpoint
      .then((response) => {
        setStudentResults(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <Grid container rowSpacing={4.5} columnSpacing={2.75}>
      {/* row 1 */}
      <Grid item xs={12} sx={{ mb: -2.25 }}>
        <Typography variant="h5">Dashboard</Typography>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <AnalyticEcommerce title="Total Students" count={studentResults.length} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <AnalyticEcommerce title="Total Universities" count={universityRows.length} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <AnalyticEcommerce title="Total Courses" count={courseRows.length} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <AnalyticEcommerce title="Total Districts" count={districtRows.length} />
      </Grid>

      <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

      {/* row 2 */}
      {/* universities */}
      <Grid item xs={12} md={7} lg={8}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h5">Universities</Typography>
          </Grid>
          <Grid item />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          <CustomTable headCells={universityHeadCells} rows={universityRows} />
        </MainCard>
      </Grid>

      {/* Streams */}
      <Grid item xs={12} md={5} lg={4}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h5">A/L Streams</Typography>
          </Grid>
          <Grid item />
        </Grid>
        <OrderList data={streams} />
      </Grid>
      {/* row 3 */}
      {/* courses */}
      <Grid item xs={12} md={7} lg={6}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h5">Courses / Degrees</Typography>
          </Grid>
          <Grid item />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          <CustomTable headCells={courseHeadCells} rows={courseRows} />
        </MainCard>
      </Grid>
      {/* districts */}
      <Grid item xs={12} md={7} lg={6}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h5">Districts</Typography>
          </Grid>
          <Grid item />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          <CustomTable headCells={districtHeadCells} rows={districtRows} />
        </MainCard>
      </Grid>
    </Grid>
  );
}
