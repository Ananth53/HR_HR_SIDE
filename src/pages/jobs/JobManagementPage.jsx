// // File 1: JobManagementPage.jsx
// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Button,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   Typography,
//   IconButton,
//   Chip,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   InputAdornment
// } from '@mui/material';
// import {
//   Search,
//   Visibility,
//   Delete,
//   Add
// } from '@mui/icons-material';
// import { useTheme } from '@mui/material/styles';
// import JobCreationModal from './JobCreationModal';
// import JobDetailsModal from './JobDetailsModal';
// import { getDepartments } from '../../services/department'; // Import the API function

// const JobManagementPage = () => {
//   const theme = useTheme();
//   const [jobs, setJobs] = useState([]);
//   const [departments, setDepartments] = useState([]); // State for departments
//   const [searchTerm, setSearchTerm] = useState('');
//   const [createModalOpen, setCreateModalOpen] = useState(false);
//   const [detailsModalOpen, setDetailsModalOpen] = useState(false);
//   const [selectedJob, setSelectedJob] = useState(null);
//   const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
//   const [jobToDelete, setJobToDelete] = useState(null);
//   const [loading, setLoading] = useState(false); // Loading state for departments

//   // Fetch departments on component mount
//   useEffect(() => {
//     const fetchDepartments = async () => {
//       setLoading(true);
//       try {
//         // Replace 'adminToken' with your actual token retrieval logic
//         const adminToken = localStorage.getItem('adminToken') || 'your-admin-token';
//         const departmentsData = await getDepartments(adminToken);
        
//         if (departmentsData) {
//           setDepartments(departmentsData);
//         }
//       } catch (error) {
//         console.error('Failed to fetch departments:', error);
//         // Handle error (e.g., show notification to user)
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDepartments();
//   }, []);

//   const handleCreateJob = (newJob) => {
//     const jobWithId = {
//       ...newJob,
//       id: Date.now().toString(),
//       status: 'Draft',
//       createdAt: new Date().toISOString()
//     };
//     setJobs([...jobs, jobWithId]);
//     setCreateModalOpen(false);
//   };

//   const handleViewJob = (job) => {
//     setSelectedJob(job);
//     setDetailsModalOpen(true);
//   };

//   const handleDeleteJob = (job) => {
//     setJobToDelete(job);
//     setDeleteConfirmOpen(true);
//   };

//   const confirmDelete = () => {
//     setJobs(jobs.filter(job => job.id !== jobToDelete.id));
//     setDeleteConfirmOpen(false);
//     setJobToDelete(null);
//   };

//   const filteredJobs = jobs.filter(job =>
//     job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     job.department.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <Box sx={{ p: 3 }}>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//         <TextField
//           placeholder="Search jobs..."
//           variant="outlined"
//           size="small"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <Search />
//               </InputAdornment>
//             ),
//           }}
//         />
//         <Button
//           variant="contained"
//           startIcon={<Add />}
//           onClick={() => setCreateModalOpen(true)}
//         >
//           Create Job
//         </Button>
//       </Box>

//       {jobs.length === 0 ? (
//         <Box sx={{ 
//           display: 'flex', 
//           flexDirection: 'column', 
//           alignItems: 'center', 
//           justifyContent: 'center', 
//           height: '60vh',
//           textAlign: 'center'
//         }}>
//           <Box sx={{ fontSize: 80, color: 'primary.main', mb: 2 }}>
//             💼
//           </Box>
//           <Typography variant="h6" gutterBottom>
//             No jobs created yet
//           </Typography>
//           <Typography variant="body2" color="textSecondary" gutterBottom>
//             Get started by creating your first job posting
//           </Typography>
//           <Button
//             variant="contained"
//             startIcon={<Add />}
//             onClick={() => setCreateModalOpen(true)}
//             sx={{ mt: 2 }}
//           >
//             Create Job
//           </Button>
//         </Box>
//       ) : (
//         <TableContainer component={Paper}>
//           <Table>
//             <TableHead sx={{ bgcolor: theme.palette.primary.main }}>
//               <TableRow>
//                 <TableCell sx={{ color: 'white' }}>Job Title</TableCell>
//                 <TableCell sx={{ color: 'white' }}>Department</TableCell>
//                 <TableCell sx={{ color: 'white' }}>Workflow</TableCell>
//                 <TableCell sx={{ color: 'white' }}>Status</TableCell>
//                 <TableCell sx={{ color: 'white' }}>Actions</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {filteredJobs.map((job) => (
//                 <TableRow key={job.id}>
//                   <TableCell>{job.title}</TableCell>
//                   <TableCell>{job.department}</TableCell>
//                   <TableCell>{job.workflow}</TableCell>
//                   <TableCell>
//                     <Chip 
//                       label={job.status} 
//                       color={
//                         job.status === 'Published' ? 'success' : 
//                         job.status === 'Draft' ? 'default' : 'warning'
//                       } 
//                       size="small" 
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <IconButton onClick={() => handleViewJob(job)}>
//                       <Visibility />
//                     </IconButton>
//                     <IconButton onClick={() => handleDeleteJob(job)}>
//                       <Delete />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}

