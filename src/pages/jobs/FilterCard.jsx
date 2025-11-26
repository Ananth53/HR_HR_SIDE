// // components/FilterCard.js
// import React from 'react';
// import {
//   Card,
//   CardContent,
//   Typography,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   Chip,
//   Grid,
//   Box
// } from '@mui/material';

// const FilterCard = ({
//   selectedDepartment,
//   selectedJob,
//   onDepartmentChange,
//   onJobChange,
//   departments,
//   jobs,
//   filteredJobs
// }) => {
//   return (
//     <Card sx={{ mb: 3, boxShadow: 2, borderRadius: 2 }}>
//       <CardContent sx={{ p: 4 }}>
//         <Typography variant="h6" fontWeight="600" gutterBottom sx={{ mb: 3, color: 'text.primary' }}>
//           Filter Candidates
//         </Typography>
//         <Grid container spacing={3}>
//           <Grid item xs={12} md={6}>
//             <FormControl fullWidth>
//               <InputLabel 
//                 id="department-select-label"
//                 sx={{ 
//                   fontSize: '16px',
//                   fontWeight: '500',
//                 }}
//               >
//                 Select Department
//               </InputLabel>
//               <Select
//                 labelId="department-select-label"
//                 value={selectedDepartment}
//                 label="Select Department"
//                 onChange={onDepartmentChange}
//                 sx={{
//                   '& .MuiSelect-select': {
//                     padding: '14px 16px',
//                     fontSize: '16px',
//                     height: 'auto',
//                     minHeight: '24px',
//                     display: 'flex',
//                     alignItems: 'center'
//                   }
//                 }}
//                 MenuProps={{
//                   PaperProps: {
//                     sx: {
//                       maxHeight: 400,
//                       borderRadius: 1,
//                       boxShadow: 3,
//                       marginTop: '8px'
//                     }
//                   }
//                 }}
//               >
//                 <MenuItem value="">
//                   <em>All Departments</em>
//                 </MenuItem>
//                 {departments.map((department) => (
//                   <MenuItem key={department.id} value={department.id}>
//                     <Box sx={{ 
//                       display: 'flex', 
//                       justifyContent: 'space-between', 
//                       alignItems: 'center',
//                       width: '100%' 
//                     }}>
//                       <Typography variant="body1" fontWeight="500">
//                         {department.name}
//                       </Typography>
//                       <Chip 
//                         label={department.jobCount} 
//                         size="small" 
//                         variant="outlined"
//                         sx={{ 
//                           height: 24, 
//                           fontSize: '0.75rem',
//                           fontWeight: '600',
//                           minWidth: 32,
//                         }}
//                       />
//                     </Box>
//                   </MenuItem>
//                 ))}
//               </Select>
//             </FormControl>
//           </Grid>
//           <Grid item xs={12} md={6}>
//             <FormControl fullWidth>
//               <InputLabel 
//                 id="job-select-label"
//                 sx={{ 
//                   fontSize: '16px',
//                   fontWeight: '500',
//                 }}
//               >
//                 Select Job Position
//               </InputLabel>
//               <Select
//                 labelId="job-select-label"
//                 value={selectedJob}
//                 label="Select Job Position"
//                 onChange={onJobChange}
//                 disabled={selectedDepartment && filteredJobs.length === 0}
//                 sx={{
//                   '& .MuiSelect-select': {
//                     padding: '14px 16px',
//                     fontSize: '16px',
//                     height: 'auto',
//                     minHeight: '24px',
//                     display: 'flex',
//                     alignItems: 'center'
//                   }
//                 }}
//                 MenuProps={{
//                   PaperProps: {
//                     sx: {
//                       maxHeight: 400,
//                       borderRadius: 1,
//                       boxShadow: 3,
//                       marginTop: '8px'
//                     }
//                   }
//                 }}
//               >
//                 <MenuItem value="">
//                   <em>All Jobs</em>
//                 </MenuItem>
//                 {filteredJobs.map((job) => (
//                   <MenuItem key={job.id} value={job.id}>
//                     <Box sx={{ 
//                       display: 'flex', 
//                       flexDirection: 'column',
//                       width: '100%',
//                       gap: 1
//                     }}>
//                       <Box sx={{ 
//                         display: 'flex', 
//                         justifyContent: 'space-between', 
//                         alignItems: 'center',
//                         width: '100%'
//                       }}>
//                         <Typography variant="body1" fontWeight="500">
//                           {job.title}
//                         </Typography>
//                         <Chip 
//                           label={job.resumeCount} 
//                           size="small" 
//                           variant="outlined"
//                           sx={{ 
//                             height: 24, 
//                             fontSize: '0.75rem',
//                             fontWeight: '600',
//                             minWidth: 32,
//                           }}
//                         />
//                       </Box>
//                       <Typography 
//                         variant="body2" 
//                         color="text.secondary"
//                         sx={{ 
//                           fontSize: '0.875rem',
//                         }}
//                       >
//                         Job Code: {job.code}
//                       </Typography>
//                     </Box>
//                   </MenuItem>
//                 ))}
//               </Select>
//               {selectedDepartment && filteredJobs.length === 0 && (
//                 <Typography 
//                   variant="caption" 
//                   color="text.secondary" 
//                   sx={{ 
//                     mt: 1, 
//                     display: 'block',
//                     fontSize: '0.8rem',
//                     fontStyle: 'italic'
//                   }}
//                 >
//                   No jobs available in the selected department
//                 </Typography>
//               )}
//             </FormControl>
//           </Grid>
//         </Grid>
//       </CardContent>
//     </Card>
//   );
// };

