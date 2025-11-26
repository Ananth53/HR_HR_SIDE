import React, { useState } from "react";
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
import UnpublishIcon from "@mui/icons-material/Unpublished";
import JobDetailsModal from "./JobDetailsModal"; // Adjust the import path as needed

const PublishedJobs = () => {
  // Mock data for published jobs
  const [jobs, setJobs] = useState([
    {
      id: 1,
      jobToken: "JOB001",
      title: "Senior Frontend Developer",
      departmentName: "Engineering",
      statusName: "Published",
      publishedDate: "2024-01-15",
      description: "We are looking for a skilled Senior Frontend Developer...",
      requirements: "5+ years of experience in React, TypeScript..."
    },
    {
      id: 2,
      jobToken: "JOB002",
      title: "Product Manager",
      departmentName: "Product",
      statusName: "Published",
      publishedDate: "2024-01-10",
      description: "Join our product team as a Product Manager...",
      requirements: "3+ years of product management experience..."
    },
    {
      id: 3,
      jobToken: "JOB003",
      title: "UX Designer",
      departmentName: "Design",
      statusName: "Published",
      publishedDate: "2024-01-08",
      description: "Create amazing user experiences for our products...",
      requirements: "4+ years of UX design experience..."
    },
    {
      id: 4,
      jobToken: "JOB004",
      title: "Backend Engineer",
      departmentName: "Engineering",
      statusName: "Published",
      publishedDate: "2024-01-05",
      description: "Build scalable backend systems...",
      requirements: "5+ years of Node.js experience..."
    },
    {
      id: 5,
      jobToken: "JOB005",
      title: "Data Scientist",
      departmentName: "Data Science",
      statusName: "Published",
      publishedDate: "2024-01-03",
      description: "Work with large datasets and machine learning...",
      requirements: "PhD in Computer Science or related field..."
    }
  ]);

  const [loading, setLoading] = useState(false);
  
  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Modal state
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedJobWithDetails, setSelectedJobWithDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Snackbar state for notifications
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  const handleView = async (job) => {
    setDetailsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      // For demo, use the job data directly since we have mock data
      const jobWithSteps = {
        ...job,
        steps: [
          { stepName: "Application Review", status: "Completed", completedDate: "2024-01-01" },
          { stepName: "Technical Interview", status: "Completed", completedDate: "2024-01-05" },
          { stepName: "HR Interview", status: "Completed", completedDate: "2024-01-08" },
          { stepName: "Final Approval", status: "Completed", completedDate: "2024-01-10" }
        ]
      };
      setSelectedJobWithDetails(jobWithSteps);
      setDetailsLoading(false);
      setDetailsModalOpen(true);
    }, 500);
  };

  const handleUnpublish = async (job) => {
    try {
      // Simulate API call
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update job status locally
      setJobs(jobs.map(j => 
        j.jobToken === job.jobToken 
          ? { ...j, statusName: "Unpublished" }
          : j
      ));
      
      setSnackbar({
        open: true,
        message: "Job unpublished successfully!",
        severity: "success"
      });
      
      // Remove unpublished job from the list after a delay
      setTimeout(() => {
        setJobs(jobs.filter(j => j.jobToken !== job.jobToken));
      }, 1000);
      
    } catch (err) {
      setSnackbar({
        open: true,
        message: "Failed to unpublish job",
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (job) => {
    try {
      // Simulate API call
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Remove job from local state
      setJobs(jobs.filter(j => j.jobToken !== job.jobToken));
      
      setSnackbar({
        open: true,
        message: "Job deleted successfully!",
        severity: "success"
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: "Failed to delete job",
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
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

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box className="space-y-6">
        {/* <Typography variant="h5" gutterBottom>
          Published Jobs
        </Typography>
         */}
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
                  <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                    Published Date
                  </TableCell>
                  <TableCell sx={{ color: "white", fontWeight: "bold" }} align="center">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {jobs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                      <Typography variant="body1" color="textSecondary">
                        No published jobs available
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  displayedJobs.map((job) => (
                    <TableRow key={job.jobToken || job.id} hover>
                      <TableCell>{job.title}</TableCell>
                      <TableCell>{job.departmentName}</TableCell>
                      <TableCell>
                        <Box 
                          sx={{ 
                            display: 'inline-block',
                            px: 1,
                            py: 0.5,
                            borderRadius: 1,
                            backgroundColor: 'success.light',
                            color: 'white',
                            fontSize: '0.75rem',
                            fontWeight: 'bold'
                          }}
                        >
                          {job.statusName}
                        </Box>
                      </TableCell>
                      <TableCell>
                        {job.publishedDate ? new Date(job.publishedDate).toLocaleDateString() : 'N/A'}
                      </TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                          <IconButton
                            color="primary"
                            size="small"
                            onClick={() => handleView(job)}
                            disabled={detailsLoading || loading}
                          >
                            <VisibilityIcon />
                          </IconButton>
                          {/* <Button
                            variant="contained"
                            color="warning"
                            size="small"
                            startIcon={<UnpublishIcon />}
                            onClick={() => handleUnpublish(job)}
                            disabled={loading}
                          >
                            Unpublish
                          </Button> */}
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleDelete(job)}
                            disabled={loading}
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
          loading={detailsLoading}
        />
      )}

      {/* Loading overlay */}
      {loading && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999
          }}
        >
          <CircularProgress sx={{ color: 'white' }} />
        </Box>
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

export default PublishedJobs;