import { Box, Grid, Stack, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from 'constants/urls';
import MainCard from 'components/MainCard';
import AddStudentResults from 'pages/forms/auth-forms/AddStudentResults';
import CustomTable from 'pages/dashboard/CustomTable';
import { createData, createHeadCell } from 'utils/tableUtils';

const StudentResults = () => {
  const [studentResults, setStudentResults] = useState([]);

  const fetchStudentResults = async () => {
    try {
      const response = await axios.get(`${API_URL}/studentresults`);
      setStudentResults(response.data);
    } catch (error) {
      console.error('Failed to fetch student results', error);
    }
  };

  const studentResultsHeadCells = [
    createHeadCell('index', 'Index Number'),
    createHeadCell('full_name', 'Full Name'),
    createHeadCell('stream', 'Stream'),
    createHeadCell('zscore', 'Z Score'),
    createHeadCell('district_rank', 'District Rank'),
    createHeadCell('island_rank', 'Island Rank'),
    createHeadCell('subject_1_result', 'Subject 1'),
    createHeadCell('subject_2_result', 'Subject 2'),
    createHeadCell('subject_3_result', 'Subject 3')
  ];

  const columnNames = [
    'index',
    'full_name',
    'stream',
    'zscore',
    'district_rank',
    'island_rank',
    'subject_1_result',
    'subject_2_result',
    'subject_3_result'
  ];

  const studentResultsRows = studentResults.map((studentResult) =>
    createData(columnNames, [
      studentResult.student_index,
      studentResult.fullname,
      studentResult.stream,
      studentResult.zscore,
      studentResult.district_rank,
      studentResult.island_rank,
      studentResult.subject1,
      studentResult.subject2,
      studentResult.subject3
    ])
  );

  useEffect(() => {
    fetchStudentResults();
  }, []);

  return (
    <Box>
      <Grid container xs={12}>
        <Grid item xs={12}>
          <MainCard
            sx={{ margin: { xs: 2.5, md: 3 }, '& > *': { flexGrow: 1, flexBasis: '50%' } }}
            content={false}
            border={false}
            boxShadow
            shadow={(theme) => theme.customShadows.z1}
          >
            <Box sx={{ p: { xs: 2, sm: 3, md: 4, xl: 5 } }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: { xs: -0.5, sm: 0.5 } }}>
                    <Typography variant="h3">Add Student Results</Typography>
                  </Stack>
                </Grid>
                <Grid item xs={12}>
                  <AddStudentResults />
                </Grid>
              </Grid>
            </Box>
          </MainCard>
        </Grid>
        {/* table */}
        <Grid item xs={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Typography variant="h5">Student Results</Typography>
            </Grid>
            <Grid item />
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <CustomTable headCells={studentResultsHeadCells} rows={studentResultsRows} />
          </MainCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default StudentResults;
