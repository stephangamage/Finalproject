import React, { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import ReactApexChart from 'react-apexcharts';
import { styled } from '@mui/material/styles';

const Container = styled('div')({
  display: 'flex',
  justifyContent: 'center',
  paddingTop: '30px',
});

const options = {
  colors: ['#3C50E0', '#80CAEE'],
  chart: {
    fontFamily: 'Satoshi, sans-serif',
    type: 'bar',
    height: 250,
    stacked: true,
    toolbar: {
      show: false,
    },
    zoom: {
      enabled: false,
    },
  },
  responsive: [
    {
      breakpoint: 1536,
      options: {
        plotOptions: {
          bar: {
            borderRadius: 0,
            columnWidth: '25%',
          },
        },
      },
    },
  ],
  plotOptions: {
    bar: {
      horizontal: false,
      borderRadius: 0,
      columnWidth: '25%',
      borderRadiusApplication: 'end',
      borderRadiusWhenStacked: 'last',
    },
  },
  dataLabels: {
    enabled: false,
  },
  xaxis: {
    categories: ['Physical', 'Technology', 'Art', 'Science', 'Common', 'Commerce'],
  },
  legend: {
    position: 'top',
    horizontalAlign: 'left',
    fontFamily: 'Satoshi',
    fontWeight: 500,
    fontSize: '14px',
    markers: {
      radius: 99,
    },
  },
  fill: {
    opacity: 1,
  },
};

const ChartTwo = () => {
  const [state, setState] = useState({
    series: [
      {
        name: 'Last Year',
        data: [44, 55, 41, 67, 22, 43],
      },
      {
        name: 'This Year',
        data: [13, 23, 20, 8, 13, 27],
      },
    ],
  });

  const handleReset = () => {
    setState((prevState) => ({
      ...prevState,
    }));
  };

  return (
    <Container>
      <Card sx={{ borderRadius: '8px', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)', width: '90%', maxWidth: '800px' }}>
        <CardContent>
          <Typography variant="h3" gutterBottom>
          Results Analytics
          </Typography>
          <div id="chartTwo">
            <ReactApexChart options={options} series={state.series} type="bar" height={195} />
          </div>
          <Typography variant="h6" gutterBottom>
          Last year's A/L results, in particular, might be analyzed in comparison to previous years to understand the impact of any changes in the education system, teaching methodologies, or other external factors such as the COVID-19 pandemic.
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default ChartTwo;
