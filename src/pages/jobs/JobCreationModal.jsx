// // File 2: JobCreationModal.jsx
// import React, { useState } from 'react';
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button,
//   Box,
//   Typography,
//   Stepper,
//   Step,
//   StepLabel,
//   TextField,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Select,
//   Chip,
//   OutlinedInput,
//   Paper
// } from '@mui/material';
// import { useTheme } from '@mui/material/styles';

// const ITEM_HEIGHT = 48;
// const ITEM_PADDING_TOP = 8;
// const MenuProps = {
//   PaperProps: {
//     style: {
//       maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
//       width: 250,
//     },
//   },
// };

// const steps = ['Job Details', 'Skills', 'Template'];

// const departments = [
//   'Engineering',
//   'Product',
//   'Design',
//   'Marketing',
//   'Sales',
//   'HR'
// ];

// const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];

// const experienceLevels = ['Entry Level', 'Mid Level', 'Senior Level', 'Executive'];

// const workflows = ['Standard Hiring', 'Executive Hiring', 'Internship Program', 'Contract Hiring'];

// const skillsList = [
//   'JavaScript',
//   'React',
//   'Node.js',
//   'Python',
//   'UI/UX Design',
//   'Project Management',
//   'Communication',
//   'Agile Methodology'
// ];

// const templates = [
//   { id: 1, name: 'Modern Tech', preview: 'Tech-focused template with clean design' },
//   { id: 2, name: 'Corporate', preview: 'Professional template for corporate roles' },
//   { id: 3, name: 'Creative', preview: 'Colorful template for creative positions' }
// ];

// function getStepContent(step, formData, handleChange, theme) {
//   switch (step) {
//     case 0:
//       return (
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//           <TextField
//             label="Job Title"
//             name="title"
//             value={formData.title}
//             onChange={handleChange}
//             fullWidth
//           />
//           <FormControl fullWidth>
//             <InputLabel>Department</InputLabel>
//             <Select
//               name="department"
//               value={formData.department}
//               label="Department"
//               onChange={handleChange}
//             >
//               {departments.map((dept) => (
//                 <MenuItem key={dept} value={dept}>
//                   {dept}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//           <TextField
//             label="Location"
//             name="location"
//             value={formData.location}
//             onChange={handleChange}
//             fullWidth
//           />
//           <FormControl fullWidth>
//             <InputLabel>Job Type</InputLabel>
//             <Select
//               name="jobType"
//               value={formData.jobType}
//               label="Job Type"
//               onChange={handleChange}
//             >
//               {jobTypes.map((type) => (
//                 <MenuItem key={type} value={type}>
//                   {type}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//           <FormControl fullWidth>
//             <InputLabel>Experience Level</InputLabel>
//             <Select
//               name="experienceLevel"
//               value={formData.experienceLevel}
//               label="Experience Level"
//               onChange={handleChange}
//             >
//               {experienceLevels.map((level) => (
//                 <MenuItem key={level} value={level}>
//                   {level}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//           <TextField
//             label="Salary Range"
//             name="salaryRange"
//             value={formData.salaryRange}
//             onChange={handleChange}
//             fullWidth
//           />
//           <TextField
//             label="Job Description"
//             name="description"
//             value={formData.description}
//             onChange={handleChange}
//             multiline
//             rows={4}
//             fullWidth
//           />
//         </Box>
//       );
//     case 1:
//       return (
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//           <FormControl fullWidth>
//             <InputLabel>Skills</InputLabel>
//             <Select
//               multiple
//               name="skills"
//               value={formData.skills}
//               onChange={handleChange}
//               input={<OutlinedInput label="Skills" />}
//               renderValue={(selected) => (
//                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
//                   {selected.map((value) => (
//                     <Chip key={value} label={value} />
//                   ))}
//                 </Box>
//               )}
//               MenuProps={MenuProps}
//             >
//               {skillsList.map((skill) => (
//                 <MenuItem key={skill} value={skill}>
//                   {skill}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//           <FormControl fullWidth>
//             <InputLabel>Workflow</InputLabel>
//             <Select
//               name="workflow"
//               value={formData.workflow}
//               label="Workflow"
//               onChange={handleChange}
//             >
//               {workflows.map((workflow) => (
//                 <MenuItem key={workflow} value={workflow}>
//                   {workflow}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//         </Box>
//       );
//     case 2:
//       return (
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//           <FormControl fullWidth>
//             <InputLabel>Select Template</InputLabel>
//             <Select
//               name="template"
//               value={formData.template}
//               label="Select Template"
//               onChange={handleChange}
//             >
//               {templates.map((template) => (
//                 <MenuItem key={template.id} value={template.id}>
//                   {template.name}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//           {formData.template && (
//             <Paper elevation={2} sx={{ p: 2, mt: 2 }}>
//               <Typography variant="h6" gutterBottom>
//                 {templates.find((t) => t.id === formData.template)?.name} Preview
//               </Typography>
//               <Box
//                 sx={{
//                   p: 2,
//                   border: '1px dashed grey',
//                   minHeight: '200px',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   backgroundColor: '#f9f9f9'
//                 }}
//               >
//                 <Typography variant="body2" color="textSecondary">
//                   {templates.find((t) => t.id === formData.template)?.preview}
//                 </Typography>
//               </Box>
//             </Paper>
//           )}
//         </Box>
//       );
//     default:
//       return 'Unknown step';
//   }
// }

