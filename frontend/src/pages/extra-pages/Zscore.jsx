import * as React from 'react';
import { Link } from 'react-router-dom';
import Input from '@mui/material/Input';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';
import { Button, CardActions, FormControl, InputLabel, Select, MenuItem, Autocomplete, TextField } from '@mui/material';

import backgroundImage from 'assets/weeee.jpg';
import axios from 'axios';
import { API_URL } from 'constants/urls';
import Nav from 'components/Nav';

export default function MultiActionAreaCard() {
  const [streams, setStreams] = React.useState([]);
  const [districts, setDistricts] = React.useState([]);

  const [selectedDistrict, setSelectedDistrict] = React.useState(null);
  const [selectedStream, setSelectedStream] = React.useState(null);
  const [zscore, setZscore] = React.useState('');

  const navigate = useNavigate();

  const [filteredUniversities, setFilteredUniversities] = React.useState([]);

  const handleSearch = async () => {
    if (selectedStream.streamName && selectedDistrict.districtName && zscore) {
      try {
        const response = await axios.get(`${API_URL}/filtereduniversities`, {
          params: {
            stream_name: selectedStream.streamName,
            district_name: selectedDistrict.districtName,
            z_score: zscore
          }
        });
        setFilteredUniversities(response.data);
        navigate('/unis', {
          state: { filteredUniversities: response.data }
        });
      } catch (error) {
        console.error('Failed to fetch filtered universities', error);
      }
    }
  };

  const fetchStreams = async () => {
    try {
      const response = await axios.get(`${API_URL}/stream`);
      setStreams(response.data);
    } catch (error) {
      console.error('Failed to fetch streams', error);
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

  React.useEffect(() => {
    fetchStreams();
    fetchDistricts();
  }, []);

  return (
    <>
      <Nav />
      <div style={{ display: 'flex' }}>
        {/* Sidebar */}

        {/* Main Content */}
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            opacity: 0.7,
            zIndex: -1
          }}
        >
          <div
            style={{
              flex: 1,
              padding: '10px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%'
            }}
          >
            <div style={{ padding: '400px' }}>
              <Card
                sx={{
                  boxShadow: 20,
                  marginTop: 8,
                  backgroundColor: '#F5F7F8',
                  padding: '20px',
                  borderRadius: '10px'
                }}
              >
                <CardContent>
                  <Typography component="h1" variant="h5" style={{ marginBottom: '20px', fontWeight: 'bold' }}>
                    Find a university
                  </Typography>
                  <TextField
                    label="Z Score"
                    variant="outlined"
                    type="number"
                    step="any"
                    style={{ width: '100%', marginBottom: '20px' }}
                    value={zscore}
                    onChange={(event) => {
                      setZscore(parseFloat(event.target.value));
                    }}
                    inputProps={{
                      max: 4
                    }}
                  />
                  <FormControl variant="filled" sx={{ minWidth: 120, width: '100%' }}>
                    <Autocomplete
                      id="stream-autocomplete"
                      options={streams}
                      style={{ marginBottom: '20px' }}
                      getOptionLabel={(option) => option.streamName}
                      value={selectedStream}
                      onChange={(event, newValue) => {
                        setSelectedStream(newValue);
                      }}
                      renderInput={(params) => <TextField {...params} label="Stream" variant="outlined" />}
                    />
                    <Autocomplete
                      id="district-autocomplete"
                      options={districts}
                      getOptionLabel={(option) => option.districtName}
                      value={selectedDistrict}
                      onChange={(event, newValue) => {
                        console.log(newValue);
                        setSelectedDistrict(newValue);
                      }}
                      renderInput={(params) => <TextField {...params} label="District" variant="outlined" />}
                    />
                  </FormControl>
                </CardContent>
                <CardActions>
                  <Button size="small" color="primary" onClick={handleSearch}>
                    Search
                  </Button>
                </CardActions>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
