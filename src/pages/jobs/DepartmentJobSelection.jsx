// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Card,
//   Grid,
//   Typography,
//   Avatar,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   CircularProgress,
//   Alert
// } from "@mui/material";
// import { Work, Code, Psychology, Groups, Business, Person } from "@mui/icons-material";
// import { getDepartmentsByHr } from '../../services/job'; // Adjust import path as needed

// const DepartmentJobSelection = ({ 
//   jobs, 
//   selectedDepartment, 
//   selectedJob, 
//   onDepartmentSelect, 
//   onJobSelect 
// }) => {
//   const [departments, setDepartments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchDepartments = async () => {
//       try {
//         setLoading(true);
//         setError(null);
//         const response = await getDepartmentsByHr();
        
//         if (response && response.department) {
//           // Transform the API response to match your component's expected format
//           const transformedDepartment = {
//             id: response.department.departmentCode,
//             name: response.department.departmentName,
//             color: getDepartmentColor(response.department.departmentCode)
//           };
//           setDepartments([transformedDepartment]);
//         } else {
//           setDepartments([]);
//         }
//       } catch (err) {
//         console.error('Error fetching departments:', err);
//         setError(err.message || 'Failed to fetch departments');
//         setDepartments([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDepartments();
//   }, []);

//   // Helper function to assign colors based on department code
//   const getDepartmentColor = (departmentCode) => {
//     const colorMap = {
//       "DEPT-ENG": "#1976d2",
//       "DEPT-DESIGN": "#ed6c02",
//       "DEPT-MKT": "#2e7d32",
//       "DEPT-SALES": "#9c27b0",
//       "DEPT-HR": "#d32f2f"
//     };
//     return colorMap[departmentCode] || "#757575";
//   };

//   const filteredJobs = selectedDepartment 
//     ? jobs.filter(job => job.departmentId === selectedDepartment)
//     : [];

//   const departmentIcons = {
//     "DEPT-ENG": <Code />,
//     "DEPT-DESIGN": <Psychology />,
//     "DEPT-MKT": <Groups />,
//     "DEPT-SALES": <Business />,
//     "DEPT-HR": <Person />
//   };

//   if (loading) {
//     return (
//       <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2, textAlign: 'center' }}>
//         <CircularProgress />
//         <Typography variant="body1" sx={{ mt: 2 }}>
//           Loading departments...
//         </Typography>
//       </Card>
//     );
//   }

//   if (error) {
//     return (
//       <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2 }}>
//         <Alert severity="error">
//           {error}
//         </Alert>
//       </Card>
//     );
//   }

//   return (
//     <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2 }}>
//       <Typography variant="h6" fontWeight="600" gutterBottom color="primary" sx={{ mb: 3 }}>
//         Select Position
//       </Typography>
      
//       {departments.length === 0 ? (
//         <Alert severity="info">
//           No departments found. Please contact administrator.
//         </Alert>
//       ) : (
//         <Grid container spacing={3}>
//           <Grid item xs={12} md={6}>
//             <FormControl fullWidth size="medium">
//               <InputLabel sx={{ fontSize: '1rem', fontWeight: 500, color: 'text.secondary' }}>
//                 Select Department
//               </InputLabel>
//               <Select 
//                 value={selectedDepartment} 
//                 label="Select Department" 
//                 onChange={onDepartmentSelect}
//                 sx={{ 
//                   borderRadius: 2,
//                   height: '56px',
//                   '& .MuiSelect-select': { padding: '12px 14px', display: 'flex', alignItems: 'center' },
//                 }}
//                 MenuProps={{ PaperProps: { sx: { borderRadius: 2, marginTop: 1, boxShadow: 3 } }}}
//               >
//                 {departments.map(dept => (
//                   <MenuItem key={dept.id} value={dept.id} sx={{ py: 2 }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                       <Avatar sx={{ bgcolor: dept.color, width: 40, height: 40 }}>
//                         {departmentIcons[dept.id] || <Work />}
//                       </Avatar>
//                       <Box>
//                         <Typography fontWeight="600" fontSize="1rem">{dept.name}</Typography>
//                         <Typography variant="caption" color="text.secondary" fontSize="0.8rem">
//                           {dept.id}
//                         </Typography>
//                       </Box>
//                     </Box>
//                   </MenuItem>
//                 ))}
//               </Select>
//             </FormControl>
//           </Grid>
          
