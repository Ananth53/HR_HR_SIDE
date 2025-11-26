// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Container,
//   Typography,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Chip,
//   Button,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Select,
//   Tab,
//   Tabs,
//   Card,
//   CardContent,
//   Avatar,
//   Stack,
//   Alert,
//   CircularProgress,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Grid
// } from '@mui/material';

// // Mock data for demonstration
// const mockJobs = [
//   { id: 1, title: 'Frontend Developer', resumeCount: 8 },
//   { id: 2, title: 'Backend Developer', resumeCount: 12 },
//   { id: 3, title: 'Full Stack Developer', resumeCount: 6 },
//   { id: 4, title: 'UI/UX Designer', resumeCount: 9 }
// ];

// const mockCandidates = [
//   {
//     id: 1,
//     name: 'John Smith',
//     email: 'john.smith@email.com',
//     phone: '+1 (555) 123-4567',
//     ranking: 92,
//     jobId: 1,
//     status: 'pending',
//     skills: ['React', 'JavaScript', 'TypeScript'],
//     experience: '3 years'
//   },
//   {
//     id: 2,
//     name: 'Sarah Johnson',
//     email: 'sarah.j@email.com',
//     phone: '+1 (555) 987-6543',
//     ranking: 88,
//     jobId: 1,
//     status: 'pending',
//     skills: ['Vue', 'CSS', 'HTML5'],
//     experience: '2 years'
//   },
//   {
//     id: 3,
//     name: 'Michael Chen',
//     email: 'michael.chen@email.com',
//     phone: '+1 (555) 456-7890',
//     ranking: 95,
//     jobId: 1,
//     status: 'pending',
//     skills: ['React', 'Node.js', 'MongoDB'],
//     experience: '4 years'
//   },
//   {
//     id: 4,
//     name: 'Emily Davis',
//     email: 'emily.davis@email.com',
//     phone: '+1 (555) 234-5678',
//     ranking: 85,
//     jobId: 2,
//     status: 'pending',
//     skills: ['Python', 'Django', 'PostgreSQL'],
//     experience: '3 years'
//   }
// ];

// // Tab panel component
// function TabPanel({ children, value, index, ...other }) {
//   return (
//     <div
//       role="tabpanel"
//       hidden={value !== index}
//       id={`candidate-tabpanel-${index}`}
//       aria-labelledby={`candidate-tab-${index}`}
//       {...other}
//     >
//       {value === index && <Box sx={{ py: 2 }}>{children}</Box>}
//     </div>
//   );
// }

// const CandidateSelectionPage = () => {
//   const [selectedJob, setSelectedJob] = useState('');
//   const [tabValue, setTabValue] = useState(0);
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [sendMailDialog, setSendMailDialog] = useState(false);
//   const [selectedCandidate, setSelectedCandidate] = useState(null);

//   // Filter candidates based on selected job and tab
//   const filteredCandidates = candidates.filter(candidate => {
//     if (selectedJob && candidate.jobId !== parseInt(selectedJob)) {
//       return false;
//     }
    
//     switch (tabValue) {
//       case 0: // All candidates
//         return candidate.status === 'pending';
//       case 1: // Selected
//         return candidate.status === 'selected';
//       case 2: // Rejected
//         return candidate.status === 'rejected';
//       default:
//         return true;
//     }
//   });

//   const handleJobChange = (event) => {
//     setSelectedJob(event.target.value);
//   };

//   const handleTabChange = (event, newValue) => {
//     setTabValue(newValue);
//   };

//   const handleSelectCandidate = (candidateId) => {
//     setCandidates(prev => prev.map(candidate =>
//       candidate.id === candidateId 
//         ? { ...candidate, status: 'selected' }
//         : candidate
//     ));
//   };

//   const handleRejectCandidate = (candidateId) => {
//     setCandidates(prev => prev.map(candidate =>
//       candidate.id === candidateId 
//         ? { ...candidate, status: 'rejected' }
//         : candidate
//     ));
//   };

//   const handleOpenMailDialog = (candidate) => {
//     setSelectedCandidate(candidate);
//     setSendMailDialog(true);
//   };

//   const handleCloseMailDialog = () => {
//     setSendMailDialog(false);
//     setSelectedCandidate(null);
//   };

//   const handleSendInterviewMail = () => {
//     // Here you would typically send the email via your backend
//     console.log('Sending interview email to:', selectedCandidate.email);
//     handleCloseMailDialog();
//   };

//   // Initialize candidates data
//   useEffect(() => {
//     setLoading(true);
//     // Simulate API call
//     setTimeout(() => {
//       setCandidates(mockCandidates);
//       setLoading(false);
//     }, 1000);
//   }, []);

//   const getRankingColor = (ranking) => {
//     if (ranking >= 90) return '#4CAF50';
//     if (ranking >= 80) return '#FF9800';
//     return '#F44336';
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'selected': return '#4CAF50';
//       case 'rejected': return '#F44336';
//       default: return '#757575';
//     }
//   };

//   return (
//     <Container maxWidth="xl" sx={{ py: 3 }}>
//       {/* Header */}
//       {/* <Box sx={{ mb: 4 }}>
//         <Typography variant="h5" component="h1" gutterBottom fontWeight="600">
//           Candidate Selection
//         </Typography>
//         <Typography variant="body2" color="text.secondary">
//           Manage shortlisted candidates and their selection process
//         </Typography>
//       </Box> */}

//       {/* Job Selection */}
//       <Card sx={{ mb: 3, boxShadow: 1 }}>
//         <CardContent sx={{ p: 3 }}>
//           <FormControl fullWidth size="small">
//             <InputLabel id="job-select-label">Select Job Position</InputLabel>
//             <Select
//               labelId="job-select-label"
//               value={selectedJob}
//               label="Select Job Position"
//               onChange={handleJobChange}
//             >
//               <MenuItem value="">
//                 <em>All Jobs</em>
//               </MenuItem>
//               {mockJobs.map((job) => (
//                 <MenuItem key={job.id} value={job.id}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
//                     <Typography variant="body2">{job.title}</Typography>
//                     <Chip 
//                       label={job.resumeCount} 
//                       size="small" 
//                       variant="outlined"
//                       sx={{ height: 20, fontSize: '0.75rem' }}
//                     />
//                   </Box>
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//         </CardContent>
//       </Card>

//       {/* Tabs */}
//       <Paper sx={{ width: '100%', mb: 2, boxShadow: 1 }}>
//         <Tabs
//           value={tabValue}
//           onChange={handleTabChange}
//           indicatorColor="primary"
//           textColor="primary"
//           sx={{ 
//             borderBottom: 1, 
//             borderColor: 'divider',
//             '& .MuiTab-root': { 
//               py: 2,
//               minHeight: 'auto'
//             }
//           }}
//         >
//           <Tab 
//             label={
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                 <Typography variant="body2" fontWeight="500">
//                   All Candidates
//                 </Typography>
//                 <Chip 
//                   label={candidates.filter(c => c.status === 'pending').length} 
//                   size="small" 
//                   variant="outlined"
//                   sx={{ height: 20, fontSize: '0.7rem' }}
//                 />
//               </Box>
//             } 
//           />
//           <Tab 
//             label={
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                 <Typography variant="body2" fontWeight="500">
//                   Selected
//                 </Typography>
//                 <Chip 
//                   label={candidates.filter(c => c.status === 'selected').length} 
//                   size="small" 
//                   sx={{ 
//                     height: 20, 
//                     fontSize: '0.7rem',
//                     backgroundColor: '#4CAF50',
//                     color: 'white'
//                   }}
//                 />
//               </Box>
//             } 
//           />
//           <Tab 
//             label={
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                 <Typography variant="body2" fontWeight="500">
//                   Rejected
//                 </Typography>
//                 <Chip 
//                   label={candidates.filter(c => c.status === 'rejected').length} 
//                   size="small" 
//                   sx={{ 
//                     height: 20, 
//                     fontSize: '0.7rem',
//                     backgroundColor: '#F44336',
//                     color: 'white'
//                   }}
//                 />
//               </Box>
//             } 
//           />
//         </Tabs>

