import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  IconButton,
  TablePagination,
  CircularProgress,
  Alert
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import { getRejectedJobsByHR } from "../../../src/services/job"; // Adjust import path

const RejectJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Modal state
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedJobWithDetails, setSelectedJobWithDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load actual data on component mount
  useEffect(() => {
    fetchRejectedJobs();
  }, []);

  const fetchRejectedJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Call the actual API function
      const response = await getRejectedJobsByHR();
      
      if (response && response.jobs) {
        setJobs(response.jobs);
      } else {
        setJobs([]);
      }
      setLoading(false);
      
    } catch (err) {
      console.error('Failed to fetch rejected jobs:', err);
      setError(err.message || 'Failed to fetch rejected jobs');
      setJobs([]);
      setLoading(false);
    }
  };

  const handleView = async (job) => {
    setDetailsLoading(true);
    setError(null);
    
    try {
      // For now, using the job data we already have
      // You might want to create another API function to fetch detailed job info
      const jobWithDetails = {
        ...job,
        location: "Not specified", // Add default values since API doesn't provide these
        type: "Not specified",
        steps: [
          { name: "Screening", status: "Completed" },
          { name: "Technical Interview", status: "Completed" },
          { name: "Final Review", status: "Rejected" }
        ],
        requirements: "Details not available",
        description: job.title // Using title as fallback description
      };
      
      setSelectedJobWithDetails(jobWithDetails);
      setDetailsLoading(false);
      setDetailsModalOpen(true);
    } catch (err) {
      console.error('Failed to fetch job details:', err);
      setError(err.message || 'Failed to fetch job details');
      setSelectedJobWithDetails(job);
      setDetailsLoading(false);
      setDetailsModalOpen(true);
    }
  };

  const handleReconsider = (id) => {
    console.log("Reconsidering job:", id);
    // In a real app, this would call an API to reconsider the job
    alert(`Job ${id} has been sent for reconsideration!`);
  };

  const handleDelete = (id) => {
    console.log("Deleting job:", id);
    // Remove the job from the local state
    setJobs(jobs.filter((job) => job.jobToken !== id));
    alert(`Job ${id} has been deleted!`);
  };

  // Handle pagination
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Calculate the jobs to display based on pagination
  const displayedJobs = jobs.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box className="space-y-6">
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        
        <Paper elevation={2}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "primary.main" }}>
                  <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                    Job Title
                  </TableCell>
                  <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                    Department
                  </TableCell>
                  <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                    Status
                  </TableCell>
                  <TableCell sx={{ color: "white", fontWeight: "bold" }} align="center">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {jobs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} align="center" sx={{ py: 3 }}>
                      <Typography variant="body1" color="textSecondary">
                        {error ? 'Error loading jobs' : 'No rejected jobs available'}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  displayedJobs.map((job) => (
                    <TableRow key={job.jobToken} hover>
                      <TableCell>{job.title}</TableCell>
                      <TableCell>{job.departmentName}</TableCell>
                      <TableCell>{job.statusName}</TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                          <IconButton
                            color="primary"
                            size="small"
                            onClick={() => handleView(job)}
                            disabled={detailsLoading}
                          >
                            <VisibilityIcon />
                          </IconButton>
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            onClick={() => handleReconsider(job.jobToken)}
                          >
                            Reconsider
                          </Button>
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleDelete(job.jobToken)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
          
          {/* Only show pagination if there are jobs */}
          {jobs.length > 0 && (
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={jobs.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{
                borderTop: "1px solid",
                borderColor: "divider",
              }}
            />
          )}
        </Paper>
      </Box>

      {/* Job Details Modal */}
      {selectedJobWithDetails && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: detailsModalOpen ? 'flex' : 'none',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1300
          }}
          onClick={() => {
            setDetailsModalOpen(false);
            setSelectedJobWithDetails(null);
            setError(null);
          }}
        >
          <Paper 
            elevation={24}
            sx={{ 
              width: '80%', 
              maxWidth: '800px', 
              maxHeight: '80vh', 
              overflow: 'auto',
              p: 3 
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {detailsLoading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
                <CircularProgress />
              </Box>
            ) : (
              <Box>
                <Typography variant="h5" gutterBottom>
                  {selectedJobWithDetails.title}
                </Typography>
                
                <Box sx={{ my: 2 }}>
                  <Typography variant="body1" gutterBottom>
                    <strong>Department:</strong> {selectedJobWithDetails.departmentName}
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    <strong>Location:</strong> {selectedJobWithDetails.location || "Not specified"}
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    <strong>Type:</strong> {selectedJobWithDetails.type || "Not specified"}
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    <strong>Status:</strong> {selectedJobWithDetails.statusName}
                  </Typography>
                </Box>
                
                <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                  Job Description
                </Typography>
                <Typography variant="body1" paragraph>
                  {selectedJobWithDetails.description}
                </Typography>
                
                {selectedJobWithDetails.requirements && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Requirements
                    </Typography>
                    <Typography variant="body1" paragraph>
                      {selectedJobWithDetails.requirements}
                    </Typography>
                  </>
                )}
                
                {selectedJobWithDetails.steps && selectedJobWithDetails.steps.length > 0 && (
                  <>
                    <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                      Hiring Process
                    </Typography>
                    {selectedJobWithDetails.steps.map((step, index) => (
                      <Typography key={index} variant="body1" gutterBottom>
                        <strong>{step.name}:</strong> {step.status}
                      </Typography>
                    ))}
                  </>
                )}
                
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                  <Button 
                    variant="contained" 
                    onClick={() => {
                      setDetailsModalOpen(false);
                      setSelectedJobWithDetails(null);
                    }}
                  >
                    Close
                  </Button>
                </Box>
              </Box>
            )}
          </Paper>
        </Box>
      )}
    </Container>
  );
};

export default RejectJobs;