//           <Grid item xs={12} md={6}>
//             <FormControl fullWidth size="medium" disabled={!selectedDepartment}>
//               <InputLabel sx={{ fontSize: '1rem', fontWeight: 500, color: 'text.secondary' }}>
//                 Select Job Position
//               </InputLabel>
//               <Select 
//                 value={selectedJob} 
//                 label="Select Job Position" 
//                 onChange={onJobSelect}
//                 sx={{ 
//                   borderRadius: 2,
//                   height: '56px',
//                   '& .MuiSelect-select': { padding: '12px 14px', display: 'flex', alignItems: 'center' },
//                 }}
//                 MenuProps={{ PaperProps: { sx: { borderRadius: 2, marginTop: 1, boxShadow: 3 } }}}
//               >
//                 {filteredJobs.map(job => (
//                   <MenuItem key={job.id} value={job.id} sx={{ py: 2 }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
//                       <Avatar sx={{ bgcolor: 'secondary.main', width: 44, height: 44 }}>
//                         <Work />
//                       </Avatar>
//                       <Box sx={{ flexGrow: 1 }}>
//                         <Typography fontWeight="600" fontSize="1rem">{job.title}</Typography>
//                         <Typography variant="body2" color="text.secondary" fontSize="0.85rem">
//                           {job.location} • {job.applicantsCount} applicants
//                         </Typography>
//                       </Box>
//                     </Box>
//                   </MenuItem>
//                 ))}
//               </Select>
//             </FormControl>
//           </Grid>
//         </Grid>
//       )}
//     </Card>
//   );
// };

// export default DepartmentJobSelection;


// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Card,
//   Grid,
//   Typography,
//   Avatar,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   CircularProgress,
//   Alert
// } from "@mui/material";
// import { Work, Code, Psychology, Groups, Business, Person } from "@mui/icons-material";
// import { getDepartmentsByHr, getJobsByDepartment } from '../../services/job';