//         {/* Tab Panels */}
//         <TabPanel value={tabValue} index={0}>
//           {loading ? (
//             <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
//               <CircularProgress size={32} />
//             </Box>
//           ) : filteredCandidates.length === 0 ? (
//             <Alert severity="info" sx={{ mx: 2 }}>
//               No candidates found for the selected criteria.
//             </Alert>
//           ) : (
//             <TableContainer>
//               <Table sx={{ minWidth: 650 }}>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Candidate</TableCell>
//                     <TableCell sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Contact</TableCell>
//                     <TableCell sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Skills</TableCell>
//                     <TableCell sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Experience</TableCell>
//                     <TableCell align="center" sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Ranking</TableCell>
//                     <TableCell align="center" sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Actions</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {filteredCandidates.map((candidate) => (
//                     <TableRow 
//                       key={candidate.id} 
//                       hover
//                       sx={{ 
//                         '&:last-child td, &:last-child th': { border: 0 },
//                         '&:hover': { backgroundColor: '#f8f9fa' }
//                       }}
//                     >
//                       <TableCell>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                           <Avatar 
//                             sx={{ 
//                               width: 40, 
//                               height: 40, 
//                               bgcolor: '#1976d2',
//                               fontSize: '0.875rem',
//                               fontWeight: '500'
//                             }}
//                           >
//                             {candidate.name.split(' ').map(n => n[0]).join('')}
//                           </Avatar>
//                           <Box>
//                             <Typography variant="body2" fontWeight="500">
//                               {candidate.name}
//                             </Typography>
//                             <Typography variant="caption" color="text.secondary">
//                               {mockJobs.find(job => job.id === candidate.jobId)?.title}
//                             </Typography>
//                           </Box>
//                         </Box>
//                       </TableCell>
//                       <TableCell>
//                         <Box>
//                           <Typography variant="body2" sx={{ mb: 0.5 }}>
//                             {candidate.email}
//                           </Typography>
//                           <Typography variant="caption" color="text.secondary">
//                             {candidate.phone}
//                           </Typography>
//                         </Box>
//                       </TableCell>
//                       <TableCell>
//                         <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
//                           {candidate.skills.slice(0, 3).map((skill, index) => (
//                             <Chip 
//                               key={index} 
//                               label={skill} 
//                               size="small" 
//                               variant="outlined"
//                               sx={{ height: 24, fontSize: '0.7rem' }}
//                             />
//                           ))}
//                           {candidate.skills.length > 3 && (
//                             <Chip 
//                               label={`+${candidate.skills.length - 3}`} 
//                               size="small"
//                               sx={{ height: 24, fontSize: '0.7rem' }}
//                             />
//                           )}
//                         </Stack>
//                       </TableCell>
//                       <TableCell>
//                         <Typography variant="body2">
//                           {candidate.experience}
//                         </Typography>
//                       </TableCell>
//                       <TableCell align="center">
//                         <Box
//                           sx={{
//                             display: 'inline-flex',
//                             alignItems: 'center',
//                             justifyContent: 'center',
//                             width: 60,
//                             height: 28,
//                             borderRadius: 1,
//                             backgroundColor: getRankingColor(candidate.ranking),
//                             color: 'white',
//                             fontSize: '0.75rem',
//                             fontWeight: '600'
//                           }}
//                         >
//                           {candidate.ranking}%
//                         </Box>
//                       </TableCell>
//                       <TableCell align="center">
//                         <Stack direction="row" spacing={1} justifyContent="center">
//                           <Button
//                             variant="contained"
//                             color="success"
//                             size="small"
//                             onClick={() => handleSelectCandidate(candidate.id)}
//                             sx={{ 
//                               minWidth: 80,
//                               fontSize: '0.75rem',
//                               textTransform: 'none'
//                             }}
//                           >
//                             Select
//                           </Button>
//                           <Button
//                             variant="outlined"
//                             color="error"
//                             size="small"
//                             onClick={() => handleRejectCandidate(candidate.id)}
//                             sx={{ 
//                               minWidth: 80,
//                               fontSize: '0.75rem',
//                               textTransform: 'none'
//                             }}
//                           >
//                             Reject
//                           </Button>
//                         </Stack>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           )}
//         </TabPanel>

//         <TabPanel value={tabValue} index={1}>
//           {filteredCandidates.length === 0 ? (
//             <Alert severity="info" sx={{ mx: 2 }}>
//               No selected candidates yet.
//             </Alert>
//           ) : (
//             <TableContainer>
//               <Table sx={{ minWidth: 650 }}>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Candidate</TableCell>
//                     <TableCell sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Contact</TableCell>
//                     <TableCell sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Skills</TableCell>
//                     <TableCell sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Ranking</TableCell>
//                     <TableCell align="center" sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Actions</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {filteredCandidates.map((candidate) => (
//                     <TableRow 
//                       key={candidate.id} 
//                       hover
//                       sx={{ 
//                         '&:last-child td, &:last-child th': { border: 0 },
//                         '&:hover': { backgroundColor: '#f8f9fa' }
//                       }}
//                     >
//                       <TableCell>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                           <Avatar 
//                             sx={{ 
//                               width: 40, 
//                               height: 40, 
//                               bgcolor: '#4CAF50',
//                               fontSize: '0.875rem',
//                               fontWeight: '500'
//                             }}
//                           >
//                             {candidate.name.split(' ').map(n => n[0]).join('')}
//                           </Avatar>
//                           <Box>
//                             <Typography variant="body2" fontWeight="500">
//                               {candidate.name}
//                             </Typography>
//                             <Typography variant="caption" color="text.secondary">
//                               {mockJobs.find(job => job.id === candidate.jobId)?.title}
//                             </Typography>
//                           </Box>
//                         </Box>
//                       </TableCell>
//                       <TableCell>
//                         <Box>
//                           <Typography variant="body2" sx={{ mb: 0.5 }}>
//                             {candidate.email}
//                           </Typography>
//                           <Typography variant="caption" color="text.secondary">
//                             {candidate.phone}
//                           </Typography>
//                         </Box>
//                       </TableCell>
//                       <TableCell>
//                         <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
//                           {candidate.skills.slice(0, 3).map((skill, index) => (
//                             <Chip 
//                               key={index} 
//                               label={skill} 
//                               size="small" 
//                               variant="outlined"
//                               sx={{ height: 24, fontSize: '0.7rem' }}
//                             />
//                           ))}
//                         </Stack>
//                       </TableCell>
//                       <TableCell>
//                         <Box
//                           sx={{
//                             display: 'inline-flex',
//                             alignItems: 'center',
//                             justifyContent: 'center',
//                             width: 60,
//                             height: 28,
//                             borderRadius: 1,
//                             backgroundColor: getRankingColor(candidate.ranking),
//                             color: 'white',
//                             fontSize: '0.75rem',
//                             fontWeight: '600'
//                           }}
//                         >
//                           {candidate.ranking}%
//                         </Box>
//                       </TableCell>
//                       <TableCell align="center">
//                         <Button
//                           variant="contained"
//                           size="small"
//                           onClick={() => handleOpenMailDialog(candidate)}
//                           sx={{ 
//                             minWidth: 120,
//                             fontSize: '0.75rem',
//                             textTransform: 'none'
//                           }}
//                         >
//                           Send Mail
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           )}
//         </TabPanel>

//         <TabPanel value={tabValue} index={2}>
//           {filteredCandidates.length === 0 ? (
//             <Alert severity="info" sx={{ mx: 2 }}>
//               No rejected candidates.
//             </Alert>
//           ) : (
//             <TableContainer>
//               <Table sx={{ minWidth: 650 }}>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Candidate</TableCell>
//                     <TableCell sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Contact</TableCell>
//                     <TableCell sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Skills</TableCell>
//                     <TableCell sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Ranking</TableCell>
//                     <TableCell align="center" sx={{ fontWeight: '600', fontSize: '0.875rem' }}>Status</TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {filteredCandidates.map((candidate) => (
//                     <TableRow 
//                       key={candidate.id} 
//                       hover
//                       sx={{ 
//                         '&:last-child td, &:last-child th': { border: 0 },
//                         '&:hover': { backgroundColor: '#f8f9fa' }
//                       }}
//                     >
//                       <TableCell>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                           <Avatar 
//                             sx={{ 
//                               width: 40, 
//                               height: 40, 
//                               bgcolor: '#757575',
//                               fontSize: '0.875rem',
//                               fontWeight: '500'
//                             }}
//                           >
//                             {candidate.name.split(' ').map(n => n[0]).join('')}
//                           </Avatar>
//                           <Box>
//                             <Typography variant="body2" fontWeight="500">
//                               {candidate.name}
//                             </Typography>
//                             <Typography variant="caption" color="text.secondary">
//                               {mockJobs.find(job => job.id === candidate.jobId)?.title}
//                             </Typography>
//                           </Box>
//                         </Box>
//                       </TableCell>
//                       <TableCell>
//                         <Box>
//                           <Typography variant="body2" sx={{ mb: 0.5 }}>
//                             {candidate.email}
//                           </Typography>
//                           <Typography variant="caption" color="text.secondary">
//                             {candidate.phone}
//                           </Typography>
//                         </Box>
//                       </TableCell>
//                       <TableCell>
//                         <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
//                           {candidate.skills.slice(0, 3).map((skill, index) => (
//                             <Chip 
//                               key={index} 
//                               label={skill} 
//                               size="small" 
//                               variant="outlined"
//                               sx={{ height: 24, fontSize: '0.7rem' }}
//                             />
//                           ))}
//                         </Stack>
//                       </TableCell>
//                       <TableCell>
//                         <Box
//                           sx={{
//                             display: 'inline-flex',
//                             alignItems: 'center',
//                             justifyContent: 'center',
//                             width: 60,
//                             height: 28,
//                             borderRadius: 1,
//                             backgroundColor: getRankingColor(candidate.ranking),
//                             color: 'white',
//                             fontSize: '0.75rem',
//                             fontWeight: '600'
//                           }}
//                         >
//                           {candidate.ranking}%
//                         </Box>
//                       </TableCell>
//                       <TableCell align="center">
//                         <Chip
//                           label="Rejected"
//                           size="small"
//                           sx={{ 
//                             height: 24,
//                             fontSize: '0.7rem',
//                             backgroundColor: '#F44336',
//                             color: 'white'
//                           }}
//                         />
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           )}
//         </TabPanel>
//       </Paper>

