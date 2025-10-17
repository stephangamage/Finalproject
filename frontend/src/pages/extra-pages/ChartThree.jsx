import React, { useState, useEffect } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import ApexChart from 'react-apexcharts';

const options = {
  chart: {
    fontFamily: 'Satoshi, sans-serif',
    type: 'donut',
    width: 430, // Decrease the width
    height: 230, // Decrease the height
  },
  colors: ['#3C50E0', '#6577F3', '#8FD0EF', '#0FADCF'],
  labels: ['Physical', 'Technology', 'Art', 'Common'],
  legend: {
    show: false,
    position: 'bottom',
  },
  plotOptions: {
    pie: {
      donut: {
        size: '65%',
        background: 'transparent',
      },
    },
  },
  dataLabels: {
    enabled: false,
  },
  responsive: [
    {
      breakpoint: 2600,
      options: {
        chart: {
          width: 300, // Adjusted width for smaller card
        },
      },
    },
    {
      breakpoint: 640,
      options: {
        chart: {
          width: 220, // Adjusted width for smaller card
        },
      },
    },
  ],
};

const ChartThree = () => {
  const [series, setSeries] = useState([65, 34, 12, 56]);

  useEffect(() => {
    handleReset();
  }, []);

  const handleReset = () => {
    setSeries([65, 34, 12, 56]);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
      <Card sx={{ borderRadius: '8px', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)', width: '90%', maxWidth: '700px',  }}>
        <CardContent>
          <Typography variant="h3" gutterBottom>
            Results Analytics
          </Typography>
          <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
            <div>
              <ApexChart options={options} series={series} type="donut" width={options.chart.width} height={options.chart.height} />
            </div>
            <div>
              {options.labels.map((label, index) => (
                <div key={index} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                  <div style={{ width: '15px', height: '15px', borderRadius: '50%', backgroundColor: options.colors[index], marginRight: '10px' }}></div>
                  <Typography variant="body2">{label} <span>{series[index]}%</span></Typography>
                </div>
              ))}
            </div>
            
          </div>
          <Typography variant="h6" gutterBottom>
          Overall, results analytics plays a crucial role in education management, helping educators, policymakers, and other stakeholders make informed decisions to improve the quality of education and student outcomes.          </Typography>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChartThree;