// const DepartmentJobSelection = ({ 
//   selectedDepartment = '', 
//   selectedJob = '', 
//   onDepartmentSelect = () => {}, 
//   onJobSelect = () => {} 
// }) => {
//   const [departments, setDepartments] = useState([]);
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [jobsLoading, setJobsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [jobsError, setJobsError] = useState(null);

//   const [internalDepartment, setInternalDepartment] = useState(selectedDepartment);
//   const [internalJob, setInternalJob] = useState(selectedJob);

//   // Sync props with internal state
//   useEffect(() => { setInternalDepartment(selectedDepartment); }, [selectedDepartment]);
//   useEffect(() => { setInternalJob(selectedJob); }, [selectedJob]);

//   // Fetch departments
//   useEffect(() => {
//     const fetchDepartments = async () => {
//       try {
//         setLoading(true);
//         setError(null);
//          console.log("Calling getDepartmentsByHr...");
//         const response = await getDepartmentsByHr();

//          console.log("Response Department ",response.department);

//         if (response && response.department) {
//              console.log("Departments  ",response.department);
//           const transformedDepartment = {
//             id: response.department.departmentCode,
//             name: response.department.departmentName,
//             color: getDepartmentColor(response.department.departmentCode)
//           };
//           console.log("Transformed Department ",transformedDepartment);
//           setDepartments([transformedDepartment]);

//           // Auto-select if only one department
//           if (!internalDepartment) {
//             setInternalDepartment(transformedDepartment.id);
//             onDepartmentSelect(transformedDepartment.id);
//           }
//         } else {
//           setDepartments([]);
//         }
//       } catch (err) {
//         setError(err.message || "Failed to fetch departments");
//         setDepartments([]);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDepartments();
//   }, []);

//   // Fetch jobs when department changes
//   useEffect(() => {
//     const fetchJobs = async () => {
//       if (!internalDepartment) return setJobs([]);

//       try {
//         setJobsLoading(true);
//         setJobsError(null);
//         const response = await getJobsByDepartment(internalDepartment);

//         let jobsArray = [];
//         if (Array.isArray(response.jobs)) jobsArray = response.jobs;
//         else if (Array.isArray(response.data)) jobsArray = response.data;
//         else if (response.data && Array.isArray(response.data.jobs)) jobsArray = response.data.jobs;

//         const transformedJobs = jobsArray.map(job => ({
//           id: job.jobCode || job.id,
//           title: job.title || job.jobTitle || 'Untitled Position',
//           jobCode: job.jobCode || 'N/A',
//           location: job.location || "Not specified",
//           applicantsCount: job.applicantsCount || job.applicantCount || 0,
//           departmentId: internalDepartment
//         }));

//         setJobs(transformedJobs);
//         setInternalJob(''); // Reset job selection
//         onJobSelect('');
//       } catch (err) {
//         setJobsError(err.message || "Failed to fetch jobs");
//         setJobs([]);
//       } finally {
//         setJobsLoading(false);
//       }
//     };
//     fetchJobs();
//   }, [internalDepartment]);

//   const handleDepartmentSelect = (event) => {
//     const deptId = event.target.value;
//     setInternalDepartment(deptId);
//     onDepartmentSelect(deptId);
//   };

//   const handleJobSelect = (event) => {
//     const jobId = event.target.value;
//     setInternalJob(jobId);
//     onJobSelect(jobId);
//   };

//   const getDepartmentColor = (code) => {
//     const map = {
//       "DEPT-ENG": "#1976d2",
//       "DEPT-DESIGN": "#ed6c02",
//       "DEPT-MKT": "#2e7d32",
//       "DEPT-SALES": "#9c27b0",
//       "DEPT-HR": "#d32f2f"
//     };
//     return map[code] || "#757575";
//   };

//   const departmentIcons = {
//     "DEPT-ENG": <Code />,
//     "DEPT-DESIGN": <Psychology />,
//     "DEPT-MKT": <Groups />,
//     "DEPT-SALES": <Business />,
//     "DEPT-HR": <Person />
//   };

//   if (loading) return (
//     <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2, textAlign: 'center' }}>
//       <CircularProgress />
//       <Typography sx={{ mt: 2 }}>Loading departments...</Typography>
//     </Card>
//   );

//   if (error) return (
//     <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2 }}>
//       <Alert severity="error">{error}</Alert>
//     </Card>
//   );

//   return (
    
//     <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2 }}>
//       <Typography variant="h6" fontWeight="600" gutterBottom color="primary">
//         Select Position
//       </Typography>

//       {departments.length === 0 ? (
//         <Alert severity="info">No departments found. Please contact administrator.</Alert>
//       ) : (
//         <Grid container spacing={3}>
//           <Grid item xs={12} md={6}>
//             <FormControl fullWidth size="medium">
//               <InputLabel>Select Department</InputLabel>
//               <Select
//                 value={internalDepartment}
//                 onChange={handleDepartmentSelect}
//                 sx={{ borderRadius: 2, height: '56px' }}
//               >
//                 {departments.map(dept => (
//                   <MenuItem key={dept.id} value={dept.id}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                       <Avatar sx={{ bgcolor: dept.color, width: 40, height: 40 }}>
//                         {departmentIcons[dept.id] || <Work />}
//                       </Avatar>
//                       <Box>
//                         <Typography fontWeight={600}>{dept.name}</Typography>
//                         <Typography variant="caption" color="text.secondary">{dept.id}</Typography>
//                       </Box>
//                     </Box>
//                   </MenuItem>
//                 ))}
//               </Select>
//             </FormControl>
//           </Grid>

//           <Grid item xs={12} md={6}>
//             <FormControl fullWidth size="medium" disabled={!internalDepartment || jobsLoading}>
//               <InputLabel>Select Job Position</InputLabel>
//               <Select
//                 value={internalJob}
//                 onChange={handleJobSelect}
//                 sx={{ borderRadius: 2, height: '56px' }}
//                 displayEmpty
//               >
//                 {jobsLoading ? (
//                   <MenuItem disabled>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                       <CircularProgress size={20} />
//                       <Typography>Loading jobs...</Typography>
//                     </Box>
//                   </MenuItem>
//                 ) : jobsError ? (
//                   <MenuItem disabled>
//                     <Box sx={{ width: '100%' }}>
//                       <Alert severity="error" sx={{ py: 0.5 }}>
//                         {jobsError}
//                       </Alert>
//                     </Box>
//                   </MenuItem>
//                 ) : jobs.length === 0 ? (
//                   <MenuItem disabled>
//                     <Typography color="text.secondary">
//                       {internalDepartment ? 'No jobs available in this department' : 'Select a department first'}
//                     </Typography>
//                   </MenuItem>
//                 ) : (
//                   jobs.map(job => (
//                     <MenuItem key={job.id} value={job.id}>
//                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                         <Avatar sx={{ bgcolor: 'secondary.main', width: 44, height: 44 }}>
//                           <Work />
//                         </Avatar>
//                         <Box>
//                           <Typography fontWeight={600}>{job.title}</Typography>
//                           <Typography variant="body2" color="text.secondary">
//                             {job.location} • {job.applicantsCount} applicants
//                           </Typography>
//                           <Typography variant="caption" color="text.secondary">
//                             Code: {job.jobCode}
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </MenuItem>
//                   ))
//                 )}
//               </Select>
//             </FormControl>
//           </Grid>
//         </Grid>
//       )}

//       {/* Debug Panel */}
//       {/* <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1, border: '1px solid', borderColor: 'grey.200' }}>
//         <Typography variant="subtitle2" fontWeight="600" gutterBottom>
//           Debug Information:
//         </Typography>
//         <Typography variant="caption" component="div">
//           • Department: <strong>{internalDepartment || 'None'}</strong>
//         </Typography>
//         <Typography variant="caption" component="div">
//           • Jobs Loaded: <strong>{jobs.length}</strong>
//         </Typography>
//         <Typography variant="caption" component="div">
//           • Jobs Loading: <strong>{jobsLoading ? 'Yes' : 'No'}</strong>
//         </Typography>
//         <Typography variant="caption" component="div">
//           • Selected Job: <strong>{internalJob || 'None'}</strong>
//         </Typography>
//         {jobsError && (
//           <Typography variant="caption" component="div" color="error">
//             • Error: <strong>{jobsError}</strong>
//           </Typography>
//         )}
//       </Box> */}
//     </Card>
//   );
// };

// export default DepartmentJobSelection;
//old Ui


import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  Grid,
  Typography,
  Avatar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert
} from "@mui/material";
import { Work, Code, Psychology, Groups, Business, Person } from "@mui/icons-material";
import { getDepartmentsByHr, getJobsByDepartment } from '../../services/job';