//       {/* Send Interview Mail Dialog */}
//       <Dialog 
//         open={sendMailDialog} 
//         onClose={handleCloseMailDialog} 
//         maxWidth="sm" 
//         fullWidth
//         PaperProps={{
//           sx: { borderRadius: 1 }
//         }}
//       >
//         <DialogTitle sx={{ pb: 1 }}>
//           <Typography variant="h6" fontWeight="600">
//             Send Interview Invitation
//           </Typography>
//         </DialogTitle>
//         <DialogContent>
//           {selectedCandidate && (
//             <Box sx={{ pt: 1 }}>
//               <Typography variant="body2" color="text.secondary" gutterBottom>
//                 Candidate:
//               </Typography>
//               <Typography variant="body1" fontWeight="500" gutterBottom>
//                 {selectedCandidate.name}
//               </Typography>
//               <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                 {selectedCandidate.email}
//               </Typography>
              
//               <TextField
//                 fullWidth
//                 multiline
//                 rows={3}
//                 margin="normal"
//                 label="Interview Details"
//                 placeholder="Enter interview date, time, and other details..."
//                 variant="outlined"
//                 size="small"
//               />
//             </Box>
//           )}
//         </DialogContent>
//         <DialogActions sx={{ p: 2, pt: 0 }}>
//           <Button 
//             onClick={handleCloseMailDialog}
//             sx={{ textTransform: 'none' }}
//           >
//             Cancel
//           </Button>
//           <Button 
//             onClick={handleSendInterviewMail} 
//             variant="contained"
//             sx={{ textTransform: 'none' }}
//           >
//             Send Invitation
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Container>
//   );
// };

// export default CandidateSelectionPage;


// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Container,
//   Typography,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Chip,
//   Button,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Select,
//   Tab,
//   Tabs,
//   Card,
//   CardContent,
//   Avatar,
//   Stack,
//   Alert,
//   CircularProgress,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Grid,
//   InputAdornment,
//   IconButton,
//   Divider,
//   CardHeader
// } from '@mui/material';
// import { DatePicker, TimePicker, LocalizationProvider } from '@mui/x-date-pickers';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import { 
//   CalendarToday, 
//   Schedule, 
//   PersonAdd, 
//   Close,
//   Send,
//   Email,
//   AccessTime,
//   Today
// } from '@mui/icons-material';

// // Mock data for demonstration
// const mockDepartments = [
//   { id: 1, name: 'Engineering', jobCount: 3 },
//   { id: 2, name: 'Design', jobCount: 1 },
//   { id: 3, name: 'Marketing', jobCount: 0 },
//   { id: 4, name: 'Sales', jobCount: 0 }
// ];

// const mockJobs = [
//   { id: 1, title: 'Frontend Developer', resumeCount: 8, departmentId: 1, code: 'ENG-FE-001' },
//   { id: 2, title: 'Backend Developer', resumeCount: 12, departmentId: 1, code: 'ENG-BE-002' },
//   { id: 3, title: 'Full Stack Developer', resumeCount: 6, departmentId: 1, code: 'ENG-FS-003' },
//   { id: 4, title: 'UI/UX Designer', resumeCount: 9, departmentId: 2, code: 'DES-UI-001' }
// ];

// const mockCandidates = [
//   {
//     id: 1,
//     name: 'John Smith',
//     email: 'john.smith@email.com',
//     phone: '+1 (555) 123-4567',
//     ranking: 92,
//     jobId: 1,
//     status: 'pending',
//     skills: ['React', 'JavaScript', 'TypeScript'],
//     experience: '3 years'
//   },
//   {
//     id: 2,
//     name: 'Sarah Johnson',
//     email: 'sarah.j@email.com',
//     phone: '+1 (555) 987-6543',
//     ranking: 88,
//     jobId: 1,
//     status: 'pending',
//     skills: ['Vue', 'CSS', 'HTML5'],
//     experience: '2 years'
//   },
//   {
//     id: 3,
//     name: 'Michael Chen',
//     email: 'michael.chen@email.com',
//     phone: '+1 (555) 456-7890',
//     ranking: 95,
//     jobId: 1,
//     status: 'pending',
//     skills: ['React', 'Node.js', 'MongoDB'],
//     experience: '4 years'
//   },
//   {
//     id: 4,
//     name: 'Emily Davis',
//     email: 'emily.davis@email.com',
//     phone: '+1 (555) 234-5678',
//     ranking: 85,
//     jobId: 2,
//     status: 'pending',
//     skills: ['Python', 'Django', 'PostgreSQL'],
//     experience: '3 years'
//   }
// ];

// // Tab panel component
// function TabPanel({ children, value, index, ...other }) {
//   return (
//     <div
//       role="tabpanel"
//       hidden={value !== index}
//       id={`candidate-tabpanel-${index}`}
//       aria-labelledby={`candidate-tab-${index}`}
//       {...other}
//     >
//       {value === index && <Box sx={{ py: 2 }}>{children}</Box>}
//     </div>
//   );
// }

// const CandidateSelectionPage = () => {
//   const [selectedDepartment, setSelectedDepartment] = useState('');
//   const [selectedJob, setSelectedJob] = useState('');
//   const [tabValue, setTabValue] = useState(0);
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [sendMailDialog, setSendMailDialog] = useState(false);
//   const [selectedCandidate, setSelectedCandidate] = useState(null);
//   const [mailData, setMailData] = useState({
//     to: '',
//     cc: '',
//     subject: '',
//     body: '',
//     interviewDate: null,
//     interviewTime: null
//   });

//   // Filter jobs based on selected department
//   const filteredJobs = selectedDepartment 
//     ? mockJobs.filter(job => job.departmentId === parseInt(selectedDepartment))
//     : mockJobs;

//   // Filter candidates based on selected job and tab
//   const filteredCandidates = candidates.filter(candidate => {
//     if (selectedJob && candidate.jobId !== parseInt(selectedJob)) {
//       return false;
//     }
    
//     switch (tabValue) {
//       case 0: // All candidates
//         return candidate.status === 'pending';
//       case 1: // Selected
//         return candidate.status === 'selected';
//       case 2: // Rejected
//         return candidate.status === 'rejected';
//       default:
//         return true;
//     }
//   });

//   const handleDepartmentChange = (event) => {
//     setSelectedDepartment(event.target.value);
//     setSelectedJob(''); // Reset job selection when department changes
//   };

//   const handleJobChange = (event) => {
//     setSelectedJob(event.target.value);
//   };

//   const handleTabChange = (event, newValue) => {
//     setTabValue(newValue);
//   };

//   const handleSelectCandidate = (candidateId) => {
//     setCandidates(prev => prev.map(candidate =>
//       candidate.id === candidateId 
//         ? { ...candidate, status: 'selected' }
//         : candidate
//     ));
//   };

//   const handleRejectCandidate = (candidateId) => {
//     setCandidates(prev => prev.map(candidate =>
//       candidate.id === candidateId 
//         ? { ...candidate, status: 'rejected' }
//         : candidate
//     ));
//   };