// export default FilterCard;


import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Grid,
  Box
} from '@mui/material';
import { getDepartmentsByHr, getJobsByDepartment } from '../../services/job';

const FilterCard = ({
  selectedDepartment,
  selectedJob,
  onDepartmentChange,
  onJobChange,
  jobs,
  filteredJobs
}) => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [jobsError, setJobsError] = useState(null);
  const [departmentJobs, setDepartmentJobs] = useState([]);

  // Fetch departments on component mount
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log("🔄 Fetching departments...");
        
        const response = await getDepartmentsByHr();
        console.log("📦 API Response:", response);
        
        if (response && response.department) {
          // Transform the API response to match component expectations
          const transformedDepartment = {
            id: response.department.departmentCode, // Using departmentCode as ID
            name: response.department.departmentName,
            jobCount: 0 // Will be updated when jobs are fetched
          };
          
          console.log("✅ Department transformed:", transformedDepartment);
          setDepartments([transformedDepartment]);
        } else if (response && response.departments) {
          // If the API returns an array of departments
          console.log("✅ Departments fetched successfully:", response.departments);
          setDepartments(response.departments);
        } else {
          console.warn("⚠️ No departments data received");
          setDepartments([]);
        }
      } catch (err) {
        console.error("❌ Error fetching departments:", err);
        setError('Failed to load departments. Please try again.');
        setDepartments([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDepartments();
  }, []);

  // Fetch jobs when department changes
  useEffect(() => {
    const fetchJobsByDepartment = async () => {
      if (!selectedDepartment) {
        // If no department selected, reset job-related states
        setDepartmentJobs([]);
        setJobsError(null);
        return;
      }

      try {
        setJobsLoading(true);
        setJobsError(null);
        console.log("🔄 Fetching jobs for department:", selectedDepartment);
        
        const response = await getJobsByDepartment(selectedDepartment);
        console.log("📦 Jobs API Response:", response);
        
        if (response && response.jobs) {
          console.log("✅ Jobs fetched successfully:", response.jobs);
          
          // Transform jobs to match component expectations
          const transformedJobs = response.jobs.map(job => ({
            id: job.jobCode, // Using jobCode as ID
            code: job.jobCode,
            title: job.title,
            resumeCount: 0 // Default value, you can update this if your API provides it
          }));
          
          console.log("✅ Jobs transformed:", transformedJobs);
          setDepartmentJobs(transformedJobs);
          
          // Update department job count
          setDepartments(prevDepartments => 
            prevDepartments.map(dept => 
              dept.id === selectedDepartment 
                ? { ...dept, jobCount: transformedJobs.length }
                : dept
            )
          );
        } else {
          console.warn("⚠️ No jobs data received");
          setDepartmentJobs([]);
          // Update department job count to 0
          setDepartments(prevDepartments => 
            prevDepartments.map(dept => 
              dept.id === selectedDepartment 
                ? { ...dept, jobCount: 0 }
                : dept
            )
          );
        }
      } catch (err) {
        console.error("❌ Error fetching jobs:", err);
        setJobsError('Failed to load jobs for selected department. Please try again.');
        setDepartmentJobs([]);
        // Update department job count to 0 on error
        setDepartments(prevDepartments => 
          prevDepartments.map(dept => 
            dept.id === selectedDepartment 
              ? { ...dept, jobCount: 0 }
              : dept
          )
        );
      } finally {
        setJobsLoading(false);
      }
    };

    fetchJobsByDepartment();
  }, [selectedDepartment]);

  // Handle department change
  const handleDepartmentChange = (event) => {
    const newDepartment = event.target.value;
    
    // Reset selected job when department changes
    if (onJobChange && newDepartment !== selectedDepartment) {
      onJobChange({ target: { value: '' } });
    }
    
    // Call the parent's department change handler
    if (onDepartmentChange) {
      onDepartmentChange(event);
    }
  };

  // Use departmentJobs for the job dropdown when a department is selected
  const jobsToDisplay = selectedDepartment ? departmentJobs : filteredJobs;

  return (
    <Card sx={{ mb: 3, boxShadow: 2, borderRadius: 2 }}>
      <CardContent sx={{ p: 4 }}>
        <Typography variant="h6" fontWeight="600" gutterBottom sx={{ mb: 3, color: 'text.primary' }}>
          Filter Candidates
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel 
                id="department-select-label"
                sx={{ 
                  fontSize: '16px',
                  fontWeight: '500',
                }}
              >
                Select Department
              </InputLabel>
              <Select
                labelId="department-select-label"
                value={selectedDepartment}
                label="Select Department"
                onChange={handleDepartmentChange}
                disabled={loading}
                sx={{
                  '& .MuiSelect-select': {
                    padding: '14px 16px',
                    fontSize: '16px',
                    height: 'auto',
                    minHeight: '24px',
                    display: 'flex',
                    alignItems: 'center'
                  }
                }}
                MenuProps={{
                  PaperProps: {
                    sx: {
                      maxHeight: 400,
                      borderRadius: 1,
                      boxShadow: 3,
                      marginTop: '8px'
                    }
                  }
                }}
              >
                <MenuItem value="">
                  <em>All Departments</em>
                </MenuItem>
                {loading && (
                  <MenuItem value="" disabled>
                    <Typography variant="body1" color="text.secondary">
                      Loading departments...
                    </Typography>
                  </MenuItem>
                )}
                {error && (
                  <MenuItem value="" disabled>
                    <Typography variant="body1" color="error">
                      {error}
                    </Typography>
                  </MenuItem>
                )}
                {!loading && !error && departments.length > 0 && departments.map((department) => (
                  <MenuItem key={department.id} value={department.id}>
                    <Box sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      width: '100%' 
                    }}>
                      <Typography variant="body1" fontWeight="500">
                        {department.name}
                      </Typography>
                      {department.jobCount !== undefined && (
                        <Chip 
                          label={department.jobCount} 
                          size="small" 
                          variant="outlined"
                          sx={{ 
                            height: 24, 
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            minWidth: 32,
                          }}
                        />
                      )}
                    </Box>
                  </MenuItem>
                ))}
                {!loading && !error && departments.length === 0 && (
                  <MenuItem value="" disabled>
                    <Typography variant="body1" color="text.secondary">
                      No departments available
                    </Typography>
                  </MenuItem>
                )}
              </Select>
              {loading && (
                <Typography 
                  variant="caption" 
                  color="text.secondary" 
                  sx={{ 
                    mt: 1, 
                    display: 'block',
                    fontSize: '0.8rem'
                  }}
                >
                  Loading departments...
                </Typography>
              )}
              {error && (
                <Typography 
                  variant="caption" 
                  color="error" 
                  sx={{ 
                    mt: 1, 
                    display: 'block',
                    fontSize: '0.8rem'
                  }}
                >
                  {error}
                </Typography>
              )}
              {!loading && !error && departments.length === 0 && (
                <Typography 
                  variant="caption" 
                  color="text.secondary" 
                  sx={{ 
                    mt: 1, 
                    display: 'block',
                    fontSize: '0.8rem'
                  }}
                >
                  No departments available
                </Typography>
              )}
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel 
                id="job-select-label"
                sx={{ 
                  fontSize: '16px',
                  fontWeight: '500',
                }}
              >
                Select Job Position
              </InputLabel>
              <Select
                labelId="job-select-label"
                value={selectedJob}
                label="Select Job Position"
                onChange={onJobChange}
                disabled={selectedDepartment && (jobsToDisplay.length === 0 || jobsLoading)}
                sx={{
                  '& .MuiSelect-select': {
                    padding: '14px 16px',
                    fontSize: '16px',
                    height: 'auto',
                    minHeight: '24px',
                    display: 'flex',
                    alignItems: 'center'
                  }
                }}
                MenuProps={{
                  PaperProps: {
                    sx: {
                      maxHeight: 400,
                      borderRadius: 1,
                      boxShadow: 3,
                      marginTop: '8px'
                    }
                  }
                }}
              >
                <MenuItem value="">
                  <em>All Jobs</em>
                </MenuItem>
                {jobsLoading && (
                  <MenuItem value="" disabled>
                    <Typography variant="body1" color="text.secondary">
                      Loading jobs...
                    </Typography>
                  </MenuItem>
                )}
                {jobsError && (
                  <MenuItem value="" disabled>
                    <Typography variant="body1" color="error">
                      {jobsError}
                    </Typography>
                  </MenuItem>
                )}
                {!jobsLoading && !jobsError && jobsToDisplay.length > 0 && jobsToDisplay.map((job) => (
                  <MenuItem key={job.id} value={job.id}>
                    <Box sx={{ 
                      display: 'flex', 
                      flexDirection: 'column',
                      width: '100%',
                      gap: 1
                    }}>
                      <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        width: '100%'
                      }}>
                        <Typography variant="body1" fontWeight="500">
                          {job.title}
                        </Typography>
                        {job.resumeCount !== undefined && job.resumeCount > 0 && (
                          <Chip 
                            label={job.resumeCount} 
                            size="small" 
                            variant="outlined"
                            sx={{ 
                              height: 24, 
                              fontSize: '0.75rem',
                              fontWeight: '600',
                              minWidth: 32,
                            }}
                          />
                        )}
                      </Box>
                      <Typography 
                        variant="body2" 
                        color="text.secondary"
                        sx={{ 
                          fontSize: '0.875rem',
                        }}
                      >
                        Job Code: {job.code}
                      </Typography>
                    </Box>
                  </MenuItem>
                ))}
                {!jobsLoading && !jobsError && jobsToDisplay.length === 0 && selectedDepartment && (
                  <MenuItem value="" disabled>
                    <Typography variant="body1" color="text.secondary">
                      No jobs available in this department
                    </Typography>
                  </MenuItem>
                )}
              </Select>
              {jobsLoading && (
                <Typography 
                  variant="caption" 
                  color="text.secondary" 
                  sx={{ 
                    mt: 1, 
                    display: 'block',
                    fontSize: '0.8rem'
                  }}
                >
                  Loading jobs...
                </Typography>
              )}
              {jobsError && (
                <Typography 
                  variant="caption" 
                  color="error" 
                  sx={{ 
                    mt: 1, 
                    display: 'block',
                    fontSize: '0.8rem'
                  }}
                >
                  {jobsError}
                </Typography>
              )}
              {selectedDepartment && jobsToDisplay.length === 0 && !jobsLoading && !jobsError && (
                <Typography 
                  variant="caption" 
                  color="text.secondary" 
                  sx={{ 
                    mt: 1, 
                    display: 'block',
                    fontSize: '0.8rem',
                    fontStyle: 'italic'
                  }}
                >
                  No jobs available in the selected department
                </Typography>
              )}
            </FormControl>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default FilterCard;