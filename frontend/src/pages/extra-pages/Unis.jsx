import React, { useState, useEffect } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import backgroundImage from 'assets/weeee.jpg';
import { useLocation } from 'react-router-dom';
import Nav from 'components/Nav';

const sampleData = [
  {
    id: 1,
    universityName: 'Harvard University',
    courses: ['Course 1', 'Course 2', 'Course 3', 'Course 4', 'Course 5']
  },
  {
    id: 2,
    universityName: 'Massachusetts Institute of Technology (MIT)',
    courses: ['Course 1', 'Course 2', 'Course 3', 'Course 4', 'Course 5']
  },
  {
    id: 3,
    universityName: 'Stanford University',
    courses: ['Course 1', 'Course 2', 'Course 3', 'Course 4', 'Course 5']
  },
  {
    id: 4,
    universityName: 'California Institute of Technology (Caltech)',
    courses: ['Course 1', 'Course 2', 'Course 3', 'Course 4', 'Course 5']
  },
  {
    id: 5,
    universityName: 'University of Oxford',
    courses: ['Course 1', 'Course 2', 'Course 3', 'Course 4', 'Course 5']
  },
  {
    id: 6,
    universityName: 'University of Cambridge',
    courses: ['Course 1', 'Course 2', 'Course 3', 'Course 4', 'Course 5']
  },
  {
    id: 7,
    universityName: 'ETH Zurich - Swiss Federal Institute of Technology',
    courses: ['Course 1', 'Course 2', 'Course 3', 'Course 4', 'Course 5']
  },
  {
    id: 8,
    universityName: 'Princeton University',
    courses: ['Course 1', 'Course 2', 'Course 3', 'Course 4', 'Course 5']
  },
  {
    id: 9,
    universityName: 'University of California, Berkeley (UCB)',
    courses: ['Course 1', 'Course 2', 'Course 3', 'Course 4', 'Course 5']
  },
  {
    id: 10,
    universityName: 'University of Chicago',
    courses: ['Course 1', 'Course 2', 'Course 3', 'Course 4', 'Course 5']
  },
  {
    id: 11,
    universityName: 'Yale University',
    courses: ['Course 1', 'Course 2', 'Course 3', 'Course 4', 'Course 5']
  }
];

export default function AccordionUsage() {
  const location = useLocation();
  const filteredUniversities = location.state.filteredUniversities;
  const [universities, setUniversities] = useState([]);

  useEffect(() => {
    console.log(filteredUniversities);
    setUniversities(filteredUniversities);
  }, [filteredUniversities]);

  // useEffect(() => {
  //   setUniversities(sampleData);
  // }, []);

  return (
    <>
      <Nav />
      <div
        style={{
          paddingTop: '100px',
          top: 100,
          height: '100vh',
          overflowY: 'auto', // Enable vertical scrolling for the entire page
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          opacity: 0.7
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '10px'
          }}
        >
          {universities.map((universityObj, index) => {
            const universityName = Object.keys(universityObj)[0];
            const courses = universityObj[universityName];
            return (
              <Accordion
                key={index}
                sx={{
                  boxShadow: 20,
                  marginTop: 8,
                  backgroundColor: '#F5F7F8',
                  padding: '20px',
                  borderRadius: '10px',
                  width: '50%'
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                  <p style={{ margin: 0, color: 'black', fontWeight: 'Bold', fontsize: '40px', textDecoration: 'underline' }}>
                    {universityName}
                  </p>
                </AccordionSummary>
                <AccordionDetails>
                  {courses.map((course, index) => (
                    <p style={{ marginLeft: '50px' }} key={index}>
                      {index + 1}. {course}
                    </p>
                  ))}
                </AccordionDetails>
              </Accordion>
            );
          })}
        </div>
      </div>
    </>
  );
}
