import React, { useState } from "react";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import { Link } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";

const universityDescriptions = {
  "University of Colombo": "The University of Colombo is a public research university located primarily in Colombo, Sri Lanka. Established in 1942, it offers undergraduate and postgraduate programs across various disciplines including arts, science, management, medicine, and law.",
  "University of Peradeniya": "The University of Peradeniya is a public university in Sri Lanka, and the country's oldest university. Established in 1942 as the University of Ceylon, Peradeniya, it offers undergraduate and postgraduate programs in fields such as arts, science, engineering, agriculture, and medicine.",
  "University of Moratuwa": "The University of Moratuwa is a leading technological university in Sri Lanka. Established in 1972, it offers undergraduate and postgraduate programs in engineering, architecture, information technology, and management.",
  "University of Kelaniya": "The University of Kelaniya is a major state university in Sri Lanka. Established in 1959, it offers undergraduate and postgraduate programs in arts, science, commerce, management, social sciences, and humanities.",
  "University of Sri Jayewardenepura": "The University of Sri Jayewardenepura is a public university in Sri Lanka. Established in 1958 as Vidyodaya University, it offers undergraduate and postgraduate programs in management, commerce, humanities, science, and technology.",
  "University of Ruhuna": "The University of Ruhuna is a public university located in the Matara district of Sri Lanka. Established in 1978, it offers undergraduate and postgraduate programs in agriculture, fisheries, management, humanities, and social sciences.",
  "University of Jaffna": "The University of Jaffna is a public university in the city of Jaffna in northern Sri Lanka. Established in 1974, it offers undergraduate and postgraduate programs in arts, science, medicine, engineering, and agriculture.",
  "Eastern University, Sri Lanka": "Eastern University, Sri Lanka is a public university located in Vantharumoolai, Eastern Province, Sri Lanka. Established in 1986, it offers undergraduate and postgraduate programs in arts, science, management, and technology.",
  "South Eastern University of Sri Lanka": "The South Eastern University of Sri Lanka is a public university in Oluvil in Sri Lanka. Established in 1995, it offers undergraduate and postgraduate programs in arts, science, management, and technology.",
  "Rajarata University of Sri Lanka": "The Rajarata University of Sri Lanka is a public university located in Mihintale, Sri Lanka. Established in 1996, it offers undergraduate and postgraduate programs in agriculture, allied health sciences, management, social sciences, and humanities.",
  "Sabaragamuwa University of Sri Lanka": "The Sabaragamuwa University of Sri Lanka is a public university located in Belihuloya, Balangoda, Sri Lanka. Established in 1991, it offers undergraduate and postgraduate programs in arts, science, management, and social sciences.",
  "Wayamba University of Sri Lanka": "The Wayamba University of Sri Lanka is a state university in Sri Lanka. Established in 1999, it offers undergraduate and postgraduate programs in agriculture, management, technology, and social sciences.",
  "Uva Wellassa University": "The Uva Wellassa University is a public university in Badulla, Sri Lanka. Established in 2005, it specializes in agricultural sciences and offers undergraduate and postgraduate programs in agriculture, agribusiness management, and technology.",
  "University of the Visual & Performing Arts": "The University of the Visual & Performing Arts is a public university located in Colombo, Sri Lanka. Established in 2005, it offers undergraduate and postgraduate programs in visual and performing arts, design, and theatre and drama.",
  "Open University of Sri Lanka": "The Open University of Sri Lanka is a public university in Sri Lanka. Established in 1980, it offers distance education programs in various fields including arts, science, management, engineering, and law.",
  "Sri Lanka Institute of Information Technology": "The Sri Lanka Institute of Information Technology is a private degree awarding institute specializing in computer science. Established in 1999, it offers undergraduate and postgraduate programs in information technology, computer science, and engineering.",
  "University of Vocational Technology": "The University of Vocational Technology is a vocational university in Sri Lanka. Established in 2008, it offers undergraduate and postgraduate programs in vocational education and training, focusing on technical and vocational subjects.",
  "National Institute of Business Management": "The National Institute of Business Management is a government-owned institute in Sri Lanka. Established in 1996, it offers undergraduate and postgraduate programs in business administration, management, marketing, and finance.",
  "University of Colombo School of Computing": "The University of Colombo School of Computing is a public academic and research institution in Colombo, Sri Lanka. Established in 2002, it offers undergraduate and postgraduate programs in computing, information technology, and software engineering.",
  "General Sir John Kotelawala Defence University": "The General Sir John Kotelawala Defence University is a public university in Sri Lanka specializing in providing higher education in military studies. Established in 1980, it offers undergraduate and postgraduate programs in defence studies, management, engineering, and social sciences.",
  "Arthur C Clarke Institute for Modern Technologies": "The Arthur C Clarke Institute for Modern Technologies is a public research institute in Sri Lanka. Established in 1984, it focuses on advanced research and development in modern technologies including space science, information technology, and biotechnology."
};

export default function UniversityCard({ name, url }) {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const description = universityDescriptions[name];

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <Card
      sx={{
        border: "2px solid #e0e0e0",
        maxWidth: 600,
        width: "100%",
        margin: "16px auto",
        borderRadius: "8px",
        boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <CardHeader
        titleTypographyProps={{
          variant: "h6",
          style: { fontWeight: "bold" },
        }}
        title={name}
        subheader={
          <IconButton
            onClick={handleExpandClick}
            aria-expanded={expanded}
            aria-label="show more"
            sx={{
              color: "#50727B",
              transition: "transform 0.3s",
              transform: expanded ? "rotate(90deg)" : "rotate(0deg)",
            }}
          >
            <ArrowForwardIcon />
          </IconButton>
        }
        sx={{
          borderBottom: "1px solid #e0e0e0",
        }}
      />
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <Box p={2} sx={{ fontSize: "0.9rem", color: "#333" }}>
          {description ? description : "Description not available"}
        </Box>
      </Collapse>
      <Link to={url} style={{ textDecoration: "none" }}>
        <IconButton
          sx={{
            position: "absolute",
            bottom: "8px",
            right: "8px",
            bgcolor: "#50727B",
            color: "#FFFFFF",
            "&:hover": {
              bgcolor: "#2A487E",
            },
          }}
        >
          <ArrowForwardIcon />
        </IconButton>
      </Link>
    </Card>
  );
}