//   const handleOpenMailDialog = (candidate) => {
//     setSelectedCandidate(candidate);
//     const jobTitle = mockJobs.find(job => job.id === candidate.jobId)?.title || 'the position';
//     setMailData({
//       to: candidate.email,
//       cc: '',
//       subject: `Interview Invitation - ${jobTitle}`,
//       body: `Dear ${candidate.name},\n\nWe are pleased to invite you for an interview for the position of ${jobTitle}.\n\nPlease find the interview details below:\n\n📅 Date: [Interview Date]\n⏰ Time: [Interview Time]\n📍 Location: Virtual Meeting (Link will be shared)\n\nPlease confirm your availability for this schedule. If the proposed time doesn't work for you, please suggest alternative timings.\n\nWe look forward to speaking with you!\n\nBest regards,\nHiring Team\n[Company Name]`,
//       interviewDate: null,
//       interviewTime: null
//     });
//     setSendMailDialog(true);
//   };

//   const handleCloseMailDialog = () => {
//     setSendMailDialog(false);
//     setSelectedCandidate(null);
//     setMailData({
//       to: '',
//       cc: '',
//       subject: '',
//       body: '',
//       interviewDate: null,
//       interviewTime: null
//     });
//   };

//   const handleMailDataChange = (field, value) => {
//     setMailData(prev => ({
//       ...prev,
//       [field]: value
//     }));
//   };

//   const handleSendInterviewMail = () => {
//     // Validate required fields
//     if (!mailData.to || !mailData.subject || !mailData.body || !mailData.interviewDate || !mailData.interviewTime) {
//       alert('Please fill all required fields including interview date and time.');
//       return;
//     }

//     // Here you would typically send the email via your backend
//     console.log('Sending interview email with details:', {
//       to: mailData.to,
//       cc: mailData.cc,
//       subject: mailData.subject,
//       body: mailData.body,
//       interviewDate: mailData.interviewDate,
//       interviewTime: mailData.interviewTime,
//       candidate: selectedCandidate
//     });

//     // Show success message
//     alert('Interview invitation sent successfully!');
    
//     handleCloseMailDialog();
//   };

//   const handleAddCc = () => {
//     const newCc = prompt('Enter CC email address:');
//     if (newCc) {
//       setMailData(prev => ({
//         ...prev,
//         cc: prev.cc ? `${prev.cc}, ${newCc}` : newCc
//       }));
//     }
//   };

//   // Format date for display
//   const formatDate = (date) => {
//     return date ? new Date(date).toLocaleDateString('en-US', {
//       weekday: 'long',
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric'
//     }) : 'Not set';
//   };

//   // Format time for display
//   const formatTime = (time) => {
//     return time ? new Date(time).toLocaleTimeString('en-US', {
//       hour: '2-digit',
//       minute: '2-digit',
//       hour12: true
//     }) : 'Not set';
//   };

//   // Initialize candidates data
//   useEffect(() => {
//     setLoading(true);
//     // Simulate API call
//     setTimeout(() => {
//       setCandidates(mockCandidates);
//       setLoading(false);
//     }, 1000);
//   }, []);

//   const getRankingColor = (ranking) => {
//     if (ranking >= 90) return '#4CAF50';
//     if (ranking >= 80) return '#FF9800';
//     return '#F44336';
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'selected': return '#4CAF50';
//       case 'rejected': return '#F44336';
//       default: return '#757575';
//     }
//   };

//   return (
//     <LocalizationProvider dateAdapter={AdapterDateFns}>
//       <Container maxWidth="xl" sx={{ py: 3 }}>
//         {/* Department and Job Selection */}
//         <Card sx={{ mb: 3, boxShadow: 2, borderRadius: 2 }}>
//           <CardContent sx={{ p: 4 }}>
//             <Typography variant="h6" fontWeight="600" gutterBottom sx={{ mb: 3, color: 'text.primary' }}>
//               Filter Candidates
//             </Typography>
//             <Grid container spacing={3}>
//               <Grid item xs={12} md={6}>
//                 <FormControl fullWidth>
//                   <InputLabel 
//                     id="department-select-label"
//                     sx={{ 
//                       fontSize: '16px',
//                       fontWeight: '500',
//                     }}
//                   >
//                     Select Department
//                   </InputLabel>
//                   <Select
//                     labelId="department-select-label"
//                     value={selectedDepartment}
//                     label="Select Department"
//                     onChange={handleDepartmentChange}
//                     sx={{
//                       '& .MuiSelect-select': {
//                         padding: '14px 16px',
//                         fontSize: '16px',
//                         height: 'auto',
//                         minHeight: '24px',
//                         display: 'flex',
//                         alignItems: 'center'
//                       },
//                       '& .MuiOutlinedInput-notchedOutline': {
//                         borderColor: 'rgba(0, 0, 0, 0.23)',
//                       },
//                       '&:hover .MuiOutlinedInput-notchedOutline': {
//                         borderColor: 'rgba(0, 0, 0, 0.87)',
//                       },
//                       '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#1976d2',
//                         borderWidth: '2px'
//                       }
//                     }}
//                     MenuProps={{
//                       PaperProps: {
//                         sx: {
//                           maxHeight: 400,
//                           borderRadius: 1,
//                           boxShadow: 3,
//                           marginTop: '8px',
//                           '& .MuiMenuItem-root': {
//                             padding: '12px 16px',
//                             fontSize: '16px',
//                             minHeight: '48px',
//                             display: 'flex',
//                             alignItems: 'center',
//                             '&:hover': {
//                               backgroundColor: 'rgba(0, 0, 0, 0.04)'
//                             }
//                           }
//                         }
//                       }
//                     }}
//                   >
//                     <MenuItem value="">
//                       <em>All Departments</em>
//                     </MenuItem>
//                     {mockDepartments.map((department) => (
//                       <MenuItem key={department.id} value={department.id}>
//                         <Box sx={{ 
//                           display: 'flex', 
//                           justifyContent: 'space-between', 
//                           alignItems: 'center',
//                           width: '100%' 
//                         }}>
//                           <Typography variant="body1" fontWeight="500">
//                             {department.name}
//                           </Typography>
//                           <Chip 
//                             label={department.jobCount} 
//                             size="small" 
//                             variant="outlined"
//                             sx={{ 
//                               height: 24, 
//                               fontSize: '0.75rem',
//                               fontWeight: '600',
//                               minWidth: 32,
//                             }}
//                           />
//                         </Box>
//                       </MenuItem>
//                     ))}
//                   </Select>
//                 </FormControl>
//               </Grid>
//               <Grid item xs={12} md={6}>
//                 <FormControl fullWidth>
//                   <InputLabel 
//                     id="job-select-label"
//                     sx={{ 
//                       fontSize: '16px',
//                       fontWeight: '500',
//                     }}
//                   >
//                     Select Job Position
//                   </InputLabel>
//                   <Select
//                     labelId="job-select-label"
//                     value={selectedJob}
//                     label="Select Job Position"
//                     onChange={handleJobChange}
//                     disabled={selectedDepartment && filteredJobs.length === 0}
//                     sx={{
//                       '& .MuiSelect-select': {
//                         padding: '14px 16px',
//                         fontSize: '16px',
//                         height: 'auto',
//                         minHeight: '24px',
//                         display: 'flex',
//                         alignItems: 'center'
//                       },
//                       '& .MuiOutlinedInput-notchedOutline': {
//                         borderColor: 'rgba(0, 0, 0, 0.23)',
//                       },
//                       '&:hover .MuiOutlinedInput-notchedOutline': {
//                         borderColor: 'rgba(0, 0, 0, 0.87)',
//                       },
//                       '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
//                         borderColor: '#1976d2',
//                         borderWidth: '2px'
//                       },
//                       '&.Mui-disabled': {
//                         backgroundColor: 'rgba(0, 0, 0, 0.04)',
//                         '& .MuiOutlinedInput-notchedOutline': {
//                           borderColor: 'rgba(0, 0, 0, 0.12)',
//                         }
//                       }
//                     }}
//                     MenuProps={{
//                       PaperProps: {
//                         sx: {
//                           maxHeight: 400,
//                           borderRadius: 1,
//                           boxShadow: 3,
//                           marginTop: '8px',
//                           '& .MuiMenuItem-root': {
//                             padding: '12px 16px',
//                             fontSize: '16px',
//                             minHeight: '48px',
//                             '&:hover': {
//                               backgroundColor: 'rgba(0, 0, 0, 0.04)'
//                             }
//                           }
//                         }
//                       }
//                     }}
//                   >
//                     <MenuItem value="">
//                       <em>All Jobs</em>
//                     </MenuItem>
//                     {filteredJobs.map((job) => (
//                       <MenuItem key={job.id} value={job.id}>
//                         <Box sx={{ 
//                           display: 'flex', 
//                           flexDirection: 'column',
//                           width: '100%',
//                           gap: 1
//                         }}>
//                           <Box sx={{ 
//                             display: 'flex', 
//                             justifyContent: 'space-between', 
//                             alignItems: 'center',
//                             width: '100%'
//                           }}>
//                             <Typography variant="body1" fontWeight="500">
//                               {job.title}
//                             </Typography>
//                             <Chip 
//                               label={job.resumeCount} 
//                               size="small" 
//                               variant="outlined"
//                               sx={{ 
//                                 height: 24, 
//                                 fontSize: '0.75rem',
//                                 fontWeight: '600',
//                                 minWidth: 32,
//                               }}
//                             />
//                           </Box>
//                           <Typography 
//                             variant="body2" 
//                             color="text.secondary"
//                             sx={{ 
//                               fontSize: '0.875rem',
//                             }}
//                           >
//                             Job Code: {job.code}
//                           </Typography>
//                         </Box>
//                       </MenuItem>
//                     ))}
//                   </Select>
//                   {selectedDepartment && filteredJobs.length === 0 && (
//                     <Typography 
//                       variant="caption" 
//                       color="text.secondary" 
//                       sx={{ 
//                         mt: 1, 
//                         display: 'block',
//                         fontSize: '0.8rem',
//                         fontStyle: 'italic'
//                       }}
//                     >
//                       No jobs available in the selected department
//                     </Typography>
//                   )}
//                 </FormControl>
//               </Grid>
//             </Grid>
//           </CardContent>
//         </Card>