// const JobCreationModal = ({ open, onClose, onCreateJob }) => {
//   const theme = useTheme();
//   const [activeStep, setActiveStep] = useState(0);
//   const [method, setMethod] = useState(null); // 'ai' or 'manual'
//   const [formData, setFormData] = useState({
//     title: '',
//     department: '',
//     location: '',
//     jobType: '',
//     experienceLevel: '',
//     salaryRange: '',
//     description: '',
//     skills: [],
//     workflow: '',
//     template: ''
//   });

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     setFormData({
//       ...formData,
//       [name]: value
//     });
//   };

//   const handleNext = () => {
//     setActiveStep((prevStep) => prevStep + 1);
//   };

//   const handleBack = () => {
//     setActiveStep((prevStep) => prevStep - 1);
//   };

//   const handleCreate = () => {
//     onCreateJob(formData);
//     setActiveStep(0);
//     setMethod(null);
//     setFormData({
//       title: '',
//       department: '',
//       location: '',
//       jobType: '',
//       experienceLevel: '',
//       salaryRange: '',
//       description: '',
//       skills: [],
//       workflow: '',
//       template: ''
//     });
//   };

//   const handleMethodSelect = (selectedMethod) => {
//     setMethod(selectedMethod);
//     setActiveStep(0);
//   };

//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
//       <DialogTitle>
//         {method === null ? 'Create New Job' : `Create Job - ${method === 'ai' ? 'AI Generate' : 'Manual Generate'}`}
//       </DialogTitle>
//       <DialogContent>
//         {method === null ? (
//           <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, py: 2 }}>
//             {/* Job Title and Department first */}
//             <TextField
//               label="Job Title"
//               name="title"
//               value={formData.title}
//               onChange={handleChange}
//               fullWidth
//             />
//             <FormControl fullWidth>
//               <InputLabel>Department</InputLabel>
//               <Select
//                 name="department"
//                 value={formData.department}
//                 label="Department"
//                 onChange={handleChange}
//               >
//                 {departments.map((dept) => (
//                   <MenuItem key={dept} value={dept}>
//                     {dept}
//                   </MenuItem>
//                 ))}
//               </Select>
//             </FormControl>

//             {/* Method selection buttons */}
//             <Typography>Select creation method:</Typography>
//             <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
//               <Button
//                 variant="outlined"
//                 onClick={() => handleMethodSelect('ai')}
//                 sx={{ flex: 1, py: 2 }}
//                 disabled={!formData.title || !formData.department} // ensure required
//               >
//                 AI Generate
//               </Button>
//               <Button
//                 variant="outlined"
//                 onClick={() => handleMethodSelect('manual')}
//                 sx={{ flex: 1, py: 2 }}
//                 disabled={!formData.title || !formData.department} // ensure required
//               >
//                 Manual Generate
//               </Button>
//             </Box>
//           </Box>
//         ) : (
//           <>
//             <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
//               {steps.map((label) => (
//                 <Step key={label}>
//                   <StepLabel>{label}</StepLabel>
//                 </Step>
//               ))}
//             </Stepper>
//             {getStepContent(activeStep, formData, handleChange, theme)}
//           </>
//         )}
//       </DialogContent>
//       <DialogActions>
//         {method === null ? (
//           <Button onClick={onClose}>Cancel</Button>
//         ) : (
//           <>
//             <Button onClick={activeStep === 0 ? () => setMethod(null) : handleBack}>
//               {activeStep === 0 ? 'Back to Methods' : 'Back'}
//             </Button>
//             <Button
//               variant="contained"
//               onClick={activeStep === steps.length - 1 ? handleCreate : handleNext}
//             >
//               {activeStep === steps.length - 1 ? 'Create Job' : 'Next'}
//             </Button>
//           </>
//         )}
//       </DialogActions>
//     </Dialog>
//   );
// };

// export default JobCreationModal;



// File: JobCreationModal.jsx

// import React, { useState, useEffect } from 'react';
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button,
//   Box,
//   Typography,
//   Stepper,
//   Step,
//   StepLabel,
//   TextField,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Select,
//   Chip,
//   Grid,
//   Card,
//   CardActionArea,
//   CardMedia,
//   Autocomplete,
//   Snackbar,
//   Alert,
//   List,
//   ListItem,
//   ListItemText,
//   Divider
// } from '@mui/material';
// import { createJob } from '../../services/job';
// import { getDepartments } from '../../services/department';
// import { getWorkflows } from '../../services/workflow';
// import { createJobStepsFromWorkflow } from '../../services/job';
// import { getAllJobsByHR } from '../../services/job'; // Import the function

// const steps = ['Job Details', 'Skills', 'Template'];

// const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];
// const experienceLevels = ['Entry Level', 'Mid Level', 'Senior Level', 'Executive'];

// const skillsList = [
//   'JavaScript',
//   'React',
//   'Node.js',
//   'Python',
//   'UI/UX Design',
//   'Project Management',
//   'Communication',
//   'Agile Methodology'
// ];

// const templateLinks = [
//   'https://marketplace.canva.com/EAFOp4-qKEM/1/0/1131w/canva-black-and-brown-minimal-company-hiring-free-poster-template-02Lxgu10-oo.jpg',
//   'https://marketplace.canva.com/EAFmX47HrQQ/1/0/568w/canva-blue-illustrative-job-vacancy-announcement-Ha_mnJHUR4k.jpg',
//   'https://tse4.mm.bing.net/th/id/OIP.5TyoSW8q9g-AK7H5hR0LqgHaKD?r=0&cb=ucfimgc2&w=1080&h=1467&rs=1&pid=ImgDetMain&o=7&rm=3',
//   'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjV1BiKchmIMqRps7posUR5HMMMOWOpc_2UPsQQt0oO4GOFlvPaNiGZ9jgn_Lojyd8HCiAMsMHUxa6q0HQITvv14SVNFNAcnOH1tpPWezNDQoLR5RyRkQzyq1kkWvPcSQc1Ryg4fKAwh2Yoq_bNV2boP2tVXWIvYxQHMep8A6tsm7V5jVnGgn0g_4Eg6FO6/w506-h640/IMG_20241118_145259.jpg'
// ];

// function getStepContent(
//   step,
//   formData,
//   handleChange,
//   handleSkillsChange,
//   selectedTemplate,
//   setSelectedTemplate,
//   departments,
//   workflows,
//   workflowsLoading
// ) {
//   switch (step) {
//     case 0:
//       return (
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//           <TextField
//             label="Job Title"
//             name="title"
//             value={formData.title}
//             onChange={handleChange}
//             fullWidth
//             size="small"
//             required
//           />
//           <FormControl fullWidth size="small" required>
//             <InputLabel>Department</InputLabel>
//             <Select
//               name="departmentCode"
//               value={formData.departmentCode}
//               label="Department"
//               onChange={handleChange}
//             >
//               {departments && departments.length > 0 ? (
//                 departments.map((dept) => (
//                   <MenuItem key={dept.departmentCode} value={dept.departmentCode}>
//                     {dept.departmentName}
//                   </MenuItem>
//                 ))
//               ) : (
//                 <MenuItem disabled>No departments available</MenuItem>
//               )}
//             </Select>
//           </FormControl>
//           <TextField
//             label="Location"
//             name="location"
//             value={formData.location}
//             onChange={handleChange}
//             fullWidth
//             size="small"
//           />
//           <FormControl fullWidth size="small">
//             <InputLabel>Job Type</InputLabel>
//             <Select
//               name="jobType"
//               value={formData.jobType}
//               label="Job Type"
//               onChange={handleChange}
//             >
//               {jobTypes.map((type) => (
//                 <MenuItem key={type} value={type}>
//                   {type}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//           <FormControl fullWidth size="small">
//             <InputLabel>Experience Level</InputLabel>
//             <Select
//               name="experienceLevel"
//               value={formData.experienceLevel}
//               label="Experience Level"
//               onChange={handleChange}
//             >
//               {experienceLevels.map((level) => (
//                 <MenuItem key={level} value={level}>
//                   {level}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//           <TextField
//             label="Salary Range"
//             name="salaryRange"
//             type="number"
//             value={formData.salaryRange}
//             onChange={handleChange}
//             fullWidth
//             size="small"
//           />
//           <TextField
//             label="Job Description / Requirements"
//             name="requirements"
//             value={formData.requirements}
//             onChange={handleChange}
//             multiline
//             rows={3}
//             fullWidth
//             size="small"
//           />
//         </Box>
//       );
//     case 1:
//       return (
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//           <Autocomplete
//             multiple
//             freeSolo
//             options={skillsList}
//             value={formData.skills}
//             onChange={handleSkillsChange}
//             renderTags={(value, getTagProps) =>
//               value.map((option, index) => (
//                 <Chip variant="outlined" label={option} {...getTagProps({ index })} />
//               ))
//             }
//             renderInput={(params) => (
//               <TextField
//                 {...params}
//                 label="Skills"
//                 placeholder="Type and press Enter to add skills"
//                 size="small"
//               />
//             )}
//           />
//           <FormControl fullWidth size="small" required>
//             <InputLabel>Workflow</InputLabel>
//             <Select
//               name="workflowToken"
//               value={formData.workflowToken}
//               label="Workflow"
//               onChange={handleChange}
//             >
//               {workflows && workflows.length > 0 ? (
//                 workflows.map((wf) => (
//                   <MenuItem key={wf.workflowToken} value={wf.workflowToken}>
//                     {wf.workflowName}
//                   </MenuItem>
//                 ))
//               ) : (
//                 <MenuItem disabled>
//                   {workflowsLoading ? 'Loading workflows...' : 'No workflows available'}
//                 </MenuItem>
//               )}
//             </Select>
//           </FormControl>
//         </Box>
//       );
//     case 2:
//       return (
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//           <Typography variant="subtitle1" sx={{ fontWeight: 600, fontSize: '0.9rem' }}>
//             Select a template:
//           </Typography>
//           <Grid container spacing={1.5}>
//             {templateLinks.map((link, index) => (
//               <Grid item xs={6} md={3} key={index}>
//                 <Card
//                   sx={{
//                     border: selectedTemplate === index ? '2px solid #1976d2' : '1px solid #e0e0e0',
//                     borderRadius: 1.5,
//                     overflow: 'hidden'
//                   }}
//                 >
//                   <CardActionArea onClick={() => setSelectedTemplate(index)}>
//                     <CardMedia
//                       component="img"
//                       image={link}
//                       alt={`Template ${index + 1}`}
//                       sx={{ height: 120, objectFit: 'cover' }}
//                     />
//                   </CardActionArea>
//                 </Card>
//               </Grid>
//             ))}
//           </Grid>
//         </Box>
//       );
//     default:
//       return 'Unknown step';
//   }
// }

// const JobCreationModal = ({ open, onClose }) => {
//   const [activeStep, setActiveStep] = useState(0);
//   const [method, setMethod] = useState(null);
//   const [selectedTemplate, setSelectedTemplate] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [departments, setDepartments] = useState([]);
//   const [departmentsLoading, setDepartmentsLoading] = useState(false);
//   const [workflows, setWorkflows] = useState([]);
//   const [workflowsLoading, setWorkflowsLoading] = useState(false);
//   const [existingJobs, setExistingJobs] = useState([]); // State for existing jobs
//   const [existingJobsLoading, setExistingJobsLoading] = useState(false); // Loading state for jobs
//   const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
//   const [formData, setFormData] = useState({
//     title: '',
//     departmentCode: '',
//     workflowToken: '',
//     location: '',
//     jobType: '',
//     experienceLevel: '',
//     salaryRange: '',
//     description: '',
//     skills: [],
//     requirements: ''
//   });

//   // Fetch departments, workflows, and existing jobs
//   useEffect(() => {
//     if (open) {
//       const fetchData = async () => {
//         // Fetch departments
//         setDepartmentsLoading(true);
//         try {
//           const adminToken = localStorage.getItem('adminToken') || 'your-admin-token';
//           const response = await getDepartments(adminToken);
//           const depts = response?.departments || [];
//           setDepartments(depts);
//         } catch (error) {
//           console.error('Failed to fetch departments:', error);
//           showSnackbar('Failed to load departments', 'error');
//           setDepartments([]);
//         } finally {
//           setDepartmentsLoading(false);
//         }

//         // Fetch workflows
//         setWorkflowsLoading(true);
//         try {
//           const adminToken = localStorage.getItem('adminToken') || 'your-admin-token';
//           const response = await getWorkflows(adminToken);
//           const wfList = response?.workflows || [];
//           setWorkflows(wfList);
//         } catch (error) {
//           console.error('Failed to fetch workflows:', error);
//           showSnackbar('Failed to load workflows', 'error');
//           setWorkflows([]);
//         } finally {
//           setWorkflowsLoading(false);
//         }

//         // Fetch existing jobs
//         setExistingJobsLoading(true);
//         try {
//           const jobsData = await getAllJobsByHR();
//           if (jobsData && jobsData.jobs) {
//             setExistingJobs(jobsData.jobs);
//           } else {
//             setExistingJobs([]);
//           }
//         } catch (error) {
//           console.error('Failed to fetch existing jobs:', error);
//           showSnackbar('Failed to load existing jobs', 'error');
//           setExistingJobs([]);
//         } finally {
//           setExistingJobsLoading(false);
//         }
//       };

//       fetchData();
//     }
//   }, [open]);

//   const showSnackbar = (message, severity = 'success') => {
//     setSnackbar({ open: true, message, severity });
//   };

//   const handleCloseSnackbar = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSkillsChange = (event, newValue) => {
//     setFormData({ ...formData, skills: newValue });
//   };

//   const handleNext = () => setActiveStep((prev) => prev + 1);
//   const handleBack = () => setActiveStep((prev) => prev - 1);

//   const handleCreate = async () => {
//     if (!formData.title.trim() || !formData.departmentCode || !formData.workflowToken) {
//       showSnackbar('Please fill all required fields', 'error');
//       return;
//     }

//     setLoading(true);
//     try {
//       // ✅ fetch employeeToken from localStorage
//       const employeeToken = localStorage.getItem('employeeToken');

//       const payload = {
//         employeeToken, // required
//         title: formData.title.trim(),
//         departmentCode: formData.departmentCode,
//         workflowToken: formData.workflowToken,
//         description: formData.description || '',
//         location: formData.location || '',
//         experienceLevel: formData.experienceLevel || '',
//         jobType: formData.jobType || '',
//         salaryRange: formData.salaryRange ? Number(formData.salaryRange) : null,
//         requirements: formData.requirements || '',
//         skills: formData.skills || []
//       };

//       const result = await createJob(payload);

//       if (result) {
//         // ✅ Call createJobStepsFromWorkflow using jobToken from createJob
//         if (result.job.jobToken) {
//           try {
//             await createJobStepsFromWorkflow({ jobToken: result.job.jobToken });
//             showSnackbar('Job and steps created successfully!');
//           } catch (err) {
//             console.error('Failed to create job steps:', err);
//             showSnackbar('Job created, but failed to create job steps', 'warning');
//           }
//         } else {
//           showSnackbar('Job created, but jobToken missing', 'warning');
//         }

//         // Refresh the existing jobs list
//         try {
//           const jobsData = await getAllJobsByHR();
//           if (jobsData && jobsData.jobs) {
//             setExistingJobs(jobsData.jobs);
//           }
//         } catch (error) {
//           console.error('Failed to refresh jobs list:', error);
//         }

//         setTimeout(() => {
//           setActiveStep(0);
//           setMethod(null);
//           setSelectedTemplate(null);
//           setFormData({
//             title: '',
//             departmentCode: '',
//             workflowToken: '',
//             location: '',
//             jobType: '',
//             experienceLevel: '',
//             salaryRange: '',
//             description: '',
//             skills: [],
//             requirements: ''
//           });
//           onClose();
//         }, 1500);
//       } else {
//         showSnackbar('Failed to create job', 'error');
//       }
//     } catch (error) {
//       console.error('Job creation error:', error);
//       showSnackbar(error.message || 'Failed to create job', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleMethodSelect = (selectedMethod) => {
//     setMethod(selectedMethod);
//     setActiveStep(0);
//   };

//   return (
//     <>
//       <Dialog
//         open={open}
//         onClose={loading ? undefined : onClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{ sx: { borderRadius: 2 } }}
//       >
//         <DialogTitle
//           sx={{
//             fontWeight: 'bold',
//             fontSize: '1.2rem',
//             borderBottom: '1px solid #f0f0f0',
//             py: 2
//           }}
//         >
//           {method === null
//             ? 'Create New Job'
//             : `Create Job - ${method === 'ai' ? 'AI Generate' : 'Manual Generate'}`}
//         </DialogTitle>
//         <DialogContent sx={{ py: 2 }}>
//           {method === null ? (
//             <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
//               <TextField
//                 label="Job Title"
//                 name="title"
//                 value={formData.title}
//                 onChange={handleChange}
//                 fullWidth
//                 size="small"
//                 required
//               />
//               <FormControl fullWidth size="small" required>
//                 <InputLabel>Department</InputLabel>
//                 <Select
//                   name="departmentCode"
//                   value={formData.departmentCode}
//                   label="Department"
//                   onChange={handleChange}
//                   disabled={departmentsLoading}
//                 >
//                   {departmentsLoading ? (
//                     <MenuItem disabled>Loading departments...</MenuItem>
//                   ) : departments && departments.length > 0 ? (
//                     departments.map((dept) => (
//                       <MenuItem key={dept.departmentCode} value={dept.departmentCode}>
//                         {dept.departmentName}
//                       </MenuItem>
//                     ))
//                   ) : (
//                     <MenuItem disabled>No departments available</MenuItem>
//                   )}
//                 </Select>
//               </FormControl>
//               <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
//                 Select creation method:
//               </Typography>
//               <Box sx={{ display: 'flex', gap: 1.5, mt: 0.5 }}>
//                 <Button
//                   variant="outlined"
//                   onClick={() => handleMethodSelect('ai')}
//                   sx={{ flex: 1, py: 1 }}
//                   disabled={!formData.title.trim() || !formData.departmentCode || departmentsLoading}
//                 >
//                   AI Generate
//                 </Button>
//                 <Button
//                   variant="contained"
//                   onClick={() => handleMethodSelect('manual')}
//                   sx={{ flex: 1, py: 1 }}
//                   disabled={!formData.title.trim() || !formData.departmentCode || departmentsLoading}
//                 >
//                   Manual Generate
//                 </Button>
//               </Box>
              
//               {/* Existing Jobs Section */}
//               <Box sx={{ mt: 3 }}>
//                 <Typography variant="h6" sx={{ mb: 1 }}>
//                   Your Existing Jobs
//                 </Typography>
//                 <Divider sx={{ mb: 2 }} />
//                 {existingJobsLoading ? (
//                   <Typography variant="body2">Loading existing jobs...</Typography>
//                 ) : existingJobs.length > 0 ? (
//                   <List sx={{ maxHeight: 200, overflow: 'auto' }}>
//                     {existingJobs.map((job, index) => (
//                       <ListItem key={index} divider>
//                         <ListItemText
//                           primary={job.title}
//                           secondary={
//                             <Box sx={{ display: 'flex', flexDirection: 'column', mt: 0.5 }}>
//                               <Typography variant="caption">
//                                 Department: {job.departmentName || 'N/A'}
//                               </Typography>
//                               <Typography variant="caption">
//                                 Workflow: {job.workflowName || 'N/A'}
//                               </Typography>
//                               <Typography variant="caption">
//                                 Status: {job.statusName || 'N/A'}
//                               </Typography>
//                             </Box>
//                           }
//                         />
//                       </ListItem>
//                     ))}
//                   </List>
//                 ) : (
//                   <Typography variant="body2">No existing jobs found.</Typography>
//                 )}
//               </Box>
//             </Box>
//           ) : (
//             <>
//               <Stepper activeStep={activeStep} sx={{ mb: 2, mt: 1 }}>
//                 {steps.map((label) => (
//                   <Step key={label}>
//                     <StepLabel sx={{ '& .MuiStepLabel-label': { fontSize: '0.75rem' } }}>
//                       {label}
//                     </StepLabel>
//                   </Step>
//                 ))}
//               </Stepper>
//               {getStepContent(
//                 activeStep,
//                 formData,
//                 handleChange,
//                 handleSkillsChange,
//                 selectedTemplate,
//                 setSelectedTemplate,
//                 departments,
//                 workflows,
//                 workflowsLoading
//               )}
//             </>
//           )}
//         </DialogContent>
//         <DialogActions sx={{ px: 2, py: 1.5, borderTop: '1px solid #f0f0f0' }}>
//           {method === null ? (
//             <Button onClick={onClose} size="small" disabled={loading}>
//               Cancel
//             </Button>
//           ) : (
//             <>
//               <Button
//                 onClick={activeStep === 0 ? () => setMethod(null) : handleBack}
//                 size="small"
//                 disabled={loading}
//               >
//                 {activeStep === 0 ? 'Back to Methods' : 'Back'}
//               </Button>
//               <Button
//                 variant="contained"
//                 onClick={activeStep === steps.length - 1 ? handleCreate : handleNext}
//                 disabled={
//                   (activeStep === 2 && selectedTemplate === null) ||
//                   loading ||
//                   (activeStep === 0 && (!formData.title.trim() || !formData.departmentCode)) ||
//                   (activeStep === 1 && !formData.workflowToken)
//                 }
//                 size="small"
//               >
//                 {loading ? 'Creating...' : activeStep === steps.length - 1 ? 'Create Job' : 'Next'}
//               </Button>
//             </>
//           )}
//         </DialogActions>
//       </Dialog>

//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={4000}
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </>
//   );
// };

// export default JobCreationModal;


//with create job api


// import React, { useState, useEffect } from 'react';
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button,
//   Box,
//   Typography,
//   Stepper,
//   Step,
//   StepLabel,
//   TextField,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Select,
//   Chip,
//   Grid,
//   Card,
//   CardActionArea,
//   Snackbar,
//   Alert,
//   Autocomplete
// } from '@mui/material';
// import { createJob } from '../../services/job';
// import { getDepartments } from '../../services/department';
// import { getWorkflows } from '../../services/workflow';
// import { createJobStepsFromWorkflow } from '../../services/job';
// import { getAllJobsByHR } from '../../services/job';
// import { templates, templateOptions } from './JobPosterTemplates';

// const steps = ['Job Details', 'Skills', 'Template'];

// const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];
// const experienceLevels = ['Entry Level', 'Mid Level', 'Senior Level', 'Executive'];

// const skillsList = [
//   'JavaScript',
//   'React',
//   'Node.js',
//   'Python',
//   'UI/UX Design',
//   'Project Management',
//   'Communication',
//   'Agile Methodology'
// ];

// function getStepContent(
//   step,
//   formData,
//   handleChange,
//   handleSkillsChange,
//   selectedTemplate,
//   setSelectedTemplate,
//   departments,
//   workflows,
//   workflowsLoading
// ) {
//   switch (step) {
//     case 0:
//       return (
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//           <TextField
//             label="Job Title"
//             name="title"
//             value={formData.title}
//             onChange={handleChange}
//             fullWidth
//             size="small"
//             required
//           />
//           <FormControl fullWidth size="small" required>
//             <InputLabel>Department</InputLabel>
//             <Select
//               name="departmentCode"
//               value={formData.departmentCode}
//               label="Department"
//               onChange={handleChange}
//             >
//               {departments && departments.length > 0 ? (
//                 departments.map((dept) => (
//                   <MenuItem key={dept.departmentCode} value={dept.departmentCode}>
//                     {dept.departmentName}
//                   </MenuItem>
//                 ))
//               ) : (
//                 <MenuItem disabled>No departments available</MenuItem>
//               )}
//             </Select>
//           </FormControl>
//           <TextField
//             label="Location"
//             name="location"
//             value={formData.location}
//             onChange={handleChange}
//             fullWidth
//             size="small"
//           />
//           <FormControl fullWidth size="small">
//             <InputLabel>Job Type</InputLabel>
//             <Select
//               name="jobType"
//               value={formData.jobType}
//               label="Job Type"
//               onChange={handleChange}
//             >
//               {jobTypes.map((type) => (
//                 <MenuItem key={type} value={type}>
//                   {type}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//           <FormControl fullWidth size="small">
//             <InputLabel>Experience Level</InputLabel>
//             <Select
//               name="experienceLevel"
//               value={formData.experienceLevel}
//               label="Experience Level"
//               onChange={handleChange}
//             >
//               {experienceLevels.map((level) => (
//                 <MenuItem key={level} value={level}>
//                   {level}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//           <TextField
//             label="Salary Range"
//             name="salaryRange"
//             type="number"
//             value={formData.salaryRange}
//             onChange={handleChange}
//             fullWidth
//             size="small"
//           />
//           <TextField
//             label="Job Description / Requirements"
//             name="requirements"
//             value={formData.requirements}
//             onChange={handleChange}
//             multiline
//             rows={3}
//             fullWidth
//             size="small"
//           />
//         </Box>
//       );
//     case 1:
//       return (
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//           <Autocomplete
//             multiple
//             freeSolo
//             options={skillsList}
//             value={formData.skills}
//             onChange={handleSkillsChange}
//             renderTags={(value, getTagProps) =>
//               value.map((option, index) => (
//                 <Chip variant="outlined" label={option} {...getTagProps({ index })} />
//               ))
//             }
//             renderInput={(params) => (
//               <TextField
//                 {...params}
//                 label="Skills"
//                 placeholder="Type and press Enter to add skills"
//                 size="small"
//               />
//             )}
//           />
//           <FormControl fullWidth size="small" required>
//             <InputLabel>Workflow</InputLabel>
//             <Select
//               name="workflowToken"
//               value={formData.workflowToken}
//               label="Workflow"
//               onChange={handleChange}
//             >
//               {workflows && workflows.length > 0 ? (
//                 workflows.map((wf) => (
//                   <MenuItem key={wf.workflowToken} value={wf.workflowToken}>
//                     {wf.workflowName}
//                   </MenuItem>
//                 ))
//               ) : (
//                 <MenuItem disabled>
//                   {workflowsLoading ? 'Loading workflows...' : 'No workflows available'}
//                 </MenuItem>
//               )}
//             </Select>
//           </FormControl>
//         </Box>
//       );
//     case 2:
//       // Prepare data for the template preview
//       const templateData = {
//         company: "Your Company",
//         jobTitle: formData.title,
//         location: formData.location,
//         experience: formData.experienceLevel,
//         requirements: formData.requirements ? formData.requirements.split('\n').filter(r => r.trim()) : [],
//         footerMessage: "Apply now!",
//         companyLogo: ""
//       };

//       return (
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//           <Typography variant="subtitle1" sx={{ fontWeight: 600, fontSize: '0.9rem' }}>
//             Select a template:
//           </Typography>
//           <Grid container spacing={1.5}>
//             {templateOptions.map((template, index) => {
//               const templateHtml = templates[template.id - 1](templateData);
//               const blob = new Blob([templateHtml], { type: 'text/html' });
//               const url = URL.createObjectURL(blob);
              
//               return (
//                 <Grid item xs={6} md={4} key={index}>
//                   <Card
//                     sx={{
//                       border: selectedTemplate === template.id ? '2px solid #1976d2' : '1px solid #e0e0e0',
//                       borderRadius: 1.5,
//                       overflow: 'hidden'
//                     }}
//                   >
//                     <CardActionArea onClick={() => setSelectedTemplate(template.id)}>
//               <Box
//   sx={{
//     height: 800, // Increase height for better visibility
//     width: "100%",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f5f5f5",
//   }}
// >
//   <iframe
//     src={url}
//     style={{
//       width: "100%",   // take full container width
//       height: "100%",  // take full container height
//       border: "none",
//       pointerEvents: "none",
//     }}
//     title={`Template ${template.id}`}
//   />
// </Box>



//                       <Box sx={{ p: 1, textAlign: 'center' }}>
//                         <Typography variant="body2">{template.name}</Typography>
//                       </Box>
//                     </CardActionArea>
//                   </Card>
//                 </Grid>
//               );
//             })}
//           </Grid>
//         </Box>
//       );
//     default:
//       return 'Unknown step';
//   }
// }

// const JobCreationModal = ({ open, onClose }) => {
//   const [activeStep, setActiveStep] = useState(0);
//   const [method, setMethod] = useState(null);
//   const [selectedTemplate, setSelectedTemplate] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [departments, setDepartments] = useState([]);
//   const [departmentsLoading, setDepartmentsLoading] = useState(false);
//   const [workflows, setWorkflows] = useState([]);
//   const [workflowsLoading, setWorkflowsLoading] = useState(false);
//   const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
//   const [formData, setFormData] = useState({
//     title: '',
//     departmentCode: '',
//     workflowToken: '',
//     location: '',
//     jobType: '',
//     experienceLevel: '',
//     salaryRange: '',
//     description: '',
//     skills: [],
//     requirements: ''
//   });

//   // Fetch departments and workflows
//   useEffect(() => {
//     if (open) {
//       const fetchData = async () => {
//         // Fetch departments
//         setDepartmentsLoading(true);
//         try {
//           const adminToken = localStorage.getItem('adminToken') || 'your-admin-token';
//           const response = await getDepartments(adminToken);
//           const depts = response?.departments || [];
//           setDepartments(depts);
//         } catch (error) {
//           console.error('Failed to fetch departments:', error);
//           showSnackbar('Failed to load departments', 'error');
//           setDepartments([]);
//         } finally {
//           setDepartmentsLoading(false);
//         }

//         // Fetch workflows
//         setWorkflowsLoading(true);
//         try {
//           const adminToken = localStorage.getItem('adminToken') || 'your-admin-token';
//           const response = await getWorkflows(adminToken);
//           const wfList = response?.workflows || [];
//           setWorkflows(wfList);
//         } catch (error) {
//           console.error('Failed to fetch workflows:', error);
//           showSnackbar('Failed to load workflows', 'error');
//           setWorkflows([]);
//         } finally {
//           setWorkflowsLoading(false);
//         }
//       };

//       fetchData();
//     }
//   }, [open]);

//   const showSnackbar = (message, severity = 'success') => {
//     setSnackbar({ open: true, message, severity });
//   };

//   const handleCloseSnackbar = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSkillsChange = (event, newValue) => {
//     setFormData({ ...formData, skills: newValue });
//   };

//   const handleNext = () => setActiveStep((prev) => prev + 1);
//   const handleBack = () => setActiveStep((prev) => prev - 1);

//   const handleCreate = async () => {
//     if (!formData.title.trim() || !formData.departmentCode || !formData.workflowToken) {
//       showSnackbar('Please fill all required fields', 'error');
//       return;
//     }

//     setLoading(true);
//     try {
//       // ✅ fetch employeeToken from localStorage
//       const employeeToken = localStorage.getItem('employeeToken');

//       const payload = {
//         employeeToken, // required
//         title: formData.title.trim(),
//         departmentCode: formData.departmentCode,
//         workflowToken: formData.workflowToken,
//         description: formData.description || '',
//         location: formData.location || '',
//         experienceLevel: formData.experienceLevel || '',
//         jobType: formData.jobType || '',
//         salaryRange: formData.salaryRange ? Number(formData.salaryRange) : null,
//         requirements: formData.requirements || '',
//         skills: formData.skills || [],
//         templateId: selectedTemplate || 1 // Include the selected template ID
//       };

//       const result = await createJob(payload);

//       if (result) {
//         // ✅ Call createJobStepsFromWorkflow using jobToken from createJob
//         if (result.job.jobToken) {
//           try {
//             await createJobStepsFromWorkflow({ jobToken: result.job.jobToken });
//             showSnackbar('Job and steps created successfully!');
//           } catch (err) {
//             console.error('Failed to create job steps:', err);
//             showSnackbar('Job created, but failed to create job steps', 'warning');
//           }
//         } else {
//           showSnackbar('Job created, but jobToken missing', 'warning');
//         }

//         setTimeout(() => {
//           setActiveStep(0);
//           setMethod(null);
//           setSelectedTemplate(null);
//           setFormData({
//             title: '',
//             departmentCode: '',
//             workflowToken: '',
//             location: '',
//             jobType: '',
//             experienceLevel: '',
//             salaryRange: '',
//             description: '',
//             skills: [],
//             requirements: ''
//           });
//           onClose();
//         }, 1500);
//       } else {
//         showSnackbar('Failed to create job', 'error');
//       }
//     } catch (error) {
//       console.error('Job creation error:', error);
//       showSnackbar(error.message || 'Failed to create job', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleMethodSelect = (selectedMethod) => {
//     setMethod(selectedMethod);
//     setActiveStep(0);
//   };

//   return (
//     <>
//       <Dialog
//         open={open}
//         onClose={loading ? undefined : onClose}
//         maxWidth="md"
//         fullWidth
//         PaperProps={{ sx: { borderRadius: 2 } }}
//       >
//         <DialogTitle
//           sx={{
//             fontWeight: 'bold',
//             fontSize: '1.2rem',
//             borderBottom: '1px solid #f0f0f0',
//             py: 2
//           }}
//         >
//           {method === null
//             ? 'Create New Job'
//             : `Create Job - ${method === 'ai' ? 'AI Generate' : 'Manual Generate'}`}
//         </DialogTitle>
//         <DialogContent sx={{ py: 2 }}>
//           {method === null ? (
//             <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
//               <TextField
//                 label="Job Title"
//                 name="title"
//                 value={formData.title}
//                 onChange={handleChange}
//                 fullWidth
//                 size="small"
//                 required
//               />
//               <FormControl fullWidth size="small" required>
//                 <InputLabel>Department</InputLabel>
//                 <Select
//                   name="departmentCode"
//                   value={formData.departmentCode}
//                   label="Department"
//                   onChange={handleChange}
//                   disabled={departmentsLoading}
//                 >
//                   {departmentsLoading ? (
//                     <MenuItem disabled>Loading departments...</MenuItem>
//                   ) : departments && departments.length > 0 ? (
//                     departments.map((dept) => (
//                       <MenuItem key={dept.departmentCode} value={dept.departmentCode}>
//                         {dept.departmentName}
//                       </MenuItem>
//                     ))
//                   ) : (
//                     <MenuItem disabled>No departments available</MenuItem>
//                   )}
//                 </Select>
//               </FormControl>
//               <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
//                 Select creation method:
//               </Typography>
//               <Box sx={{ display: 'flex', gap: 1.5, mt: 0.5 }}>
//                 <Button
//                   variant="outlined"
//                   onClick={() => handleMethodSelect('ai')}
//                   sx={{ flex: 1, py: 1 }}
//                   disabled={!formData.title.trim() || !formData.departmentCode || departmentsLoading}
//                 >
//                   AI Generate
//                 </Button>
//                 <Button
//                   variant="contained"
//                   onClick={() => handleMethodSelect('manual')}
//                   sx={{ flex: 1, py: 1 }}
//                   disabled={!formData.title.trim() || !formData.departmentCode || departmentsLoading}
//                 >
//                   Manual Generate
//                 </Button>
//               </Box>
//             </Box>
//           ) : (
//             <>
//               <Stepper activeStep={activeStep} sx={{ mb: 2, mt: 1 }}>
//                 {steps.map((label) => (
//                   <Step key={label}>
//                     <StepLabel sx={{ '& .MuiStepLabel-label': { fontSize: '0.75rem' } }}>
//                       {label}
//                     </StepLabel>
//                   </Step>
//                 ))}
//               </Stepper>
//               {getStepContent(
//                 activeStep,
//                 formData,
//                 handleChange,
//                 handleSkillsChange,
//                 selectedTemplate,
//                 setSelectedTemplate,
//                 departments,
//                 workflows,
//                 workflowsLoading
//               )}
//             </>
//           )}
//         </DialogContent>
//         <DialogActions sx={{ px: 2, py: 1.5, borderTop: '1px solid #f0f0f0' }}>
//           {method === null ? (
//             <Button onClick={onClose} size="small" disabled={loading}>
//               Cancel
//             </Button>
//           ) : (
//             <>
//               <Button
//                 onClick={activeStep === 0 ? () => setMethod(null) : handleBack}
//                 size="small"
//                 disabled={loading}
//               >
//                 {activeStep === 0 ? 'Back to Methods' : 'Back'}
//               </Button>
//               <Button
//                 variant="contained"
//                 onClick={activeStep === steps.length - 1 ? handleCreate : handleNext}
//                 disabled={
//                   (activeStep === 2 && selectedTemplate === null) ||
//                   loading ||
//                   (activeStep === 0 && (!formData.title.trim() || !formData.departmentCode)) ||
//                   (activeStep === 1 && !formData.workflowToken)
//                 }
//                 size="small"
//               >
//                 {loading ? 'Creating...' : activeStep === steps.length - 1 ? 'Create Job' : 'Next'}
//               </Button>
//             </>
//           )}
//         </DialogActions>
//       </Dialog>

//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={4000}
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </>
//   );
// };

// export default JobCreationModal;
// before ai 


import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Stepper,
  Step,
  StepLabel,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Chip,
  Grid,
  Card,
  CardActionArea,
  Snackbar,
  Alert,
  Autocomplete,
  CircularProgress
} from '@mui/material';
import { createJob } from '../../services/job';
import { getDepartments } from '../../services/department';
import { getWorkflows } from '../../services/workflow';
import { createJobStepsFromWorkflow } from '../../services/job';
import { generateJobDescription } from '../../services/job'; // Import the AI function
import { templates, templateOptions } from './JobPosterTemplates';

const steps = ['Job Details', 'Skills', 'Template'];

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];
const experienceLevels = ['Entry Level', 'Mid Level', 'Senior Level', 'Executive'];

