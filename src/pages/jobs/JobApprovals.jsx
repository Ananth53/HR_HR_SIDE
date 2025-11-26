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
  Alert,
  Snackbar
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import JobDetailsModal from "./JobDetailsModal"; // Adjust the import path as needed
import { getJobStepsDetails } from "../../services/job"; // Adjust the import path as needed
import { getApprovedJobsByHR } from "../../services/job"; // Import your function
import { publishJob } from "../../services/job"; // Import the publishJob function

const JobApprovals = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Modal state
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedJobWithDetails, setSelectedJobWithDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Snackbar state for notifications
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  // Fetch approved jobs on component mount
  useEffect(() => {
    fetchApprovedJobs();
  }, []);

  const fetchApprovedJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getApprovedJobsByHR();
      
      if (response && response.jobs) {
        setJobs(response.jobs);
      } else {
        setJobs([]);
      }
    } catch (err) {
      console.error('Failed to fetch approved jobs:', err);
      setError(err.message || 'Failed to fetch approved jobs');
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (job) => {
    setSelectedJob(job);
    setDetailsLoading(true);
    setError(null);
    
    try {
      // Call getJobStepsDetails API to fetch detailed job information
      const jobToken = job.jobToken || job.id;
      const jobDetailsResponse = await getJobStepsDetails(jobToken);
      
      if (jobDetailsResponse && jobDetailsResponse.job) {
        // Merge the basic job data with the detailed response
        const mergedJobData = {
          ...job,
          ...jobDetailsResponse.job,
          steps: jobDetailsResponse.job.steps || []
        };
        setSelectedJobWithDetails(mergedJobData);
      } else {
        // If API fails, use the basic job data
        setSelectedJobWithDetails(job);
      }
    } catch (err) {
      console.error('Failed to fetch job details:', err);
      setError(err.message || 'Failed to fetch job details');
      // If API fails, use the basic job data
      setSelectedJobWithDetails(job);
    } finally {
      setDetailsLoading(false);
      setDetailsModalOpen(true);
    }
  };

const handlePublish = async (job) => {
  try {
    setError(null);

    const employeeToken = localStorage.getItem("employeeToken"); // <-- real source

    const result = await publishJob({
      jobToken: job.jobToken || job.id,
      employeeToken
    });

    if (result) {
      setSnackbar({
        open: true,
        message: "Job published successfully!",
        severity: "success"
      });
      fetchApprovedJobs();
    } else {
      throw new Error("Failed to publish job");
    }
  } catch (err) {
    console.error("Failed to publish job:", err);
    setSnackbar({
      open: true,
      message: err.message || "Failed to publish job",
      severity: "error"
    });
  }
};


  const handleDelete = (id) => {
    console.log("Deleting job:", id);
    setJobs(jobs.filter((job) => job.id !== id));
  };

  // Handle pagination
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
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
        <Typography variant="h5" gutterBottom>
          Approved Jobs
        </Typography>
        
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
                        {error ? 'Error loading jobs' : 'No approved jobs available'}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  displayedJobs.map((job) => (
                    <TableRow key={job.jobToken || job.id} hover>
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
                            color="success"
                            size="small"
                            onClick={() => handlePublish(job)}
                          >
                            Publish
                          </Button>
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleDelete(job.jobToken || job.id)}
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

      {selectedJobWithDetails && (
        <JobDetailsModal
          open={detailsModalOpen}
          onClose={() => {
            setDetailsModalOpen(false);
            setSelectedJobWithDetails(null);
            setError(null);
          }}
          job={selectedJobWithDetails}
        />
      )}

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default JobApprovals;