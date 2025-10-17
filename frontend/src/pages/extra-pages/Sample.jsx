import React from 'react';
import ChartTwo from '../extra-pages/ChartTwo';
import ChartThree from '../extra-pages/ChartThree';
import { RotateRightRounded } from '@mui/icons-material';

const Dashboard = () => {

  const scrollToCharts = () => {
    // Scroll to the charts section
    document.getElementById('charts').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', paddingTop: '40px' }}>
      <div style={{ display: 'flex', flexDirection: 'column',  backgroundImage: `url('https://www.expenseanywhere.com/wp-content/uploads/2016/09/website-backgrounds-E280AB1E280AC-E280ABE280AC.jpg')`, // Replace 'path/to/your/image.jpg' with the actual path to your image
          backgroundSize: 'cover',
          backgroundPosition: 'center', }} >
      <section
        id="about-us"
        style={{
         
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '5rem',
          width: '100%',
          maxWidth: '960px',
          margin: '0 auto',
          padding: '60px 20px', // Adjust as needed
          borderRadius: '10px', // Add border radius for rounded corners
        }}
      >
        <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
          <h1 style={{ textTransform: 'capitalize', fontSize: '3.25rem', fontWeight: 'bold', color: '#808080', maxWidth: '95ch' }}>
            Your Gateway to
            <span style={{ color: '#35374B' }}> Higher </span>Education
          </h1>
          <p style={{  maxWidth: '75ch' }}>
            This title reflects the site's purpose of helping users find universities based on their preferences and also provides a hint
            about the site's functionality regarding A/L results.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <button
              onClick={scrollToCharts}
              style={{
                backgroundColor: '#35374B',
                color: '#ffffff',
                padding: '0.5rem ',
                borderRadius: '0.45rem',
                cursor: 'pointer',
                border: 'none',
                transition: 'background-color 0.3s ease',
                fontWeight: 'semibold',
              }}
            >
              <p>View Analytics</p>
            </button>
          </div>
        </div>

        <div style={{ flex: '1', display: 'flex', justifyContent: 'center',}}>
          <img
            src="https://www.pngall.com/wp-content/uploads/5/Happy-Graduation-Student-PNG-Picture.png"
            alt="product detail"
            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
          />
        </div>
      </section>
</div>

      <div id="charts" style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '30px',
  
}}
 >
        <div style={{ flex: '1', marginRight: '5px', paddingTop: '20px'   }}>
          <ChartTwo />
        </div>
        <div style={{ flex: '1', marginLeft: '5px', paddingTop: '30px' }}>
          <ChartThree />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
