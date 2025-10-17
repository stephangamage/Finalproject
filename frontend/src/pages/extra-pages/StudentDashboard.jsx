import React from 'react';
import Carousel from 'react-material-ui-carousel';
import { Paper } from '@mui/material';
import image1 from 'assets/d.jpg';
import image2 from 'assets/b.jpg';
import image3 from 'assets/c.jpg';
import Nav from 'components/Nav';
import  Card  from "../extra-pages/Card";
import Sample from "../extra-pages/Sample";


export default function StudentDashboard() {
  

  return (
    <>
      <Nav />
      <div>
        <br></br>
        <br></br>
       



    <div >
      <div>
      
        <div >
          <Sample/>
        </div>
        <div>
          <Card />
        </div>
      </div>
    </div>
 
      </div>
    </>
  );
}
