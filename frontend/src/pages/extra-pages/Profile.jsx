import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import Nav from 'components/Nav';
import backgroundImage from 'assets/weeee.jpg';


const ProfileComponent = () => {
  const [user, setUser] = useState(null);
  const [updatedUser, setUpdatedUser] = useState({});
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserProfile = async () => {
      const userEmail = localStorage.getItem("userEmail");
      if (userEmail) {
        try {
          const response = await axios.get(
            `http://localhost:9292/api/users/${userEmail}`
          );
          setUser(response.data);
          setUpdatedUser(response.data);
        } catch (error) {
          console.error("Failed to retrieve user details:", error);
        }
      }
    };

    fetchUserProfile();
  }, []);

  const handleInputChange = (e) => {
    setUpdatedUser({
      ...updatedUser,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdateUser = async () => {
    const userEmail = localStorage.getItem("userEmail");
    try {
      const response = await axios.put(
        `http://localhost:9292/api/users/${userEmail}`,
        updatedUser
      );
      setUser(response.data);
      setIsEditMode(false);
      console.log("User updated successfully");
    } catch (error) {
      console.error("Failed to update user:", error);
    }
  };

  const handleDeleteUser = async () => {
    const userEmail = localStorage.getItem("userEmail");
    try {
      await axios.delete(`http://localhost:9292/api/users/${userEmail}`);
      localStorage.removeItem("userEmail");
      navigate("/");
      console.log("User deleted successfully");
    } catch (error) {
      console.error("Failed to delete user:", error);
    }
  };

  const handleOpenDeleteDialog = () => {
    setOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setOpenDeleteDialog(false);
  };

  return (
    <>
    <Nav />

    <div
  style={{
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundImage: `linear-gradient(rgba(255,255,255,0.5), rgba(255,255,255,0.5)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    zIndex: -1
  }}
>

    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      marginTop={15}
    >
      {user ? (
        <Card style={{ maxWidth: 600, width: "100%" }}>
          <CardContent>
            <Box display="flex" flexDirection="column">
              <Typography variant="h4" gutterBottom>
                User Profile
              </Typography>
              <Box mb={2}>
                <TextField
                  label="First Name"
                  fullWidth
                  value={isEditMode ? updatedUser.firstName : user.firstName}
                  onChange={handleInputChange}
                  name="firstName"
                  disabled={!isEditMode}
                />
              </Box>
              <Box mb={2}>
                <TextField
                  label="Last Name"
                  fullWidth
                  value={isEditMode ? updatedUser.lastName : user.lastName}
                  onChange={handleInputChange}
                  name="lastName"
                  disabled={!isEditMode}
                />
              </Box>
              <Box mb={2}>
                <TextField
                  label="Email"
                  fullWidth
                  value={user.email}
                  disabled
                />
              </Box>
              <Box mb={2}>
                <TextField
                  label="Birthday"
                  fullWidth
                  value={isEditMode ? updatedUser.birthday : user.birthday}
                  onChange={handleInputChange}
                  name="birthday"
                  disabled={!isEditMode}
                />
              </Box>
              <Box mb={2}>
                <TextField
                  label="Gender"
                  value={isEditMode ? updatedUser.gender : user.gender}
                  fullWidth
                  onChange={handleInputChange}
                  name="gender"
                  disabled={!isEditMode}
                />
              </Box>
              <Box mb={2}>
                <TextField
                  label="Address"
                  value={isEditMode ? updatedUser.address : user.address}
                  onChange={handleInputChange}
                  fullWidth
                  name="address"
                  disabled={!isEditMode}
                />
              </Box>

              <Box display="flex" justifyContent="center">
                {!isEditMode && (
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => setIsEditMode(true)}
                    style={{ marginRight: 10 }}
                  >
                    Edit
                  </Button>
                )}
                {isEditMode && (
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleUpdateUser}
                    style={{ marginRight: 10 }}
                  >
                    Save
                  </Button>
                )}
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={handleOpenDeleteDialog}
                >
                  Delete Account
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      ) : (
        <Typography variant="h5">Loading...</Typography>
      )}

      <Dialog
        open={openDeleteDialog}
        onClose={handleCloseDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Delete Account</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to delete your account? This action is
            irreversible.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDeleteDialog} color="primary">
            Cancel
          </Button>
          <Button onClick={handleDeleteUser} color="secondary" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
    </div>
    </>
  );
};

export default ProfileComponent;