const DepartmentJobSelection = ({ 
  selectedDepartment = '', 
  selectedJob = '', 
  onDepartmentSelect = () => {}, 
  onJobSelect = () => {} 
}) => {
  const [departments, setDepartments] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [jobsError, setJobsError] = useState(null);

  const [internalDepartment, setInternalDepartment] = useState(selectedDepartment);
  const [internalJob, setInternalJob] = useState(selectedJob);

  // Sync props with internal state
  useEffect(() => { setInternalDepartment(selectedDepartment); }, [selectedDepartment]);
  useEffect(() => { setInternalJob(selectedJob); }, [selectedJob]);

  // Fetch departments
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        setLoading(true);
        setError(null);
         console.log("Calling getDepartmentsByHr...");
        const response = await getDepartmentsByHr();

         console.log("Response Department ",response.department);

        if (response && response.department) {
             console.log("Departments  ",response.department);
          const transformedDepartment = {
            id: response.department.departmentCode,
            name: response.department.departmentName,
            color: getDepartmentColor(response.department.departmentCode)
          };
          console.log("Transformed Department ",transformedDepartment);
          setDepartments([transformedDepartment]);

          // Auto-select if only one department
          if (!internalDepartment) {
            setInternalDepartment(transformedDepartment.id);
            onDepartmentSelect(transformedDepartment.id);
          }
        } else {
          setDepartments([]);
        }
      } catch (err) {
        setError(err.message || "Failed to fetch departments");
        setDepartments([]);
      } finally {
        setLoading(false);
      }
    };
    fetchDepartments();
  }, []);

  // Fetch jobs when department changes
  useEffect(() => {
    const fetchJobs = async () => {
      if (!internalDepartment) return setJobs([]);

      try {
        setJobsLoading(true);
        setJobsError(null);
        const response = await getJobsByDepartment(internalDepartment);

        let jobsArray = [];
        if (Array.isArray(response.jobs)) jobsArray = response.jobs;
        else if (Array.isArray(response.data)) jobsArray = response.data;
        else if (response.data && Array.isArray(response.data.jobs)) jobsArray = response.data.jobs;

        const transformedJobs = jobsArray.map(job => ({
          id: job.jobCode || job.id,
          title: job.title || job.jobTitle || 'Untitled Position',
          jobCode: job.jobCode || 'N/A',
          location: job.location || "Not specified",
          applicantsCount: job.applicantsCount || job.applicantCount || 0,
          departmentId: internalDepartment
        }));

        setJobs(transformedJobs);
        setInternalJob(''); // Reset job selection
        onJobSelect('');
      } catch (err) {
        setJobsError(err.message || "Failed to fetch jobs");
        setJobs([]);
      } finally {
        setJobsLoading(false);
      }
    };
    fetchJobs();
  }, [internalDepartment]);

  const handleDepartmentSelect = (event) => {
    const deptId = event.target.value;
    setInternalDepartment(deptId);
    onDepartmentSelect(deptId);
  };

  const handleJobSelect = (event) => {
    const jobId = event.target.value;
    setInternalJob(jobId);
    onJobSelect(jobId);
  };

  const getDepartmentColor = (code) => {
    const map = {
      "DEPT-ENG": "#1976d2",
      "DEPT-DESIGN": "#ed6c02",
      "DEPT-MKT": "#2e7d32",
      "DEPT-SALES": "#9c27b0",
      "DEPT-HR": "#d32f2f"
    };
    return map[code] || "#757575";
  };

  const departmentIcons = {
    "DEPT-ENG": <Code />,
    "DEPT-DESIGN": <Psychology />,
    "DEPT-MKT": <Groups />,
    "DEPT-SALES": <Business />,
    "DEPT-HR": <Person />
  };

  if (loading) return (
    <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2, textAlign: 'center' }}>
      <CircularProgress />
      <Typography sx={{ mt: 2 }}>Loading departments...</Typography>
    </Card>
  );

  if (error) return (
    <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2 }}>
      <Alert severity="error">{error}</Alert>
    </Card>
  );

  return (
    
    <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2 }}>
      <Typography variant="h6" fontWeight="600" gutterBottom color="primary">
        Select Position
      </Typography>

      {departments.length === 0 ? (
        <Alert severity="info">No departments found. Please contact administrator.</Alert>
      ) : (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth size="medium">
              <InputLabel>Select Department</InputLabel>
              <Select
                value={internalDepartment}
                onChange={handleDepartmentSelect}
                sx={{ borderRadius: 2, height: '56px' }}
              >
                {departments.map(dept => (
                  <MenuItem key={dept.id} value={dept.id}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: dept.color, width: 40, height: 40 }}>
                        {departmentIcons[dept.id] || <Work />}
                      </Avatar>
                      <Box>
                        <Typography fontWeight={600}>{dept.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{dept.id}</Typography>
                      </Box>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={6}>
            <FormControl fullWidth size="medium" disabled={!internalDepartment || jobsLoading}>
              <InputLabel>Select Job Position</InputLabel>
              <Select
                value={internalJob}
                onChange={handleJobSelect}
                sx={{ borderRadius: 2, height: '56px' }}
                displayEmpty
              >
                {jobsLoading ? (
                  <MenuItem disabled>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <CircularProgress size={20} />
                      <Typography>Loading jobs...</Typography>
                    </Box>
                  </MenuItem>
                ) : jobsError ? (
                  <MenuItem disabled>
                    <Box sx={{ width: '100%' }}>
                      <Alert severity="error" sx={{ py: 0.5 }}>
                        {jobsError}
                      </Alert>
                    </Box>
                  </MenuItem>
                ) : jobs.length === 0 ? (
                  <MenuItem disabled>
                    <Typography color="text.secondary">
                      {internalDepartment ? 'No jobs available in this department' : 'Select a department first'}
                    </Typography>
                  </MenuItem>
                ) : (
                  jobs.map(job => (
                    <MenuItem key={job.id} value={job.id}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ bgcolor: 'secondary.main', width: 44, height: 44 }}>
                          <Work />
                        </Avatar>
                        <Box>
                          <Typography fontWeight={600}>{job.title}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {job.location} • {job.applicantsCount} applicants
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Code: {job.jobCode}
                          </Typography>
                        </Box>
                      </Box>
                    </MenuItem>
                  ))
                )}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      )}

      {/* Debug Panel */}
      {/* <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1, border: '1px solid', borderColor: 'grey.200' }}>
        <Typography variant="subtitle2" fontWeight="600" gutterBottom>
          Debug Information:
        </Typography>
        <Typography variant="caption" component="div">
          • Department: <strong>{internalDepartment || 'None'}</strong>
        </Typography>
        <Typography variant="caption" component="div">
          • Jobs Loaded: <strong>{jobs.length}</strong>
        </Typography>
        <Typography variant="caption" component="div">
          • Jobs Loading: <strong>{jobsLoading ? 'Yes' : 'No'}</strong>
        </Typography>
        <Typography variant="caption" component="div">
          • Selected Job: <strong>{internalJob || 'None'}</strong>
        </Typography>
        {jobsError && (
          <Typography variant="caption" component="div" color="error">
            • Error: <strong>{jobsError}</strong>
          </Typography>
        )}
      </Box> */}
    </Card>
  );
};

export default DepartmentJobSelection;