//         {/* Tabs */}
//         <Paper sx={{ width: '100%', mb: 2, boxShadow: 2, borderRadius: 2 }}>
//           <Tabs
//             value={tabValue}
//             onChange={handleTabChange}
//             indicatorColor="primary"
//             textColor="primary"
//             sx={{ 
//               borderBottom: 1, 
//               borderColor: 'divider',
//               px: 2,
//               '& .MuiTab-root': { 
//                 py: 2.5,
//                 minHeight: 'auto',
//                 fontSize: '0.95rem'
//               }
//             }}
//           >
//             <Tab 
//               label={
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//                   <Typography variant="body1" fontWeight="500">
//                     All Candidates
//                   </Typography>
//                   <Chip 
//                     label={candidates.filter(c => c.status === 'pending').length} 
//                     size="small" 
//                     variant="outlined"
//                     sx={{ 
//                       height: 24, 
//                       fontSize: '0.75rem',
//                       fontWeight: '600',
//                       minWidth: 32
//                     }}
//                   />
//                 </Box>
//               } 
//             />
//             <Tab 
//               label={
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//                   <Typography variant="body1" fontWeight="500">
//                     Selected
//                   </Typography>
//                   <Chip 
//                     label={candidates.filter(c => c.status === 'selected').length} 
//                     size="small" 
//                     sx={{ 
//                       height: 24, 
//                       fontSize: '0.75rem',
//                       fontWeight: '600',
//                       minWidth: 32,
//                       backgroundColor: '#4CAF50',
//                       color: 'white'
//                     }}
//                   />
//                 </Box>
//               } 
//             />
//             <Tab 
//               label={
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//                   <Typography variant="body1" fontWeight="500">
//                     Rejected
//                   </Typography>
//                   <Chip 
//                     label={candidates.filter(c => c.status === 'rejected').length} 
//                     size="small" 
//                     sx={{ 
//                       height: 24, 
//                       fontSize: '0.75rem',
//                       fontWeight: '600',
//                       minWidth: 32,
//                       backgroundColor: '#F44336',
//                       color: 'white'
//                     }}
//                   />
//                 </Box>
//               } 
//             />
//           </Tabs>

//           {/* Tab Panels */}
//           <TabPanel value={tabValue} index={0}>
//             {loading ? (
//               <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
//                 <CircularProgress size={40} />
//               </Box>
//             ) : filteredCandidates.length === 0 ? (
//               <Alert severity="info" sx={{ mx: 3, my: 2 }}>
//                 No candidates found for the selected criteria.
//               </Alert>
//             ) : (
//               <TableContainer>
//                 <Table sx={{ minWidth: 650 }}>
//                   <TableHead>
//                     <TableRow>
//                       <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Candidate</TableCell>
//                       <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Contact</TableCell>
//                       <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Skills</TableCell>
//                       <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Experience</TableCell>
//                       <TableCell align="center" sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Ranking</TableCell>
//                       <TableCell align="center" sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Actions</TableCell>
//                     </TableRow>
//                   </TableHead>
//                   <TableBody>
//                     {filteredCandidates.map((candidate) => (
//                       <TableRow 
//                         key={candidate.id} 
//                         hover
//                         sx={{ 
//                           '&:last-child td, &:last-child th': { border: 0 },
//                           '&:hover': { backgroundColor: '#f8f9fa' }
//                         }}
//                       >
//                         <TableCell sx={{ py: 2 }}>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             <Avatar 
//                               sx={{ 
//                                 width: 44, 
//                                 height: 44, 
//                                 bgcolor: '#1976d2',
//                                 fontSize: '0.9rem',
//                                 fontWeight: '500'
//                               }}
//                             >
//                               {candidate.name.split(' ').map(n => n[0]).join('')}
//                             </Avatar>
//                             <Box>
//                               <Typography variant="body1" fontWeight="500">
//                                 {candidate.name}
//                               </Typography>
//                               <Typography variant="caption" color="text.secondary">
//                                 {mockJobs.find(job => job.id === candidate.jobId)?.title}
//                               </Typography>
//                             </Box>
//                           </Box>
//                         </TableCell>
//                         <TableCell sx={{ py: 2 }}>
//                           <Box>
//                             <Typography variant="body1" sx={{ mb: 0.5 }}>
//                               {candidate.email}
//                             </Typography>
//                             <Typography variant="caption" color="text.secondary">
//                               {candidate.phone}
//                             </Typography>
//                           </Box>
//                         </TableCell>
//                         <TableCell sx={{ py: 2 }}>
//                           <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
//                             {candidate.skills.slice(0, 3).map((skill, index) => (
//                               <Chip 
//                                 key={index} 
//                                 label={skill} 
//                                 size="small" 
//                                 variant="outlined"
//                                 sx={{ 
//                                   height: 26, 
//                                   fontSize: '0.75rem',
//                                   mb: 0.5
//                                 }}
//                               />
//                             ))}
//                             {candidate.skills.length > 3 && (
//                               <Chip 
//                                 label={`+${candidate.skills.length - 3}`} 
//                                 size="small"
//                                 sx={{ 
//                                   height: 26, 
//                                   fontSize: '0.75rem',
//                                   mb: 0.5
//                                 }}
//                               />
//                             )}
//                           </Stack>
//                         </TableCell>
//                         <TableCell sx={{ py: 2 }}>
//                           <Typography variant="body1">
//                             {candidate.experience}
//                           </Typography>
//                         </TableCell>
//                         <TableCell align="center" sx={{ py: 2 }}>
//                           <Box
//                             sx={{
//                               display: 'inline-flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                               width: 64,
//                               height: 30,
//                               borderRadius: 1.5,
//                               backgroundColor: getRankingColor(candidate.ranking),
//                               color: 'white',
//                               fontSize: '0.8rem',
//                               fontWeight: '600'
//                             }}
//                           >
//                             {candidate.ranking}%
//                           </Box>
//                         </TableCell>
//                         <TableCell align="center" sx={{ py: 2 }}>
//                           <Stack direction="row" spacing={1.5} justifyContent="center">
//                             <Button
//                               variant="contained"
//                               color="success"
//                               size="small"
//                               onClick={() => handleSelectCandidate(candidate.id)}
//                               sx={{ 
//                                 minWidth: 90,
//                                 fontSize: '0.8rem',
//                                 textTransform: 'none',
//                                 py: 0.8,
//                                 fontWeight: '500'
//                               }}
//                             >
//                               Select
//                             </Button>
//                             <Button
//                               variant="outlined"
//                               color="error"
//                               size="small"
//                               onClick={() => handleRejectCandidate(candidate.id)}
//                               sx={{ 
//                                 minWidth: 90,
//                                 fontSize: '0.8rem',
//                                 textTransform: 'none',
//                                 py: 0.8,
//                                 fontWeight: '500'
//                               }}
//                             >
//                               Reject
//                             </Button>
//                           </Stack>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </TableContainer>
//             )}
//           </TabPanel>