const skillsList = [
  'JavaScript',
  'React',
  'Node.js',
  'Python',
  'UI/UX Design',
  'Project Management',
  'Communication',
  'Agile Methodology'
];

function getStepContent(
  step,
  formData,
  handleChange,
  handleSkillsChange,
  selectedTemplate,
  setSelectedTemplate,
  departments,
  workflows,
  workflowsLoading,
  generatingAI,
  handleAIGenerate
) {
  switch (step) {
    case 0:
      return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Job Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            fullWidth
            size="small"
            required
          />
          <FormControl fullWidth size="small" required>
            <InputLabel>Department</InputLabel>
            <Select
              name="departmentCode"
              value={formData.departmentCode}
              label="Department"
              onChange={handleChange}
            >
              {departments && departments.length > 0 ? (
                departments.map((dept) => (
                  <MenuItem key={dept.departmentCode} value={dept.departmentCode}>
                    {dept.departmentName}
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled>No departments available</MenuItem>
              )}
            </Select>
          </FormControl>
          
          {/* AI Generate Button - Only show when using AI method */}
          {handleAIGenerate && (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Button
                variant="outlined"
                onClick={handleAIGenerate}
                disabled={!formData.title || !formData.experience || generatingAI}
                size="small"
                startIcon={generatingAI ? <CircularProgress size={16} /> : null}
              >
                {generatingAI ? 'Generating...' : 'Generate with AI'}
              </Button>
              {generatingAI && (
                <Typography variant="caption" color="text.secondary">
                  Creating job description...
                </Typography>
              )}
            </Box>
          )}
          
          <TextField
            label="Location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            fullWidth
            size="small"
          />
          <FormControl fullWidth size="small">
            <InputLabel>Job Type</InputLabel>
            <Select
              name="jobType"
              value={formData.jobType}
              label="Job Type"
              onChange={handleChange}
            >
              {jobTypes.map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth size="small">
            <InputLabel>Experience Level</InputLabel>
            <Select
              name="experienceLevel"
              value={formData.experienceLevel}
              label="Experience Level"
              onChange={handleChange}
            >
              {experienceLevels.map((level) => (
                <MenuItem key={level} value={level}>
                  {level}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Salary Range"
            name="salaryRange"
            type="number"
            value={formData.salaryRange}
            onChange={handleChange}
            fullWidth
            size="small"
          />
          <TextField
            label="Job Description / Requirements"
            name="requirements"
            value={formData.requirements}
            onChange={handleChange}
            multiline
            rows={4}
            fullWidth
            size="small"
            placeholder={generatingAI ? "AI is generating content..." : "Enter job requirements or use AI generate"}
          />
        </Box>
      );
    case 1:
      return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Autocomplete
            multiple
            freeSolo
            options={skillsList}
            value={formData.skills}
            onChange={handleSkillsChange}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip variant="outlined" label={option} {...getTagProps({ index })} />
              ))
            }
            renderInput={(params) => (
              <TextField
                {...params}
                label="Skills"
                placeholder="Type and press Enter to add skills"
                size="small"
              />
            )}
          />
          <FormControl fullWidth size="small" required>
            <InputLabel>Workflow</InputLabel>
            <Select
              name="workflowToken"
              value={formData.workflowToken}
              label="Workflow"
              onChange={handleChange}
            >
              {workflows && workflows.length > 0 ? (
                workflows.map((wf) => (
                  <MenuItem key={wf.workflowToken} value={wf.workflowToken}>
                    {wf.workflowName}
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled>
                  {workflowsLoading ? 'Loading workflows...' : 'No workflows available'}
                </MenuItem>
              )}
            </Select>
          </FormControl>
        </Box>
      );
    case 2:
      // Prepare data for the template preview
      const templateData = {
        company: "Your Company",
        jobTitle: formData.title,
        location: formData.location,
        experience: formData.experienceLevel,
        requirements: formData.requirements ? formData.requirements.split('\n').filter(r => r.trim()) : [],
        footerMessage: "Apply now!",
        companyLogo: ""
      };

      return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, fontSize: '0.9rem' }}>
            Select a template:
          </Typography>
          <Grid container spacing={1.5}>
            {templateOptions.map((template, index) => {
              const templateHtml = templates[template.id - 1](templateData);
              const blob = new Blob([templateHtml], { type: 'text/html' });
              const url = URL.createObjectURL(blob);
              
              return (
                <Grid item xs={6} md={4} key={index}>
                  <Card
                    sx={{
                      border: selectedTemplate === template.id ? '2px solid #1976d2' : '1px solid #e0e0e0',
                      borderRadius: 1.5,
                      overflow: 'hidden'
                    }}
                  >
                    <CardActionArea onClick={() => setSelectedTemplate(template.id)}>
                      <Box
                        sx={{
                          height: 800,
                          width: "100%",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          backgroundColor: "#f5f5f5",
                        }}
                      >
                        <iframe
                          src={url}
                          style={{
                            width: "100%",
                            height: "100%",
                            border: "none",
                            pointerEvents: "none",
                          }}
                          title={`Template ${template.id}`}
                        />
                      </Box>
                      <Box sx={{ p: 1, textAlign: 'center' }}>
                        <Typography variant="body2">{template.name}</Typography>
                      </Box>
                    </CardActionArea>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      );
    default:
      return 'Unknown step';
  }
}

const JobCreationModal = ({ open, onClose }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [method, setMethod] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [generatingAI, setGeneratingAI] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [departmentsLoading, setDepartmentsLoading] = useState(false);
  const [workflows, setWorkflows] = useState([]);
  const [workflowsLoading, setWorkflowsLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [formData, setFormData] = useState({
    title: '',
    departmentCode: '',
    workflowToken: '',
    location: '',
    jobType: '',
    experienceLevel: '',
    salaryRange: '',
    description: '',
    skills: [],
    requirements: '',
    experience: ''
  });

  // Fetch departments and workflows
  useEffect(() => {
    if (open) {
      const fetchData = async () => {
        // Fetch departments
        setDepartmentsLoading(true);
        try {
          const adminToken = localStorage.getItem('adminToken') || 'your-admin-token';
          const response = await getDepartments(adminToken);
          const depts = response?.departments || [];
          setDepartments(depts);
        } catch (error) {
          console.error('Failed to fetch departments:', error);
          showSnackbar('Failed to load departments', 'error');
          setDepartments([]);
        } finally {
          setDepartmentsLoading(false);
        }

        // Fetch workflows
        setWorkflowsLoading(true);
        try {
          const adminToken = localStorage.getItem('adminToken') || 'your-admin-token';
          const response = await getWorkflows(adminToken);
          const wfList = response?.workflows || [];
          setWorkflows(wfList);
        } catch (error) {
          console.error('Failed to fetch workflows:', error);
          showSnackbar('Failed to load workflows', 'error');
          setWorkflows([]);
        } finally {
          setWorkflowsLoading(false);
        }
      };

      fetchData();
    }
  }, [open]);

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSkillsChange = (event, newValue) => {
    setFormData({ ...formData, skills: newValue });
  };

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  // AI Generate function
  const handleAIGenerate = async () => {
    if (!formData.title || !formData.experience) {
      showSnackbar('Please enter both job title and experience for AI generation', 'error');
      return;
    }

    setGeneratingAI(true);
    try {
      const result = await generateJobDescription({
        role: formData.title,
        experience: formData.experience
      });

      if (result && result.data && result.data.job_description) {
        const jobDesc = result.data.job_description;
        
        // Update the requirements field with AI-generated content
        let requirementsText = '';
        
        // Format responsibilities
        if (jobDesc.responsibilities && jobDesc.responsibilities.length > 0) {
          requirementsText += 'Responsibilities:\n' + jobDesc.responsibilities.map(resp => `• ${resp}`).join('\n') + '\n\n';
        }
        
        // Format educational qualifications
        if (jobDesc.educational_qualification) {
          requirementsText += 'Educational Qualifications:\n' + jobDesc.educational_qualification + '\n\n';
        }
        
        // Update form data with AI-generated content
        setFormData(prev => ({
          ...prev,
          requirements: requirementsText.trim(),
          // Automatically map skills_required to skills field
          skills: jobDesc.skills_required || []
        }));
        
        showSnackbar('AI job description generated successfully! Skills have been auto-filled.', 'success');
      } else {
        showSnackbar('Failed to generate AI description - Invalid response format', 'error');
      }
    } catch (error) {
      console.error('AI generation error:', error);
      showSnackbar(error.message || 'Failed to generate AI description', 'error');
    } finally {
      setGeneratingAI(false);
    }
  };

  const handleCreate = async () => {
    if (!formData.title.trim() || !formData.departmentCode || !formData.workflowToken) {
      showSnackbar('Please fill all required fields', 'error');
      return;
    }

    setLoading(true);
    try {
      const employeeToken = localStorage.getItem('employeeToken');

      const payload = {
        employeeToken,
        title: formData.title.trim(),
        departmentCode: formData.departmentCode,
        workflowToken: formData.workflowToken,
        description: formData.description || '',
        location: formData.location || '',
        experienceLevel: formData.experienceLevel || '',
        jobType: formData.jobType || '',
        salaryRange: formData.salaryRange ? Number(formData.salaryRange) : null,
        requirements: formData.requirements || '',
        skills: formData.skills || [],
        templateId: selectedTemplate || 1,
        experience: method === 'ai' ? formData.experience : ''
      };

      const result = await createJob(payload);

      if (result) {
        if (result.job.jobToken) {
          try {
            await createJobStepsFromWorkflow({ jobToken: result.job.jobToken });
            showSnackbar('Job and steps created successfully!');
          } catch (err) {
            console.error('Failed to create job steps:', err);
            showSnackbar('Job created, but failed to create job steps', 'warning');
          }
        } else {
          showSnackbar('Job created, but jobToken missing', 'warning');
        }

        setTimeout(() => {
          setActiveStep(0);
          setMethod(null);
          setSelectedTemplate(null);
          setFormData({
            title: '',
            departmentCode: '',
            workflowToken: '',
            location: '',
            jobType: '',
            experienceLevel: '',
            salaryRange: '',
            description: '',
            skills: [],
            requirements: '',
            experience: ''
          });
          onClose();
        }, 1500);
      } else {
        showSnackbar('Failed to create job', 'error');
      }
    } catch (error) {
      console.error('Job creation error:', error);
      showSnackbar(error.message || 'Failed to create job', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleMethodSelect = (selectedMethod) => {
    setMethod(selectedMethod);
    setActiveStep(0);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={loading ? undefined : onClose}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 2 } }}
      >
        <DialogTitle
          sx={{
            fontWeight: 'bold',
            fontSize: '1.2rem',
            borderBottom: '1px solid #f0f0f0',
            py: 2
          }}
        >
          {method === null
            ? 'Create New Job'
            : `Create Job - ${method === 'ai' ? 'AI Generate' : 'Manual Generate'}`}
        </DialogTitle>
        <DialogContent sx={{ py: 2 }}>
          {method === null ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
              <TextField
                label="Job Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                fullWidth
                size="small"
                required
              />
              <FormControl fullWidth size="small" required>
                <InputLabel>Department</InputLabel>
                <Select
                  name="departmentCode"
                  value={formData.departmentCode}
                  label="Department"
                  onChange={handleChange}
                  disabled={departmentsLoading}
                >
                  {departmentsLoading ? (
                    <MenuItem disabled>Loading departments...</MenuItem>
                  ) : departments && departments.length > 0 ? (
                    departments.map((dept) => (
                      <MenuItem key={dept.departmentCode} value={dept.departmentCode}>
                        {dept.departmentName}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled>No departments available</MenuItem>
                  )}
                </Select>
              </FormControl>
              
              {/* Experience Field - Only shown for AI Generate method selection */}
              <TextField
                label="Experience (for AI Generate)"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                fullWidth
                size="small"
                placeholder="e.g., 5+ years in software development"
                helperText="This field will be used for AI-generated job descriptions"
              />
              
              <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
                Select creation method:
              </Typography>
              <Box sx={{ display: 'flex', gap: 1.5, mt: 0.5 }}>
                <Button
                  variant="outlined"
                  onClick={() => handleMethodSelect('ai')}
                  sx={{ flex: 1, py: 1 }}
                  disabled={!formData.title.trim() || !formData.departmentCode || departmentsLoading}
                >
                  AI Generate
                </Button>
                <Button
                  variant="contained"
                  onClick={() => handleMethodSelect('manual')}
                  sx={{ flex: 1, py: 1 }}
                  disabled={!formData.title.trim() || !formData.departmentCode || departmentsLoading}
                >
                  Manual Generate
                </Button>
              </Box>
            </Box>
          ) : (
            <>
              <Stepper activeStep={activeStep} sx={{ mb: 2, mt: 1 }}>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel sx={{ '& .MuiStepLabel-label': { fontSize: '0.75rem' } }}>
                      {label}
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>
              {getStepContent(
                activeStep,
                formData,
                handleChange,
                handleSkillsChange,
                selectedTemplate,
                setSelectedTemplate,
                departments,
                workflows,
                workflowsLoading,
                generatingAI,
                method === 'ai' ? handleAIGenerate : null
              )}
            </>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 2, py: 1.5, borderTop: '1px solid #f0f0f0' }}>
          {method === null ? (
            <Button onClick={onClose} size="small" disabled={loading}>
              Cancel
            </Button>
          ) : (
            <>
              <Button
                onClick={activeStep === 0 ? () => setMethod(null) : handleBack}
                size="small"
                disabled={loading || generatingAI}
              >
                {activeStep === 0 ? 'Back to Methods' : 'Back'}
              </Button>
              <Button
                variant="contained"
                onClick={activeStep === steps.length - 1 ? handleCreate : handleNext}
                disabled={
                  (activeStep === 2 && selectedTemplate === null) ||
                  loading ||
                  generatingAI ||
                  (activeStep === 0 && (!formData.title.trim() || !formData.departmentCode)) ||
                  (activeStep === 1 && !formData.workflowToken)
                }
                size="small"
              >
                {loading ? 'Creating...' : activeStep === steps.length - 1 ? 'Create Job' : 'Next'}
              </Button>
            </>
          )}
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default JobCreationModal;