//       <JobCreationModal
//         open={createModalOpen}
//         onClose={() => setCreateModalOpen(false)}
//         onCreateJob={handleCreateJob}
//         departments={departments} // Pass departments to modal
//         loading={loading} // Pass loading state to modal
//       />

//       {selectedJob && (
//         <JobDetailsModal
//           open={detailsModalOpen}
//           onClose={() => setDetailsModalOpen(false)}
//           job={selectedJob}
//         />
//       )}

//       <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
//         <DialogTitle>Confirm Delete</DialogTitle>
//         <DialogContent>
//           Are you sure you want to delete the job "{jobToDelete?.title}"?
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>
//           <Button onClick={confirmDelete} color="error">
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default JobManagementPage;


// File 1: JobManagementPage.jsx
import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  CircularProgress,
  Alert
} from '@mui/material';
import {
  Search,
  Visibility,
  Delete,
  Add,
  Refresh
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import JobCreationModal from './JobCreationModal';
import JobDetailsModal from './JobDetailsModal';
import { getDepartments } from '../../services/department';
import { getAllJobsByHR } from '../../services/job';
import { getJobStepsDetails } from '../../services/job'; // Import the getJobStepsDetails function

const JobManagementPage = () => {
  const theme = useTheme();
  const [jobs, setJobs] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedJobWithDetails, setSelectedJobWithDetails] = useState(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState(null);
  const [loading, setLoading] = useState(false);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  // Fetch departments and jobs on component mount
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch departments
      const adminToken = localStorage.getItem('adminToken') || 'your-admin-token';
      const departmentsResponse = await getDepartments(adminToken);
      const departmentsData = departmentsResponse?.departments || [];
      setDepartments(departmentsData);
      
      // Fetch jobs using the getAllJobsByHR API
      setJobsLoading(true);
      const jobsResponse = await getAllJobsByHR();
      
      if (jobsResponse && jobsResponse.jobs) {
        // Map the API response to match your existing job structure
        const formattedJobs = jobsResponse.jobs.map(job => ({
          id: job.id || Math.random().toString(36).substr(2, 9), // Generate ID if not provided
          title: job.title,
          departmentCode: job.departmentCode || '',
          department: job.departmentName,
          workflowToken: job.workflowToken || '',
          workflow: job.workflowName,
          status: job.statusName || 'Draft',
          createdAt: job.createdAt || new Date().toISOString(),
          location: job.location || '',
          jobType: job.jobType || '',
          experienceLevel: job.experienceLevel || '',
          salaryRange: job.salaryRange || 0,
          requirements: job.requirements || '',
          skills: job.skills || [],
          jobToken: job.jobToken || job.id // Use jobToken if available, otherwise fallback to id
        }));
        
        setJobs(formattedJobs);
      } else {
        setJobs([]);
      }
    } catch (err) {
      console.error('Failed to fetch data:', err);
      setError(err.message || 'Failed to load data');
      
      // Fallback to sample data if API fails
      setJobs([
        {
          id: '1',
          title: 'Frontend Developer',
          departmentCode: 'DEV',
          department: 'Development',
          workflowToken: 'WF001',
          workflow: 'Standard Hiring Process',
          status: 'Draft',
          createdAt: new Date().toISOString(),
          location: 'New York',
          jobType: 'Full-time',
          experienceLevel: 'Mid Level',
          salaryRange: 80000,
          requirements: 'React, JavaScript, HTML, CSS',
          skills: ['React', 'JavaScript', 'HTML', 'CSS'],
          jobToken: 'job-1'
        }
      ]);
    } finally {
      setLoading(false);
      setJobsLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchData();
  };

  const handleCreateJob = (newJob) => {
    // Find department name from department code
    const departmentObj = departments.find(dept => dept.departmentCode === newJob.departmentCode);
    const departmentName = departmentObj ? departmentObj.departmentName : newJob.departmentCode;
    
    const jobWithId = {
      ...newJob,
      id: Date.now().toString(),
      department: departmentName,
      workflow: 'Standard Workflow', // Default workflow name
      status: 'Draft',
      createdAt: new Date().toISOString()
    };
    
    console.log('Creating job:', jobWithId); // Debug log
    setJobs([...jobs, jobWithId]);
    setCreateModalOpen(false);
  };

  const handleViewJob = async (job) => {
    setSelectedJob(job);
    setDetailsLoading(true);
    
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
      // If API fails, use the basic job data
      setSelectedJobWithDetails(job);
    } finally {
      setDetailsLoading(false);
      setDetailsModalOpen(true);
    }
  };

  const handleDeleteJob = (job) => {
    setJobToDelete(job);
    setDeleteConfirmOpen(true);
  };

  const confirmDelete = () => {
    setJobs(jobs.filter(job => job.id !== jobToDelete.id));
    setDeleteConfirmOpen(false);
    setJobToDelete(null);
  };

  // Helper function to get chip color based on status
  const getStatusColor = (status) => {
    const statusLower = status?.toLowerCase() || '';
    
    if (statusLower.includes('pending') || statusLower === 'in progress') {
      return 'warning'; // Yellow
    } else if (statusLower.includes('reject') || statusLower === 'declined') {
      return 'error'; // Red
    } else if (statusLower.includes('approve') || statusLower === 'accepted') {
      return 'success'; // Green
    } else if (statusLower.includes('ready') || statusLower.includes('publish')) {
      return 'primary'; // Blue
    } else if (statusLower.includes('publish') || statusLower === 'active') {
      return 'success'; // Green
    } else if (statusLower.includes('draft') || statusLower === 'inactive') {
      return 'default'; // Grey
    } else {
      return 'default'; // Default color
    }
  };

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (job.department && job.department.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <TextField
          placeholder="Search jobs..."
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ width: '300px' }}
        />
        <Box>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={handleRefresh}
            sx={{ mr: 1 }}
            disabled={loading}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setCreateModalOpen(true)}
            disabled={loading}
          >
            Create Job
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Always show the table, even if empty */}
      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead sx={{ bgcolor: theme.palette.primary.main }}>
            <TableRow>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Job Title</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Department</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Workflow</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {jobsLoading ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 5 }}>
                  <CircularProgress />
                  <Typography variant="body1" sx={{ mt: 2 }}>
                    Loading jobs...
                  </Typography>
                </TableCell>
              </TableRow>
            ) : filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <TableRow key={job.id} hover>
                  <TableCell>{job.title}</TableCell>
                  <TableCell>{job.department}</TableCell>
                  <TableCell>{job.workflow}</TableCell>
                  <TableCell>
                    <Chip 
                      label={job.status} 
                      color={getStatusColor(job.status)}
                      size="small" 
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton onClick={() => handleViewJob(job)} size="small" disabled={detailsLoading}>
                      <Visibility />
                    </IconButton>
                    <IconButton onClick={() => handleDeleteJob(job)} size="small">
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                  <Typography variant="body1" color="textSecondary">
                    {jobs.length === 0 ? 'No jobs created yet' : 'No jobs match your search'}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <JobCreationModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreateJob={handleCreateJob}
        departments={departments}
        loading={loading}
      />

      {selectedJobWithDetails && (
        <JobDetailsModal
          open={detailsModalOpen}
          onClose={() => {
            setDetailsModalOpen(false);
            setSelectedJobWithDetails(null);
          }}
          job={selectedJobWithDetails}
        />
      )}

      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete the job "{jobToDelete?.title}"?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>
          <Button onClick={confirmDelete} color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default JobManagementPage;