//           <TabPanel value={tabValue} index={1}>
//             {filteredCandidates.length === 0 ? (
//               <Alert severity="info" sx={{ mx: 3, my: 2 }}>
//                 No selected candidates yet.
//               </Alert>
//             ) : (
//               <TableContainer>
//                 <Table sx={{ minWidth: 650 }}>
//                   <TableHead>
//                     <TableRow>
//                       <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Candidate</TableCell>
//                       <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Contact</TableCell>
//                       <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Skills</TableCell>
//                       <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Ranking</TableCell>
//                       <TableCell align="center" sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Actions</TableCell>
//                     </TableRow>
//                   </TableHead>
//                   <TableBody>
//                     {filteredCandidates.map((candidate) => (
//                       <TableRow 
//                         key={candidate.id} 
//                         hover
//                         sx={{ 
//                           '&:last-child td, &:last-child th': { border: 0 },
//                           '&:hover': { backgroundColor: '#f8f9fa' }
//                         }}
//                       >
//                         <TableCell sx={{ py: 2 }}>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             <Avatar 
//                               sx={{ 
//                                 width: 44, 
//                                 height: 44, 
//                                 bgcolor: '#4CAF50',
//                                 fontSize: '0.9rem',
//                                 fontWeight: '500'
//                               }}
//                             >
//                               {candidate.name.split(' ').map(n => n[0]).join('')}
//                             </Avatar>
//                             <Box>
//                               <Typography variant="body1" fontWeight="500">
//                                 {candidate.name}
//                               </Typography>
//                               <Typography variant="caption" color="text.secondary">
//                                 {mockJobs.find(job => job.id === candidate.jobId)?.title}
//                               </Typography>
//                             </Box>
//                           </Box>
//                         </TableCell>
//                         <TableCell sx={{ py: 2 }}>
//                           <Box>
//                             <Typography variant="body1" sx={{ mb: 0.5 }}>
//                               {candidate.email}
//                             </Typography>
//                             <Typography variant="caption" color="text.secondary">
//                               {candidate.phone}
//                             </Typography>
//                           </Box>
//                         </TableCell>
//                         <TableCell sx={{ py: 2 }}>
//                           <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
//                             {candidate.skills.slice(0, 3).map((skill, index) => (
//                               <Chip 
//                                 key={index} 
//                                 label={skill} 
//                                 size="small" 
//                                 variant="outlined"
//                                 sx={{ 
//                                   height: 26, 
//                                   fontSize: '0.75rem',
//                                   mb: 0.5
//                                 }}
//                               />
//                             ))}
//                           </Stack>
//                         </TableCell>
//                         <TableCell sx={{ py: 2 }}>
//                           <Box
//                             sx={{
//                               display: 'inline-flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                               width: 64,
//                               height: 30,
//                               borderRadius: 1.5,
//                               backgroundColor: getRankingColor(candidate.ranking),
//                               color: 'white',
//                               fontSize: '0.8rem',
//                               fontWeight: '600'
//                             }}
//                           >
//                             {candidate.ranking}%
//                           </Box>
//                         </TableCell>
//                         <TableCell align="center" sx={{ py: 2 }}>
//                           <Button
//                             variant="contained"
//                             size="small"
//                             onClick={() => handleOpenMailDialog(candidate)}
//                             startIcon={<Email />}
//                             sx={{ 
//                               minWidth: 130,
//                               fontSize: '0.8rem',
//                               textTransform: 'none',
//                               py: 0.8,
//                               fontWeight: '500',
//                               background: 'linear-gradient(45deg, #1976d2 30%, #2196f3 90%)',
//                               boxShadow: '0 3px 5px 2px rgba(33, 150, 243, .3)',
//                             }}
//                           >
//                             Send Mail
//                           </Button>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </TableContainer>
//             )}
//           </TabPanel>

//           <TabPanel value={tabValue} index={2}>
//             {filteredCandidates.length === 0 ? (
//               <Alert severity="info" sx={{ mx: 3, my: 2 }}>
//                 No rejected candidates.
//               </Alert>
//             ) : (
//               <TableContainer>
//                 <Table sx={{ minWidth: 650 }}>
//                   <TableHead>
//                     <TableRow>
//                       <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Candidate</TableCell>
//                       <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Contact</TableCell>
//                       <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Skills</TableCell>
//                       <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Ranking</TableCell>
//                       <TableCell align="center" sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Status</TableCell>
//                     </TableRow>
//                   </TableHead>
//                   <TableBody>
//                     {filteredCandidates.map((candidate) => (
//                       <TableRow 
//                         key={candidate.id} 
//                         hover
//                         sx={{ 
//                           '&:last-child td, &:last-child th': { border: 0 },
//                           '&:hover': { backgroundColor: '#f8f9fa' }
//                         }}
//                       >
//                         <TableCell sx={{ py: 2 }}>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             <Avatar 
//                               sx={{ 
//                                 width: 44, 
//                                 height: 44, 
//                                 bgcolor: '#757575',
//                                 fontSize: '0.9rem',
//                                 fontWeight: '500'
//                               }}
//                             >
//                               {candidate.name.split(' ').map(n => n[0]).join('')}
//                             </Avatar>
//                             <Box>
//                               <Typography variant="body1" fontWeight="500">
//                                 {candidate.name}
//                               </Typography>
//                               <Typography variant="caption" color="text.secondary">
//                                 {mockJobs.find(job => job.id === candidate.jobId)?.title}
//                               </Typography>
//                             </Box>
//                           </Box>
//                         </TableCell>
//                         <TableCell sx={{ py: 2 }}>
//                           <Box>
//                             <Typography variant="body1" sx={{ mb: 0.5 }}>
//                               {candidate.email}
//                             </Typography>
//                             <Typography variant="caption" color="text.secondary">
//                               {candidate.phone}
//                             </Typography>
//                           </Box>
//                         </TableCell>
//                         <TableCell sx={{ py: 2 }}>
//                           <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
//                             {candidate.skills.slice(0, 3).map((skill, index) => (
//                               <Chip 
//                                 key={index} 
//                                 label={skill} 
//                                 size="small" 
//                                 variant="outlined"
//                                 sx={{ 
//                                   height: 26, 
//                                   fontSize: '0.75rem',
//                                   mb: 0.5
//                                 }}
//                               />
//                             ))}
//                           </Stack>
//                         </TableCell>
//                         <TableCell sx={{ py: 2 }}>
//                           <Box
//                             sx={{
//                               display: 'inline-flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                               width: 64,
//                               height: 30,
//                               borderRadius: 1.5,
//                               backgroundColor: getRankingColor(candidate.ranking),
//                               color: 'white',
//                               fontSize: '0.8rem',
//                               fontWeight: '600'
//                             }}
//                           >
//                             {candidate.ranking}%
//                           </Box>
//                         </TableCell>
//                         <TableCell align="center" sx={{ py: 2 }}>
//                           <Chip
//                             label="Rejected"
//                             size="small"
//                             sx={{ 
//                               height: 26,
//                               fontSize: '0.75rem',
//                               backgroundColor: '#F44336',
//                               color: 'white',
//                               fontWeight: '500'
//                             }}
//                           />
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </TableContainer>
//             )}
//           </TabPanel>
//         </Paper>

//         {/* Enhanced Send Interview Mail Dialog */}
//         <Dialog 
//           open={sendMailDialog} 
//           onClose={handleCloseMailDialog} 
//           maxWidth="lg" 
//           fullWidth
//           PaperProps={{
//             sx: { 
//               borderRadius: 3,
//               boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
//               minHeight: '600px'
//             }
//           }}
//         >
//           <DialogTitle sx={{ 
//             pb: 2, 
//             pt: 3,
//             background: 'linear-gradient(135deg, #1976d2 0%, #2196f3 100%)',
//             color: 'white',
//             position: 'relative'
//           }}>
//             <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                 <Email sx={{ fontSize: 28 }} />
//                 <Box>
//                   <Typography variant="h5" fontWeight="700">
//                     Send Interview Invitation
//                   </Typography>
//                   <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
//                     Schedule and send interview details to the candidate
//                   </Typography>
//                 </Box>
//               </Box>
//               <IconButton 
//                 onClick={handleCloseMailDialog}
//                 sx={{ 
//                   color: 'white',
//                   '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
//                 }}
//               >
//                 <Close />
//               </IconButton>
//             </Box>
//           </DialogTitle>

