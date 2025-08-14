import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Typography, Box, Tooltip, IconButton, TextField, Button } from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import React from 'react';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

interface PasswordEntry {
  _id: string;
  websiteUrl: string;
  userName: string;
  password: string;
}

const emptyForm = {
  userName: '',
  password: '',
};

function DataTable() {
  const [open, setOpen] = React.useState(false);
  const [rows, setRows] = useState<PasswordEntry[]>([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClickOpen = (row: PasswordEntry) => {
    if (!row._id) {
      console.error("Row has no _id:", row);
      return;
    }
    setEditId(row._id);
    setFormData({
      userName: row.userName || '',
      password: '', 
    });
    setOpen(true);
  };

  const handleClose = () => {
    setFormData(emptyForm);
    setEditId(null);
    setOpen(false);
  };

  const fetchPasswords = async () => {
    try {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        alert('Please login again');
        navigate('/login');
        return;
      }

      const res = await axios.get('http://localhost:3000/passwords', {
        headers: { Authorization: `Bearer ${token}` },
      });

      const payload = res.data?.payload || res.data;
      if (Array.isArray(payload)) {
        setRows(payload.map((item: any) => ({
          _id: item._id || item.id, 
          websiteUrl: item.websiteUrl,
          userName: item.userName,
          password: item.password,
        })));
      } else {
        setRows([]);
      }
    } catch (error) {
      console.error('Error fetching passwords', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!editId) {
      console.error('No ID provided for edit');
      alert('Unable to update: missing record ID.');
      return;
    }

    try {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        alert('Please login again');
        navigate('/login');
        return;
      }

      const res = await axios.patch(
        `http://localhost:3000/passwords/${editId}`,
        { userName: formData.userName, password: formData.password },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data?.success) {
        alert('Password updated successfully');
        await fetchPasswords();
        handleClose();
      } else {
        alert(res.data?.message || 'Update failed');
      }
    } catch (error) {
      console.error('Error in editing the password!', error);
    }
  };

  useEffect(() => {
    fetchPasswords();
  }, []);

  async function handleDelete(id:string){
    try{
      const token = localStorage.getItem('accessToken');
      if (!token) {
        alert('Please login again');
        navigate('/login');
        return;
      }

      const res = await axios.delete(`http://localhost:3000/passwords/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if(res.data.success){
        alert(res.data.message);
        fetchPasswords();
      }
      else{
        alert("Not able to delete password");
      }
    }
    catch(error){
      throw new Error("There's some error in deleting");
    }
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa',
        mt: 4,
        px: 2,
        minHeight: 'calc(100vh - 140px)',
      }}
    >
      <Paper
        elevation={3}
        sx={{
          borderRadius: 3,
          padding: 3,
          width: '100%',
          maxWidth: 800,
          backgroundColor: '#ffffff',
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 600,
            mb: 2,
            textAlign: 'center',
          }}
        >
          Saved Passwords
        </Typography>

        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="customized table">
            <TableHead>
              <TableRow>
                <StyledTableCell align="left">Website URL</StyledTableCell>
                <StyledTableCell align="left">Username</StyledTableCell>
                <StyledTableCell align="left">Password</StyledTableCell>
                <StyledTableCell align="center">Actions</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.length > 0 ? (
                rows.map((row) => (
                  <StyledTableRow key={row._id}>
                    <StyledTableCell align="left">{row.websiteUrl}</StyledTableCell>
                    <StyledTableCell align="left">{row.userName}</StyledTableCell>
                    <StyledTableCell align="left">{row.password}</StyledTableCell>
                    <StyledTableCell align="center">
                      <Tooltip title="Edit">
                        <IconButton onClick={() => handleClickOpen(row)} color="primary">
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton onClick={()=>handleDelete(row._id)} color="error">
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </StyledTableCell>
                  </StyledTableRow>
                ))
              ) : (
                <StyledTableRow>
                  <StyledTableCell colSpan={4} align="center">
                    No passwords found.
                  </StyledTableCell>
                </StyledTableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>Edit Fields</DialogTitle>
          <DialogContent>
            <form id="subscription-form" onSubmit={handleSubmit}>
              <TextField
                label="Username"
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                variant="outlined"
                fullWidth
                sx={{ marginBottom: '10px' }}
              />
              <TextField
                label="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                type="password"
                variant="outlined"
                fullWidth
              />
            </form>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" form="subscription-form" variant="contained">
              Submit
            </Button>
          </DialogActions>
        </Dialog>
      </Paper>
    </Box>
  );
}

export default DataTable;
