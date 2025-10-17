import React, { useState } from 'react';
import MainCard from 'components/MainCard';
import { List, ListItemButton, ListItemAvatar, Avatar, ListItemText, ListItemSecondaryAction, Stack, Typography } from '@mui/material';
import GiftOutlined from '@ant-design/icons/GiftOutlined';
import MessageOutlined from '@ant-design/icons/MessageOutlined';
import SettingOutlined from '@ant-design/icons/SettingOutlined';
import TablePagination from '@mui/material/TablePagination';
import { ReadOutlined } from '@ant-design/icons';

// avatar style
const avatarSX = {
  width: 36,
  height: 36,
  fontSize: '1rem'
};

// action style
const actionSX = {
  mt: 0.75,
  ml: 1,
  top: 'auto',
  right: 'auto',
  alignSelf: 'flex-start',
  transform: 'none'
};

const OrderList = ({ data }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const pagedData = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <MainCard sx={{ mt: 2 }} content={false}>
      <List
        component="nav"
        sx={{
          px: 0,
          py: 0,
          '& .MuiListItemButton-root': {
            py: 1.5,
            '& .MuiAvatar-root': avatarSX,
            '& .MuiListItemSecondaryAction-root': { ...actionSX, position: 'relative' }
          }
        }}
      >
        {pagedData.map((data, index) => (
          <ListItemButton divider={index < pagedData.length - 1} key={data.streamId}>
            <ListItemAvatar>
              <Avatar
                sx={{
                  color: index % 3 === 0 ? 'success.main' : index % 3 === 1 ? 'primary.main' : 'error.main',
                  bgcolor: index % 3 === 0 ? 'success.lighter' : index % 3 === 1 ? 'primary.lighter' : 'error.lighter'
                }}
              >
                <ReadOutlined />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary={<Typography variant="subtitle1">{data.streamName}</Typography>} />
          </ListItemButton>
        ))}
      </List>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={data.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </MainCard>
  );
};

export default OrderList;