//           <DialogContent sx={{ p: 0 }}>
//             {selectedCandidate && (
//               <Box>
//                 {/* Candidate Info Card */}
//                 <Card sx={{ m: 3, mb: 2, border: '1px solid #e0e0e0' }}>
//                   <CardContent sx={{ p: 2.5 }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                       <Avatar 
//                         sx={{ 
//                           width: 50, 
//                           height: 50, 
//                           bgcolor: '#4CAF50',
//                           fontSize: '1rem',
//                           fontWeight: '600'
//                         }}
//                       >
//                         {selectedCandidate.name.split(' ').map(n => n[0]).join('')}
//                       </Avatar>
//                       <Box sx={{ flex: 1 }}>
//                         <Typography variant="h6" fontWeight="600">
//                           {selectedCandidate.name}
//                         </Typography>
//                         <Typography variant="body2" color="text.secondary">
//                           {mockJobs.find(job => job.id === selectedCandidate.jobId)?.title} • {selectedCandidate.email}
//                         </Typography>
//                       </Box>
//                       <Chip 
//                         label="Selected" 
//                         color="success" 
//                         variant="filled"
//                         sx={{ fontWeight: '600' }}
//                       />
//                     </Box>
//                   </CardContent>
//                 </Card>

//                 <Divider />

//                 {/* Email Form */}
//                 <Box sx={{ p: 3 }}>
//                   <Grid container spacing={3}>
//                     {/* Email Details Section */}
//                     <Grid item xs={12} md={8}>
//                       <Typography variant="h6" fontWeight="600" gutterBottom sx={{ color: '#1976d2', mb: 2 }}>
//                         Email Details
//                       </Typography>
                      
//                       <Grid container spacing={2}>
//                         <Grid item xs={12}>
//                           <TextField
//                             fullWidth
//                             label="To"
//                             value={mailData.to}
//                             onChange={(e) => handleMailDataChange('to', e.target.value)}
//                             variant="outlined"
//                             size="medium"
//                             required
//                             InputProps={{
//                               startAdornment: (
//                                 <InputAdornment position="start">
//                                   <Email color="primary" />
//                                 </InputAdornment>
//                               ),
//                             }}
//                           />
//                         </Grid>
                        
//                         <Grid item xs={12}>
//                           <TextField
//                             fullWidth
//                             label="CC"
//                             value={mailData.cc}
//                             onChange={(e) => handleMailDataChange('cc', e.target.value)}
//                             variant="outlined"
//                             size="medium"
//                             InputProps={{
//                               startAdornment: (
//                                 <InputAdornment position="start">
//                                   <PersonAdd color="action" />
//                                 </InputAdornment>
//                               ),
//                               endAdornment: (
//                                 <InputAdornment position="end">
//                                   <IconButton onClick={handleAddCc} size="small">
//                                     <PersonAdd />
//                                   </IconButton>
//                                 </InputAdornment>
//                               ),
//                             }}
//                             placeholder="Add CC email addresses (separate with commas)"
//                           />
//                         </Grid>
                        
//                         <Grid item xs={12}>
//                           <TextField
//                             fullWidth
//                             label="Subject"
//                             value={mailData.subject}
//                             onChange={(e) => handleMailDataChange('subject', e.target.value)}
//                             variant="outlined"
//                             size="medium"
//                             required
//                           />
//                         </Grid>
                        
//                         <Grid item xs={12}>
//                           <TextField
//                             fullWidth
//                             multiline
//                             rows={8}
//                             label="Email Body"
//                             value={mailData.body}
//                             onChange={(e) => handleMailDataChange('body', e.target.value)}
//                             variant="outlined"
//                             size="medium"
//                             required
//                             placeholder="Write your interview invitation email content here..."
//                             sx={{
//                               '& .MuiOutlinedInput-root': {
//                                 fontSize: '0.95rem',
//                                 lineHeight: 1.5
//                               }
//                             }}
//                           />
//                         </Grid>
//                       </Grid>
//                     </Grid>

//                     {/* Schedule Section */}
//                     <Grid item xs={12} md={4}>
//                       <Card sx={{ border: '1px solid #e0e0e0', height: 'fit-content' }}>
//                         <CardHeader
//                           title={
//                             <Typography variant="h6" fontWeight="600" sx={{ color: '#1976d2' }}>
//                               📅 Schedule Interview
//                             </Typography>
//                           }
//                           subheader="Set the date and time for the interview"
//                         />
//                         <CardContent>
//                           <Stack spacing={3}>
//                             <DatePicker
//                               label="Interview Date"
//                               value={mailData.interviewDate}
//                               onChange={(date) => handleMailDataChange('interviewDate', date)}
//                               renderInput={(params) => (
//                                 <TextField
//                                   {...params}
//                                   fullWidth
//                                   required
//                                   InputProps={{
//                                     ...params.InputProps,
//                                     startAdornment: (
//                                       <InputAdornment position="start">
//                                         <Today color="primary" />
//                                       </InputAdornment>
//                                     ),
//                                   }}
//                                 />
//                               )}
//                             />
                            
//                             <TimePicker
//                               label="Interview Time"
//                               value={mailData.interviewTime}
//                               onChange={(time) => handleMailDataChange('interviewTime', time)}
//                               renderInput={(params) => (
//                                 <TextField
//                                   {...params}
//                                   fullWidth
//                                   required
//                                   InputProps={{
//                                     ...params.InputProps,
//                                     startAdornment: (
//                                       <InputAdornment position="start">
//                                         <AccessTime color="primary" />
//                                       </InputAdornment>
//                                     ),
//                                   }}
//                                 />
//                               )}
//                             />

//                             {/* Schedule Preview */}
//                             {(mailData.interviewDate || mailData.interviewTime) && (
//                               <Box sx={{ 
//                                 p: 2, 
//                                 backgroundColor: '#f3f4f6', 
//                                 borderRadius: 1,
//                                 border: '1px solid #e5e7eb'
//                               }}>
//                                 <Typography variant="subtitle2" fontWeight="600" gutterBottom>
//                                   Interview Schedule:
//                                 </Typography>
//                                 <Typography variant="body2" color="text.secondary">
//                                   📅 {formatDate(mailData.interviewDate)}
//                                 </Typography>
//                                 <Typography variant="body2" color="text.secondary">
//                                   ⏰ {formatTime(mailData.interviewTime)}
//                                 </Typography>
//                               </Box>
//                             )}
//                           </Stack>
//                         </CardContent>
//                       </Card>
//                     </Grid>
//                   </Grid>
//                 </Box>
//               </Box>
//             )}
//           </DialogContent>

//           <DialogActions sx={{ 
//             p: 3, 
//             pt: 2,
//             borderTop: '1px solid #e0e0e0',
//             background: '#fafafa'
//           }}>
//             <Button 
//               onClick={handleCloseMailDialog}
//               variant="outlined"
//               startIcon={<Close />}
//               sx={{ 
//                 textTransform: 'none',
//                 fontSize: '1rem',
//                 fontWeight: '500',
//                 px: 3
//               }}
//             >
//               Cancel
//             </Button>
//             <Button 
//               onClick={handleSendInterviewMail} 
//               variant="contained"
//               startIcon={<Send />}
//               sx={{ 
//                 textTransform: 'none',
//                 fontSize: '1rem',
//                 fontWeight: '600',
//                 px: 4,
//                 background: 'linear-gradient(45deg, #1976d2 30%, #2196f3 90%)',
//                 boxShadow: '0 3px 5px 2px rgba(33, 150, 243, .3)',
//                 '&:hover': {
//                   background: 'linear-gradient(45deg, #1565c0 30%, #1e88e5 90%)',
//                 }
//               }}
//             >
//               Send Invitation
//             </Button>
//           </DialogActions>
//         </Dialog>
//       </Container>
//     </LocalizationProvider>
//   );
// };

// export default CandidateSelectionPage;

//old large code 

// CandidateSelectionPage.js
import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Tabs,
  Tab,
  Chip,
  Typography,
  CircularProgress
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

// Import components
import FilterCard from './FilterCard';
import AllCandidatesTab from './AllCandidatesTab';
import SelectedCandidatesTab from './SelectedCandidatesTab';
import RejectedCandidatesTab from './RejectedCandidatesTab';
import SendMailDialog from './SendMailDialog';

// Mock data (same as before)
const mockDepartments = [
  { id: 1, name: 'Engineering', jobCount: 3 },
  { id: 2, name: 'Design', jobCount: 1 },
  { id: 3, name: 'Marketing', jobCount: 0 },
  { id: 4, name: 'Sales', jobCount: 0 }
];

const mockJobs = [
  { id: 1, title: 'Frontend Developer', resumeCount: 8, departmentId: 1, code: 'ENG-FE-001' },
  { id: 2, title: 'Backend Developer', resumeCount: 12, departmentId: 1, code: 'ENG-BE-002' },
  { id: 3, title: 'Full Stack Developer', resumeCount: 6, departmentId: 1, code: 'ENG-FS-003' },
  { id: 4, title: 'UI/UX Designer', resumeCount: 9, departmentId: 2, code: 'DES-UI-001' }
];

