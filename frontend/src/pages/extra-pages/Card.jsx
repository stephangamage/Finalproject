import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';

const cardData = [
  {
    title: 'Appeared for the exam',
    description:
      'After completing my Advanced Level Studies (ALS), I finally had the opportunity to face the exam. It was a pivotal moment, marking the culmination of months of hard work, dedication, and preparation. As I entered the examination hall, I felt a mix of nerves and excitement, knowing that this test would determine the next steps in my academic or professional journey.',
    imageUrl: 'https://s30876.pcdn.co/wp-content/uploads/Examination-Boards-1170x630.jpg.optimal.jpg',
    altText: 'green iguana'
  },
  {
    title: 'Passed the exam',
    description:
      'Receiving news of passing the exam was a moment of sheer joy and relief. It validated all the hours of study, sacrifices, and perseverance that went into preparing for it. Passing this exam opened up new doors of opportunities, whether it be further education, career advancements, or personal growth. It was a testament to my capabilities and a stepping stone towards achieving my goals.',
    imageUrl: 'http://drewdalyonline.com/wp-content/uploads/2015/08/UPSC-EXAMINATION.jpg',
    altText: 'Another Image'
  },
  {
    title: 'Job Opportunities for School Leavers',
    description:
      'For school leavers, the world is full of possibilities and potential career paths waiting to be explored. This section highlights the myriad of job opportunities available for those embarking on their professional journey after completing their education. Whether its entry-level positions, apprenticeships, or vocational training programs, there are options to suit various interests, skills, and aspirations. This is a crucial time for school leavers to assess their strengths, passions, and career goals as they take their first steps into the workforce.',
    imageUrl: 'https://community.opogo.com/wp-content/uploads/2020/04/jo-opportunities.jpg',
    altText: 'Another Image'
  },
  {
    title: 'Exam failed',
    description:
      'Despite putting in my best efforts, receiving news of failing the exam was undoubtedly disheartening. It served as a reminder of the unpredictable nature of academic or professional assessments and the challenges that come with it. Failing an exam can evoke feelings of disappointment, frustration, and uncertainty about the future. However, its also an opportunity for reflection, growth, and resilience. Its essential to acknowledge setbacks, learn from them, and use them as motivation to persevere and strive for success in future endeavors',
    imageUrl:
      'https://www.gannett-cdn.com/-mm-/b2b05a4ab25f4fca0316459e1c7404c537a89702/c=0-0-1365-768/local/-/media/2018/08/31/USATODAY/usatsports/looking-for-work-unemployed-no-job.jpg?width=3200&height=1680&fit=crop',
    altText: 'Another Image'
  }
  // Add more objects for additional cards
];

const cardStyle = {
  maxWidth: '345px',
  margin: '10px'
};

export default function ActionAreaCard() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(345px, 1fr))', gap: '20px', padding: '20px' }}>
      {cardData.map((data, index) => (
        <Card key={index} sx={cardStyle}>
          <CardActionArea>
            <CardMedia component="img" height="140" image={data.imageUrl} alt={data.altText} />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                {data.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {data.description}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
    </div>
  );
}