const mockCandidates = [
  {
    id: 1,
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 (555) 123-4567',
    ranking: 92,
    jobId: 1,
    status: 'pending',
    skills: ['React', 'JavaScript', 'TypeScript'],
    experience: '3 years'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1 (555) 987-6543',
    ranking: 88,
    jobId: 1,
    status: 'pending',
    skills: ['Vue', 'CSS', 'HTML5'],
    experience: '2 years'
  },
  {
    id: 3,
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '+1 (555) 456-7890',
    ranking: 95,
    jobId: 1,
    status: 'pending',
    skills: ['React', 'Node.js', 'MongoDB'],
    experience: '4 years'
  },
  {
    id: 4,
    name: 'Emily Davis',
    email: 'emily.davis@email.com',
    phone: '+1 (555) 234-5678',
    ranking: 85,
    jobId: 2,
    status: 'pending',
    skills: ['Python', 'Django', 'PostgreSQL'],
    experience: '3 years'
  }
];

// Tab panel component
function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`candidate-tabpanel-${index}`}
      aria-labelledby={`candidate-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 2 }}>{children}</Box>}
    </div>
  );
}

const CandidateSelectionPage = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedJob, setSelectedJob] = useState('');
  const [tabValue, setTabValue] = useState(0);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sendMailDialog, setSendMailDialog] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [mailData, setMailData] = useState({
    to: '',
    cc: '',
    subject: '',
    body: '',
    interviewDate: null,
    interviewTime: null
  });

  // Filter jobs based on selected department
  const filteredJobs = selectedDepartment 
    ? mockJobs.filter(job => job.departmentId === parseInt(selectedDepartment))
    : mockJobs;

  // Filter candidates based on selected job and tab
  const filteredCandidates = candidates.filter(candidate => {
    if (selectedJob && candidate.jobId !== parseInt(selectedJob)) {
      return false;
    }
    
    switch (tabValue) {
      case 0: // All candidates
        return candidate.status === 'pending';
      case 1: // Selected
        return candidate.status === 'selected';
      case 2: // Rejected
        return candidate.status === 'rejected';
      default:
        return true;
    }
  });

  const handleDepartmentChange = (event) => {
    setSelectedDepartment(event.target.value);
    setSelectedJob(''); // Reset job selection when department changes
  };

  const handleJobChange = (event) => {
    setSelectedJob(event.target.value);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleSelectCandidate = (candidateId) => {
    setCandidates(prev => prev.map(candidate =>
      candidate.id === candidateId 
        ? { ...candidate, status: 'selected' }
        : candidate
    ));
  };

  const handleRejectCandidate = (candidateId) => {
    setCandidates(prev => prev.map(candidate =>
      candidate.id === candidateId 
        ? { ...candidate, status: 'rejected' }
        : candidate
    ));
  };

  const handleOpenMailDialog = (candidate) => {
    setSelectedCandidate(candidate);
    const jobTitle = mockJobs.find(job => job.id === candidate.jobId)?.title || 'the position';
    setMailData({
      to: candidate.email,
      cc: '',
      subject: `Interview Invitation - ${jobTitle}`,
      body: `Dear ${candidate.name},\n\nWe are pleased to invite you for an interview for the position of ${jobTitle}.\n\nPlease find the interview details below:\n\n📅 Date: [Interview Date]\n⏰ Time: [Interview Time]\n📍 Location: Virtual Meeting (Link will be shared)\n\nPlease confirm your availability for this schedule. If the proposed time doesn't work for you, please suggest alternative timings.\n\nWe look forward to speaking with you!\n\nBest regards,\nHiring Team\n[Company Name]`,
      interviewDate: null,
      interviewTime: null
    });
    setSendMailDialog(true);
  };

  const handleCloseMailDialog = () => {
    setSendMailDialog(false);
    setSelectedCandidate(null);
    setMailData({
      to: '',
      cc: '',
      subject: '',
      body: '',
      interviewDate: null,
      interviewTime: null
    });
  };

  const handleMailDataChange = (field, value) => {
    setMailData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSendInterviewMail = () => {
    // Validate required fields
    if (!mailData.to || !mailData.subject || !mailData.body || !mailData.interviewDate || !mailData.interviewTime) {
      alert('Please fill all required fields including interview date and time.');
      return;
    }

    // Here you would typically send the email via your backend
    console.log('Sending interview email with details:', {
      to: mailData.to,
      cc: mailData.cc,
      subject: mailData.subject,
      body: mailData.body,
      interviewDate: mailData.interviewDate,
      interviewTime: mailData.interviewTime,
      candidate: selectedCandidate
    });

    // Show success message
    alert('Interview invitation sent successfully!');
    
    handleCloseMailDialog();
  };

  const handleAddCc = () => {
    const newCc = prompt('Enter CC email address:');
    if (newCc) {
      setMailData(prev => ({
        ...prev,
        cc: prev.cc ? `${prev.cc}, ${newCc}` : newCc
      }));
    }
  };

  // Format date for display
  const formatDate = (date) => {
    return date ? new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }) : 'Not set';
  };

  // Format time for display
  const formatTime = (time) => {
    return time ? new Date(time).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }) : 'Not set';
  };

  const getRankingColor = (ranking) => {
    if (ranking >= 90) return '#4CAF50';
    if (ranking >= 80) return '#FF9800';
    return '#F44336';
  };

  // Initialize candidates data
  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setCandidates(mockCandidates);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Container maxWidth="xl" sx={{ py: 3 }}>
        {/* Filter Card Component */}
        <FilterCard
          selectedDepartment={selectedDepartment}
          selectedJob={selectedJob}
          onDepartmentChange={handleDepartmentChange}
          onJobChange={handleJobChange}
          departments={mockDepartments}
          jobs={mockJobs}
          filteredJobs={filteredJobs}
        />

        {/* Tabs */}
        <Paper sx={{ width: '100%', mb: 2, boxShadow: 2, borderRadius: 2 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            indicatorColor="primary"
            textColor="primary"
            sx={{ 
              borderBottom: 1, 
              borderColor: 'divider',
              px: 2,
              '& .MuiTab-root': { 
                py: 2.5,
                minHeight: 'auto',
                fontSize: '0.95rem'
              }
            }}
          >
            <Tab 
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography variant="body1" fontWeight="500">
                    All Candidates
                  </Typography>
                  <Chip 
                    label={candidates.filter(c => c.status === 'pending').length} 
                    size="small" 
                    variant="outlined"
                    sx={{ 
                      height: 24, 
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      minWidth: 32
                    }}
                  />
                </Box>
              } 
            />
            <Tab 
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography variant="body1" fontWeight="500">
                    Selected
                  </Typography>
                  <Chip 
                    label={candidates.filter(c => c.status === 'selected').length} 
                    size="small" 
                    sx={{ 
                      height: 24, 
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      minWidth: 32,
                      backgroundColor: '#4CAF50',
                      color: 'white'
                    }}
                  />
                </Box>
              } 
            />
            <Tab 
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography variant="body1" fontWeight="500">
                    Rejected
                  </Typography>
                  <Chip 
                    label={candidates.filter(c => c.status === 'rejected').length} 
                    size="small" 
                    sx={{ 
                      height: 24, 
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      minWidth: 32,
                      backgroundColor: '#F44336',
                      color: 'white'
                    }}
                  />
                </Box>
              } 
            />
          </Tabs>

          {/* Tab Panels */}
          <TabPanel value={tabValue} index={0}>
            <AllCandidatesTab
              candidates={filteredCandidates}
              jobs={mockJobs}
              loading={loading}
              onSelectCandidate={handleSelectCandidate}
              onRejectCandidate={handleRejectCandidate}
              getRankingColor={getRankingColor}
            />
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <SelectedCandidatesTab
              candidates={filteredCandidates}
              jobs={mockJobs}
              onOpenMailDialog={handleOpenMailDialog}
              getRankingColor={getRankingColor}
            />
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <RejectedCandidatesTab
              candidates={filteredCandidates}
              jobs={mockJobs}
              getRankingColor={getRankingColor}
            />
          </TabPanel>
        </Paper>

        {/* Send Mail Dialog Component */}
        <SendMailDialog
          open={sendMailDialog}
          onClose={handleCloseMailDialog}
          selectedCandidate={selectedCandidate}
          mailData={mailData}
          jobs={mockJobs}
          onMailDataChange={handleMailDataChange}
          onSendInterviewMail={handleSendInterviewMail}
          onAddCc={handleAddCc}
          formatDate={formatDate}
          formatTime={formatTime}
        />
      </Container>
    </LocalizationProvider>
  );
};

export default CandidateSelectionPage;