// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   Container,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Typography,
//   IconButton,
//   TablePagination,
//   CircularProgress,
//   Alert,
//   Snackbar,
//   Chip,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Tabs,
//   Tab,
//   Card
// } from "@mui/material";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import DeleteIcon from "@mui/icons-material/Delete";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
// import CancelIcon from "@mui/icons-material/Cancel";
// import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
// import DescriptionIcon from "@mui/icons-material/Description";
// import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

// const ResumeCollection = () => {
//   // Mock data for job applicants
//   const [applicants, setApplicants] = useState([
//     {
//       id: 1,
//       applicantToken: "APP001",
//       name: "John Doe",
//       email: "john.doe@example.com",
//       phone: "+1 (555) 123-4567",
//       resume: "john_doe_resume.pdf",
//       appliedDate: "2024-01-15",
//       status: "Pending", // Pending, Selected, Rejected
//       jobTitle: "Senior Frontend Developer"
//     },
//     {
//       id: 2,
//       applicantToken: "APP002",
//       name: "Jane Smith",
//       email: "jane.smith@example.com",
//       phone: "+1 (555) 987-6543",
//       resume: "jane_smith_resume.docx",
//       appliedDate: "2024-01-14",
//       status: "Pending",
//       jobTitle: "Product Manager"
//     },
//     {
//       id: 3,
//       applicantToken: "APP003",
//       name: "Mike Johnson",
//       email: "mike.johnson@example.com",
//       phone: "+1 (555) 456-7890",
//       resume: "mike_johnson_resume.pdf",
//       appliedDate: "2024-01-13",
//       status: "Pending",
//       jobTitle: "UX Designer"
//     },
//     {
//       id: 4,
//       applicantToken: "APP004",
//       name: "Sarah Wilson",
//       email: "sarah.wilson@example.com",
//       phone: "+1 (555) 234-5678",
//       resume: "sarah_wilson_resume.pdf",
//       appliedDate: "2024-01-12",
//       status: "Selected",
//       jobTitle: "Backend Engineer"
//     },
//     {
//       id: 5,
//       applicantToken: "APP005",
//       name: "David Brown",
//       email: "david.brown@example.com",
//       phone: "+1 (555) 345-6789",
//       resume: "david_brown_resume.docx",
//       appliedDate: "2024-01-11",
//       status: "Rejected",
//       jobTitle: "Data Scientist"
//     },
//     {
//       id: 6,
//       applicantToken: "APP006",
//       name: "Emily Davis",
//       email: "emily.davis@example.com",
//       phone: "+1 (555) 456-7891",
//       resume: "emily_davis_resume.pdf",
//       appliedDate: "2024-01-10",
//       status: "Selected",
//       jobTitle: "Senior Frontend Developer"
//     }
//   ]);

//   const [loading, setLoading] = useState(false);
//   const [aiSortLoading, setAiSortLoading] = useState(false);
  
//   // Tab state
//   const [currentTab, setCurrentTab] = useState(0);

//   // Pagination state
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);

//   // Resume preview state
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [selectedResume, setSelectedResume] = useState(null);

//   // Snackbar state for notifications
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success"
//   });

//   // Handle tab change
//   const handleTabChange = (event, newValue) => {
//     setCurrentTab(newValue);
//     setPage(0); // Reset to first page when changing tabs
//   };

//   // Filter applicants based on current tab
//   const getFilteredApplicants = () => {
//     switch (currentTab) {
//       case 0: // All resumes
//         return applicants;
//       case 1: // Selected resumes
//         return applicants.filter(applicant => applicant.status === "Selected");
//       case 2: // Rejected resumes
//         return applicants.filter(applicant => applicant.status === "Rejected");
//       default:
//         return applicants;
//     }
//   };

//   // Handle resume preview
//   const handlePreview = (applicant) => {
//     setSelectedResume(applicant);
//     setPreviewOpen(true);
//   };

//   const handleClosePreview = () => {
//     setPreviewOpen(false);
//     setSelectedResume(null);
//   };

//   // Handle select applicant
//   const handleSelect = async (applicant) => {
//     try {
//       setLoading(true);
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 500));
      
//       // Update applicant status locally
//       setApplicants(applicants.map(app => 
//         app.applicantToken === applicant.applicantToken 
//           ? { ...app, status: "Selected" }
//           : app
//       ));
      
//       setSnackbar({
//         open: true,
//         message: "Applicant selected successfully!",
//         severity: "success"
//       });
//     } catch (err) {
//       setSnackbar({
//         open: true,
//         message: "Failed to select applicant",
//         severity: "error"
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle reject applicant
//   const handleReject = async (applicant) => {
//     try {
//       setLoading(true);
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 500));
      
//       // Update applicant status locally
//       setApplicants(applicants.map(app => 
//         app.applicantToken === applicant.applicantToken 
//           ? { ...app, status: "Rejected" }
//           : app
//       ));
      
//       setSnackbar({
//         open: true,
//         message: "Applicant rejected successfully!",
//         severity: "success"
//       });
//     } catch (err) {
//       setSnackbar({
//         open: true,
//         message: "Failed to reject applicant",
//         severity: "error"
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle delete applicant
//   const handleDelete = async (applicant) => {
//     try {
//       setLoading(true);
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 500));
      
//       // Remove applicant from local state
//       setApplicants(applicants.filter(app => app.applicantToken !== applicant.applicantToken));
      
//       setSnackbar({
//         open: true,
//         message: "Applicant deleted successfully!",
//         severity: "success"
//       });
//     } catch (err) {
//       setSnackbar({
//         open: true,
//         message: "Failed to delete applicant",
//         severity: "error"
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle AI Sort functionality
//   const handleAiSort = async () => {
//     try {
//       setAiSortLoading(true);
//       // Simulate AI API call
//       await new Promise(resolve => setTimeout(resolve, 2000));
      
//       // In a real application, this would be the response from AI API
//       // For demo purposes, we'll randomly select some applicants
//       const pendingApplicants = applicants.filter(app => app.status === "Pending");
//       const aiSelectedCount = Math.min(2, pendingApplicants.length); // Select up to 2 applicants
      
//       if (pendingApplicants.length === 0) {
//         setSnackbar({
//           open: true,
//           message: "No pending applicants available for AI sorting",
//           severity: "info"
//         });
//         return;
//       }

//       // Update status for AI-selected applicants
//       const updatedApplicants = applicants.map(applicant => {
//         // Simulate AI selection logic - in real app this would be based on AI analysis
//         if (applicant.status === "Pending" && Math.random() > 0.5) {
//           return { ...applicant, status: "Selected" };
//         }
//         return applicant;
//       });

//       setApplicants(updatedApplicants);
      
//       setSnackbar({
//         open: true,
//         message: `AI has sorted and selected ${aiSelectedCount} applicants!`,
//         severity: "success"
//       });
//     } catch (err) {
//       setSnackbar({
//         open: true,
//         message: "AI sorting failed. Please try again.",
//         severity: "error"
//       });
//     } finally {
//       setAiSortLoading(false);
//     }
//   };

//   // Handle pagination
//   const handleChangePage = (event, newPage) => {
//     setPage(newPage);
//   };

//   const handleChangeRowsPerPage = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setPage(0);
//   };

//   // Close snackbar
//   const handleCloseSnackbar = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   // Get status chip color
//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Selected":
//         return "success";
//       case "Rejected":
//         return "error";
//       case "Pending":
//         return "warning";
//       default:
//         return "default";
//     }
//   };

//   // Calculate the applicants to display based on pagination and current tab
//   const filteredApplicants = getFilteredApplicants();
//   const displayedApplicants = filteredApplicants.slice(
//     page * rowsPerPage,
//     page * rowsPerPage + rowsPerPage
//   );

//   // Get file icon based on file extension
//   const getFileIcon = (fileName) => {
//     if (fileName?.toLowerCase().endsWith('.pdf')) {
//       return <PictureAsPdfIcon color="error" />;
//     }
//     return <DescriptionIcon color="primary" />;
//   };

//   return (
//     <Container maxWidth="lg" sx={{ py: 4 }}>
//       <Box className="space-y-6">
//         {/* Header with AI Sort Button */}
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//           <Box /> {/* Empty box to push button to right */}
//           <Button
//             variant="contained"
//             startIcon={<AutoAwesomeIcon />}
//             onClick={handleAiSort}
//             disabled={aiSortLoading}
//             sx={{
//               backgroundColor: '#6d28d9',
//               '&:hover': {
//                 backgroundColor: '#5b21b6',
//               },
//             }}
//           >
//             {aiSortLoading ? <CircularProgress size={24} /> : 'Sort Resumes with AI'}
//           </Button>
//         </Box>

//         {/* Tabs - Proper tab styling */}
//         <Paper 
//           elevation={0} 
//           sx={{ 
//             mb: 2,
//             borderBottom: 1,
//             borderColor: 'divider',
//             backgroundColor: 'transparent'
//           }}
//         >
//           <Tabs 
//             value={currentTab} 
//             onChange={handleTabChange}
//             indicatorColor="primary"
//             textColor="primary"
//             sx={{
//               minHeight: '48px',
//               '& .MuiTab-root': {
//                 textTransform: 'none',
//                 fontWeight: 600,
//                 fontSize: '0.875rem',
//                 minHeight: '48px',
//                 padding: '12px 16px',
//                 '&.Mui-selected': {
//                   color: 'primary.main',
//                 }
//               }
//             }}
//           >
//             <Tab 
//               label={
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                   <span>All Resumes</span>
//                   <Chip 
//                     label={applicants.length} 
//                     size="small" 
//                     color="default"
//                     variant="outlined"
//                     sx={{ height: '20px', fontSize: '0.75rem' }}
//                   />
//                 </Box>
//               } 
//             />
//             <Tab 
//               label={
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                   <span>Selected</span>
//                   <Chip 
//                     label={applicants.filter(app => app.status === "Selected").length} 
//                     size="small" 
//                     color="success"
//                     variant="outlined"
//                     sx={{ height: '20px', fontSize: '0.75rem' }}
//                   />
//                 </Box>
//               } 
//             />
//             <Tab 
//               label={
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                   <span>Rejected</span>
//                   <Chip 
//                     label={applicants.filter(app => app.status === "Rejected").length} 
//                     size="small" 
//                     color="error"
//                     variant="outlined"
//                     sx={{ height: '20px', fontSize: '0.75rem' }}
//                   />
//                 </Box>
//               } 
//             />
//           </Tabs>
//         </Paper>
        
//         {/* Table Card */}
//         <Card elevation={2}>
//           <TableContainer>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ backgroundColor: "primary.main" }}>
//                   <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                     Applicant Name
//                   </TableCell>
//                   <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                     Contact Info
//                   </TableCell>
//                   <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                     Applied For
//                   </TableCell>
//                   <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                     Applied Date
//                   </TableCell>
//                   <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                     Status
//                   </TableCell>
//                   <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                     Resume
//                   </TableCell>
//                   <TableCell sx={{ color: "white", fontWeight: "bold" }} align="center">
//                     Actions
//                   </TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {filteredApplicants.length === 0 ? (
//                   <TableRow>
//                     <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
//                       <Typography variant="body1" color="textSecondary">
//                         {currentTab === 0 
//                           ? "No applicants available" 
//                           : currentTab === 1 
//                             ? "No selected applicants" 
//                             : "No rejected applicants"}
//                       </Typography>
//                     </TableCell>
//                   </TableRow>
//                 ) : (
//                   displayedApplicants.map((applicant) => (
//                     <TableRow key={applicant.applicantToken || applicant.id} hover>
//                       <TableCell>
//                         <Typography variant="subtitle1" fontWeight="medium">
//                           {applicant.name}
//                         </Typography>
//                       </TableCell>
//                       <TableCell>
//                         <Box>
//                           <Typography variant="body2" color="textSecondary">
//                             {applicant.email}
//                           </Typography>
//                           <Typography variant="body2" color="textSecondary">
//                             {applicant.phone}
//                           </Typography>
//                         </Box>
//                       </TableCell>
//                       <TableCell>{applicant.jobTitle}</TableCell>
//                       <TableCell>
//                         {applicant.appliedDate ? new Date(applicant.appliedDate).toLocaleDateString() : 'N/A'}
//                       </TableCell>
//                       <TableCell>
//                         <Chip 
//                           label={applicant.status}
//                           color={getStatusColor(applicant.status)}
//                           size="small"
//                           variant={applicant.status === "Pending" ? "outlined" : "filled"}
//                         />
//                       </TableCell>
//                       <TableCell>
//                         <Button
//                           startIcon={getFileIcon(applicant.resume)}
//                           onClick={() => handlePreview(applicant)}
//                           size="small"
//                           variant="outlined"
//                         >
//                           View Resume
//                         </Button>
//                       </TableCell>
//                       <TableCell align="center">
//                         <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
//                           <IconButton
//                             color="success"
//                             size="small"
//                             onClick={() => handleSelect(applicant)}
//                             disabled={loading || applicant.status === "Selected"}
//                             title="Select Applicant"
//                           >
//                             <CheckCircleIcon />
//                           </IconButton>
//                           <IconButton
//                             color="error"
//                             size="small"
//                             onClick={() => handleReject(applicant)}
//                             disabled={loading || applicant.status === "Rejected"}
//                             title="Reject Applicant"
//                           >
//                             <CancelIcon />
//                           </IconButton>
//                           <IconButton
//                             color="error"
//                             size="small"
//                             onClick={() => handleDelete(applicant)}
//                             disabled={loading}
//                             title="Delete Applicant"
//                           >
//                             <DeleteIcon />
//                           </IconButton>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ))
//                 )}
//               </TableBody>
//             </Table>
//           </TableContainer>
          
//           {/* Only show pagination if there are applicants */}
//           {filteredApplicants.length > 0 && (
//             <TablePagination
//               rowsPerPageOptions={[5, 10, 25]}
//               component="div"
//               count={filteredApplicants.length}
//               rowsPerPage={rowsPerPage}
//               page={page}
//               onPageChange={handleChangePage}
//               onRowsPerPageChange={handleChangeRowsPerPage}
//               sx={{
//                 borderTop: "1px solid",
//                 borderColor: "divider",
//               }}
//             />
//           )}
//         </Card>
//       </Box>

//       {/* Resume Preview Dialog */}
//       <Dialog
//         open={previewOpen}
//         onClose={handleClosePreview}
//         maxWidth="md"
//         fullWidth
//       >
//         <DialogTitle>
//           Resume Preview - {selectedResume?.name}
//         </DialogTitle>
//         <DialogContent>
//           {selectedResume && (
//             <Box sx={{ py: 2 }}>
//               <Typography variant="h6" gutterBottom>
//                 Applicant Information
//               </Typography>
//               <Box sx={{ mb: 3 }}>
//                 <Typography><strong>Name:</strong> {selectedResume.name}</Typography>
//                 <Typography><strong>Email:</strong> {selectedResume.email}</Typography>
//                 <Typography><strong>Phone:</strong> {selectedResume.phone}</Typography>
//                 <Typography><strong>Applied For:</strong> {selectedResume.jobTitle}</Typography>
//                 <Typography><strong>Applied Date:</strong> {new Date(selectedResume.appliedDate).toLocaleDateString()}</Typography>
//               </Box>
              
//               <Typography variant="h6" gutterBottom>
//                 Resume Preview
//               </Typography>
//               <Paper 
//                 variant="outlined" 
//                 sx={{ 
//                   p: 3, 
//                   backgroundColor: 'grey.50',
//                   minHeight: '300px',
//                   display: 'flex',
//                   flexDirection: 'column',
//                   alignItems: 'center',
//                   justifyContent: 'center'
//                 }}
//               >
//                 <Box sx={{ textAlign: 'center', mb: 2 }}>
//                   {getFileIcon(selectedResume.resume)}
//                   <Typography variant="h6" sx={{ mt: 1 }}>
//                     {selectedResume.resume}
//                   </Typography>
//                 </Box>
//                 <Typography variant="body2" color="textSecondary" align="center">
//                   This is a simulated resume preview. In a real application, 
//                   this would display the actual resume content or provide a download link.
//                 </Typography>
//                 <Button 
//                   variant="contained" 
//                   sx={{ mt: 2 }}
//                   // In real app, this would download the actual file
//                   onClick={() => alert(`Downloading ${selectedResume.resume}`)}
//                 >
//                   Download Resume
//                 </Button>
//               </Paper>
//             </Box>
//           )}
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClosePreview}>Close</Button>
//         </DialogActions>
//       </Dialog>

//       {/* Loading overlay */}
//       {(loading || aiSortLoading) && (
//         <Box
//           sx={{
//             position: 'fixed',
//             top: 0,
//             left: 0,
//             right: 0,
//             bottom: 0,
//             backgroundColor: 'rgba(0, 0, 0, 0.5)',
//             display: 'flex',
//             justifyContent: 'center',
//             alignItems: 'center',
//             zIndex: 9999
//           }}
//         >
//           <CircularProgress sx={{ color: 'white' }} />
//         </Box>
//       )}

//       {/* Snackbar for notifications */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// };

// export default ResumeCollection;


// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   Container,
//   Card,
//   Grid,
//   Typography,
//   Avatar,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   TextField,
//   InputAdornment,
//   Chip,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   TablePagination,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   Tabs,
//   Tab,
//   List,
//   ListItem,
//   ListItemText,
//   ListItemIcon,
//   Divider,
//   alpha,
//   useTheme
// } from "@mui/material";

// import {
//   Work,
//   History,
//   AutoAwesome,
//   FolderZip,
//   Email,
//   Phone,
//   CalendarToday,
//   Visibility,
//   CheckCircle,
//   Cancel,
//   Delete,
//   CloudUpload,
//   PictureAsPdf,
//   Description,
//   Download,
//   Search,
//   FilterList,
//   Person,
//   LocationOn,
//   BusinessCenter
// } from "@mui/icons-material";

// const ResumeCollection = () => {
//   const theme = useTheme();
  
//   // Mock jobs
//   const [jobs, setJobs] = useState([
//     { id: 1, title: "Frontend Developer", department: "Engineering", applicantsCount: 100, postedDate: "2024-01-01", status: "Active" },
//     { id: 2, title: "Backend Developer", department: "Engineering", applicantsCount: 85, postedDate: "2024-01-05", status: "Active" },
//     { id: 3, title: "UX Designer", department: "Design", applicantsCount: 45, postedDate: "2024-01-10", status: "Active" },
//     { id: 4, title: "Product Manager", department: "Product", applicantsCount: 62, postedDate: "2024-01-08", status: "Active" }
//   ]);

//   // Mock applicants
//   const [applicants, setApplicants] = useState([
//     { id: 1, applicantToken: "APP001", name: "John Doe", email: "john.doe@example.com", phone: "+1 (555) 123-4567", resume: "john_doe_resume.pdf", appliedDate: "2024-01-15", status: "Pending", jobId: 1, jobTitle: "Frontend Developer", experience: "5 years", location: "New York, NY", skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5"] },
//     { id: 2, applicantToken: "APP002", name: "Jane Smith", email: "jane.smith@example.com", phone: "+1 (555) 987-6543", resume: "jane_smith_resume.docx", appliedDate: "2024-01-14", status: "Pending", jobId: 1, jobTitle: "Frontend Developer", experience: "3 years", location: "San Francisco, CA", skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX"] },
//     { id: 3, applicantToken: "APP003", name: "Mike Johnson", email: "mike.johnson@example.com", phone: "+1 (555) 456-7890", resume: "mike_johnson_resume.pdf", appliedDate: "2024-01-13", status: "Selected", jobId: 2, jobTitle: "Backend Developer", experience: "4 years", location: "Austin, TX", skills: ["Node.js", "Python", "MongoDB", "AWS", "Docker"] },
//     { id: 4, applicantToken: "APP004", name: "Sarah Wilson", email: "sarah.wilson@example.com", phone: "+1 (555) 234-5678", resume: "sarah_wilson_resume.pdf", appliedDate: "2024-01-12", status: "Rejected", jobId: 1, jobTitle: "Frontend Developer", experience: "2 years", location: "Chicago, IL", skills: ["React", "CSS", "JavaScript", "Bootstrap"] },
//     { id: 5, applicantToken: "APP005", name: "David Brown", email: "david.brown@example.com", phone: "+1 (555) 345-6789", resume: "david_brown_resume.docx", appliedDate: "2024-01-11", status: "Selected", jobId: 3, jobTitle: "UX Designer", experience: "6 years", location: "Seattle, WA", skills: ["Figma", "UI Design", "User Research", "Prototyping"] }
//   ]);

//   const [selectedJob, setSelectedJob] = useState("");
//   const [selectedApplicants, setSelectedApplicants] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [selectedResume, setSelectedResume] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [currentTab, setCurrentTab] = useState(0);

//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

//   // Handlers
//   const handleJobSelect = (e) => {
//     setSelectedJob(e.target.value);
//     setSelectedApplicants([]);
//     setPage(0);
//   };

//   const handleApplicantSelect = (token) => {
//     setSelectedApplicants(prev => 
//       prev.includes(token) ? prev.filter(t => t !== token) : [...prev, token]
//     );
//   };

//   const handleSelectAll = () => {
//     const currentPageTokens = displayedApplicants.map(a => a.applicantToken);
//     setSelectedApplicants(
//       selectedApplicants.length === currentPageTokens.length ? [] : currentPageTokens
//     );
//   };

//   const handleChangePage = (event, newPage) => setPage(newPage);
  
//   const handleChangeRowsPerPage = (event) => { 
//     setRowsPerPage(parseInt(event.target.value, 10)); 
//     setPage(0); 
//   };

//   const showSnackbar = (msg, sev) => setSnackbar({ open: true, message: msg, severity: sev });
//   const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

//   const getFilteredApplicants = () => {
//     if (!selectedJob) return [];
//     let filtered = applicants.filter(a => a.jobId === parseInt(selectedJob));
    
//     if (searchTerm) {
//       filtered = filtered.filter(a => 
//         a.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//         a.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
//         a.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
//       );
//     }
    
//     if (statusFilter !== "all") {
//       filtered = filtered.filter(a => a.status === statusFilter);
//     }
    
//     return filtered;
//   };

//   const displayedApplicants = getFilteredApplicants().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );
  
//   const selectedJobData = jobs.find(job => job.id === parseInt(selectedJob));
  
//   const statusCounts = {
//     all: applicants.filter(a => a.jobId === parseInt(selectedJob)).length,
//     Pending: applicants.filter(a => a.jobId === parseInt(selectedJob) && a.status === "Pending").length,
//     Selected: applicants.filter(a => a.jobId === parseInt(selectedJob) && a.status === "Selected").length,
//     Rejected: applicants.filter(a => a.jobId === parseInt(selectedJob) && a.status === "Rejected").length
//   };

//   const handlePreview = (applicant) => { 
//     setSelectedResume(applicant); 
//     setPreviewOpen(true); 
//   };
  
//   const handleClosePreview = () => { 
//     setPreviewOpen(false); 
//     setSelectedResume(null); 
//   };
  
//   const getStatusColor = (status) => ({ 
//     Selected: "success", 
//     Rejected: "error", 
//     Pending: "warning" 
//   }[status] || "default");
  
//   const getFileIcon = (file) => 
//     file?.toLowerCase().endsWith(".pdf") ? 
//       <PictureAsPdf color="error" /> : 
//       <Description color="primary" />;

//   const getInitials = (name) => {
//     return name.split(' ').map(n => n[0]).join('').toUpperCase();
//   };

//   const handleStatusChange = (applicantToken, newStatus) => {
//     setApplicants(prev => prev.map(applicant => 
//       applicant.applicantToken === applicantToken ? 
//         { ...applicant, status: newStatus } : applicant
//     ));
//     showSnackbar(`Status updated to ${newStatus}`, "success");
//   };

//   const handleBulkAction = (action) => {
//     if (selectedApplicants.length === 0) {
//       showSnackbar("Please select applicants first", "warning");
//       return;
//     }
    
//     if (action === "download") {
//       showSnackbar(`Downloading ${selectedApplicants.length} resumes...`, "info");
//     } else {
//       showSnackbar(`Bulk action "${action}" applied to ${selectedApplicants.length} applicants`, "success");
//     }
//   };

//   return (
//     <Container maxWidth="xl" sx={{ py: 4 }}>
//       {/* Header Section */}
//       <Box sx={{ mb: 4 }}>
//         <Typography variant="h4" fontWeight="bold" gutterBottom>
//           Resume Collection
//         </Typography>
//         <Typography variant="body1" color="text.secondary">
//           Manage and review all job applications in one place
//         </Typography>
//       </Box>

//       {/* Job Selection Card */}
//       <Card sx={{ 
//         p: 3, 
//         mb: 4, 
//         background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.primary.main, 0.1)} 100%)`,
//         border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`
//       }}>
//         <Grid container spacing={3} alignItems="center">
//           <Grid item xs={12} md={6}>
//             <FormControl fullWidth>
//               <InputLabel>Select Job Position</InputLabel>
//               <Select 
//                 value={selectedJob} 
//                 label="Select Job Position" 
//                 onChange={handleJobSelect}
//                 renderValue={(value) => {
//                   const job = jobs.find(j => j.id === value);
//                   return job ? `${job.title} - ${job.department}` : "Select a job";
//                 }}
//               >
//                 {jobs.map(job => (
//                   <MenuItem key={job.id} value={job.id}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
//                       <Avatar sx={{ 
//                         bgcolor: 'primary.main', 
//                         width: 40, 
//                         height: 40 
//                       }}>
//                         <Work />
//                       </Avatar>
//                       <Box sx={{ flexGrow: 1 }}>
//                         <Typography variant="body1" fontWeight="medium">
//                           {job.title}
//                         </Typography>
//                         <Typography variant="body2" color="text.secondary">
//                           {job.department} • {job.applicantsCount} applicants
//                         </Typography>
//                       </Box>
//                       <Chip 
//                         label={job.status} 
//                         size="small" 
//                         color={job.status === "Active" ? "success" : "default"}
//                         variant="outlined"
//                       />
//                     </Box>
//                   </MenuItem>
//                 ))}
//               </Select>
//             </FormControl>
//           </Grid>
          
//           <Grid item xs={12} md={6} sx={{ 
//             display: 'flex', 
//             justifyContent: { xs: 'flex-start', md: 'flex-end' },
//             gap: 2 
//           }}>
//             <Button 
//               startIcon={<History />} 
//               variant="outlined"
//             >
//               AI Sort History
//             </Button>
//             <Button 
//               variant="contained" 
//               startIcon={<AutoAwesome />}
//               sx={{
//                 background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
//                 boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
//               }}
//             >
//               Sort Resumes with AI
//             </Button>
//           </Grid>
//         </Grid>
//       </Card>

//       {/* Applicants Dashboard */}
//       {selectedJob ? (
//         <>
//           {/* Stats and Filters */}
//           <Card sx={{ p: 3, mb: 3 }}>
//             <Grid container spacing={3} alignItems="center">
//               <Grid item xs={12} md={8}>
//                 <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
//                   <Chip 
//                     icon={<BusinessCenter />}
//                     label={`All (${statusCounts.all})`}
//                     onClick={() => setStatusFilter("all")}
//                     variant={statusFilter === "all" ? "filled" : "outlined"}
//                     color={statusFilter === "all" ? "primary" : "default"}
//                   />
//                   <Chip 
//                     icon={<Person />}
//                     label={`Pending (${statusCounts.Pending})`}
//                     onClick={() => setStatusFilter("Pending")}
//                     variant={statusFilter === "Pending" ? "filled" : "outlined"}
//                     color={statusFilter === "Pending" ? "warning" : "default"}
//                   />
//                   <Chip 
//                     icon={<CheckCircle />}
//                     label={`Selected (${statusCounts.Selected})`}
//                     onClick={() => setStatusFilter("Selected")}
//                     variant={statusFilter === "Selected" ? "filled" : "outlined"}
//                     color={statusFilter === "Selected" ? "success" : "default"}
//                   />
//                   <Chip 
//                     icon={<Cancel />}
//                     label={`Rejected (${statusCounts.Rejected})`}
//                     onClick={() => setStatusFilter("Rejected")}
//                     variant={statusFilter === "Rejected" ? "filled" : "outlined"}
//                     color={statusFilter === "Rejected" ? "error" : "default"}
//                   />
//                 </Box>
//               </Grid>
              
//               <Grid item xs={12} md={4}>
//                 <Typography variant="body2" color="text.secondary" align="right">
//                   Showing {getFilteredApplicants().length} of {statusCounts.all} applicants
//                 </Typography>
//               </Grid>
//             </Grid>
//           </Card>

//           {/* Search and Bulk Actions */}
//           <Card sx={{ p: 2, mb: 2 }}>
//             <Grid container spacing={2} alignItems="center">
//               <Grid item xs={12} md={6}>
//                 <TextField
//                   fullWidth
//                   placeholder="Search applicants by name, email, or skills..."
//                   value={searchTerm}
//                   onChange={e => setSearchTerm(e.target.value)}
//                   InputProps={{ 
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <Search color="action" />
//                       </InputAdornment>
//                     )
//                   }}
//                 />
//               </Grid>
              
//               <Grid item xs={12} md={6} sx={{ 
//                 display: 'flex', 
//                 gap: 1, 
//                 justifyContent: { xs: 'flex-start', md: 'flex-end' } 
//               }}>
//                 {selectedApplicants.length > 0 && (
//                   <Chip 
//                     label={`${selectedApplicants.length} selected`} 
//                     color="primary" 
//                     variant="outlined"
//                     onDelete={() => setSelectedApplicants([])}
//                   />
//                 )}
                
//                 <Button 
//                   startIcon={<Download />}
//                   variant="outlined"
//                   onClick={() => handleBulkAction("download")}
//                   disabled={selectedApplicants.length === 0}
//                 >
//                   Download
//                 </Button>
                
//                 <Button 
//                   startIcon={<FilterList />}
//                   variant="outlined"
//                 >
//                   More Filters
//                 </Button>
//               </Grid>
//             </Grid>
//           </Card>

//           {/* Applicants Table */}
//           <Card sx={{ overflow: 'hidden' }}>
//             <TableContainer>
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     bgcolor: theme.palette.primary.main,
//                     '& th': { 
//                       color: 'white', 
//                       fontWeight: 'bold',
//                       fontSize: '0.875rem'
//                     }
//                   }}>
//                     <TableCell sx={{ width: 60 }}>
//                       <input 
//                         type="checkbox" 
//                         checked={selectedApplicants.length === displayedApplicants.length && displayedApplicants.length > 0}
//                         onChange={handleSelectAll}
//                         style={{ cursor: 'pointer' }}
//                       />
//                     </TableCell>
//                     <TableCell>Applicant</TableCell>
//                     <TableCell>Contact Info</TableCell>
//                     <TableCell>Experience</TableCell>
//                     <TableCell>Skills</TableCell>
//                     <TableCell>Applied Date</TableCell>
//                     <TableCell>Status</TableCell>
//                     <TableCell align="center">Actions</TableCell>
//                   </TableRow>
//                 </TableHead>
                
//                 <TableBody>
//                   {displayedApplicants.length === 0 ? (
//                     <TableRow>
//                       <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
//                         <Box sx={{ textAlign: 'center' }}>
//                           <Person sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
//                           <Typography variant="h6" color="text.secondary" gutterBottom>
//                             No applicants found
//                           </Typography>
//                           <Typography variant="body2" color="text.secondary">
//                             {searchTerm || statusFilter !== "all" ? 
//                               "Try adjusting your search or filters" : 
//                               "No applicants have applied for this position yet"}
//                           </Typography>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     displayedApplicants.map(applicant => (
//                       <TableRow 
//                         key={applicant.applicantToken} 
//                         hover
//                         sx={{ 
//                           '&:last-child td': { borderBottom: 0 },
//                           bgcolor: selectedApplicants.includes(applicant.applicantToken) ? 
//                             alpha(theme.palette.primary.main, 0.04) : 'inherit'
//                         }}
//                       >
//                         <TableCell>
//                           <input 
//                             type="checkbox" 
//                             checked={selectedApplicants.includes(applicant.applicantToken)}
//                             onChange={() => handleApplicantSelect(applicant.applicantToken)}
//                             style={{ cursor: 'pointer' }}
//                           />
//                         </TableCell>
                        
//                         <TableCell>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             <Avatar sx={{ 
//                               bgcolor: 'primary.main', 
//                               width: 42, 
//                               height: 42,
//                               fontWeight: 'bold'
//                             }}>
//                               {getInitials(applicant.name)}
//                             </Avatar>
//                             <Box>
//                               <Typography variant="body1" fontWeight="medium">
//                                 {applicant.name}
//                               </Typography>
//                               <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                                 <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
//                                 <Typography variant="body2" color="text.secondary">
//                                   {applicant.location}
//                                 </Typography>
//                               </Box>
//                             </Box>
//                           </Box>
//                         </TableCell>
                        
//                         <TableCell>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
//                             <Email sx={{ fontSize: 16, color: 'text.secondary' }} />
//                             <Typography variant="body2">{applicant.email}</Typography>
//                           </Box>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                             <Phone sx={{ fontSize: 16, color: 'text.secondary' }} />
//                             <Typography variant="body2">{applicant.phone}</Typography>
//                           </Box>
//                         </TableCell>
                        
//                         <TableCell>
//                           <Typography variant="body2">
//                             {applicant.experience}
//                           </Typography>
//                         </TableCell>
                        
//                         <TableCell sx={{ maxWidth: 200 }}>
//                           <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
//                             {applicant.skills.slice(0, 3).map((skill, i) => (
//                               <Chip 
//                                 key={i} 
//                                 label={skill} 
//                                 size="small" 
//                                 variant="outlined"
//                               />
//                             ))}
//                             {applicant.skills.length > 3 && (
//                               <Chip 
//                                 label={`+${applicant.skills.length - 3}`} 
//                                 size="small" 
//                                 variant="outlined"
//                                 color="default"
//                               />
//                             )}
//                           </Box>
//                         </TableCell>
                        
//                         <TableCell>
//                           <Typography variant="body2">
//                             {new Date(applicant.appliedDate).toLocaleDateString('en-US', {
//                               year: 'numeric',
//                               month: 'short',
//                               day: 'numeric'
//                             })}
//                           </Typography>
//                         </TableCell>
                        
//                         <TableCell>
//                           <Chip 
//                             label={applicant.status} 
//                             color={getStatusColor(applicant.status)} 
//                             size="small"
//                             variant="filled"
//                           />
//                         </TableCell>
                        
//                         <TableCell align="center">
//                           <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
//                             <IconButton 
//                               size="small" 
//                               onClick={() => handlePreview(applicant)}
//                               color="primary"
//                               sx={{ 
//                                 bgcolor: alpha(theme.palette.primary.main, 0.1),
//                                 '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.2) }
//                               }}
//                             >
//                               <Visibility fontSize="small" />
//                             </IconButton>
                            
//                             <IconButton 
//                               size="small"
//                               onClick={() => handleStatusChange(applicant.applicantToken, "Selected")}
//                               color="success"
//                               sx={{ 
//                                 bgcolor: applicant.status === "Selected" ? 
//                                   alpha(theme.palette.success.main, 0.2) : 
//                                   alpha(theme.palette.action.hover, 0.5)
//                               }}
//                             >
//                               <CheckCircle fontSize="small" />
//                             </IconButton>
                            
//                             <IconButton 
//                               size="small"
//                               onClick={() => handleStatusChange(applicant.applicantToken, "Rejected")}
//                               color="error"
//                               sx={{ 
//                                 bgcolor: applicant.status === "Rejected" ? 
//                                   alpha(theme.palette.error.main, 0.2) : 
//                                   alpha(theme.palette.action.hover, 0.5)
//                               }}
//                             >
//                               <Cancel fontSize="small" />
//                             </IconButton>
//                           </Box>
//                         </TableCell>
//                       </TableRow>
//                     ))
//                   )}
//                 </TableBody>
//               </Table>
//             </TableContainer>
            
//             {displayedApplicants.length > 0 && (
//               <TablePagination
//                 rowsPerPageOptions={[5, 10, 25]}
//                 component="div"
//                 count={getFilteredApplicants().length}
//                 rowsPerPage={rowsPerPage}
//                 page={page}
//                 onPageChange={handleChangePage}
//                 onRowsPerPageChange={handleChangeRowsPerPage}
//                 sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
//               />
//             )}
//           </Card>
//         </>
//       ) : (
//         // Empty State when no job is selected
//         <Card sx={{ 
//           p: 8, 
//           textAlign: 'center',
//           background: `linear-gradient(135deg, ${alpha(theme.palette.background.default, 0.8)} 0%, ${alpha(theme.palette.background.paper, 0.8)} 100%)`
//         }}>
//           <Work sx={{ fontSize: 80, color: 'text.secondary', mb: 3, opacity: 0.5 }} />
//           <Typography variant="h5" color="text.secondary" gutterBottom>
//             Select a Job Position
//           </Typography>
//           <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400, mx: 'auto', mb: 3 }}>
//             Choose a job position from the dropdown above to view and manage applicants
//           </Typography>
//           <Button 
//             variant="contained" 
//             startIcon={<BusinessCenter />}
//             onClick={() => setSelectedJob(jobs[0]?.id || "")}
//           >
//             Browse Jobs
//           </Button>
//         </Card>
//       )}

//       {/* Resume Preview Dialog */}
//       <Dialog 
//         open={previewOpen} 
//         onClose={handleClosePreview} 
//         maxWidth="md" 
//         fullWidth
//         PaperProps={{ sx: { borderRadius: 2 } }}
//       >
//         <DialogTitle sx={{ 
//           borderBottom: `1px solid ${theme.palette.divider}`,
//           pb: 2
//         }}>
//           <Typography variant="h6" fontWeight="bold">
//             Resume Preview - {selectedResume?.name}
//           </Typography>
//           <Typography variant="body2" color="text.secondary">
//             Application for {selectedResume?.jobTitle}
//           </Typography>
//         </DialogTitle>
        
//         <DialogContent sx={{ py: 3 }}>
//           {selectedResume && (
//             <Grid container spacing={4}>
//               {/* Applicant Information */}
//               <Grid item xs={12} md={6}>
//                 <Typography variant="h6" gutterBottom sx={{ 
//                   color: 'primary.main',
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: 1
//                 }}>
//                   <Person /> Applicant Information
//                 </Typography>
                
//                 <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//                   <Box>
//                     <Typography variant="body2" color="text.secondary" fontWeight="medium">
//                       Full Name
//                     </Typography>
//                     <Typography variant="body1">
//                       {selectedResume.name}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography variant="body2" color="text.secondary" fontWeight="medium">
//                       Contact Information
//                     </Typography>
//                     <Typography variant="body1">
//                       {selectedResume.email}
//                     </Typography>
//                     <Typography variant="body1">
//                       {selectedResume.phone}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography variant="body2" color="text.secondary" fontWeight="medium">
//                       Location & Experience
//                     </Typography>
//                     <Typography variant="body1">
//                       {selectedResume.location}
//                     </Typography>
//                     <Typography variant="body1">
//                       {selectedResume.experience}
//                     </Typography>
//                   </Box>
//                 </Box>
//               </Grid>
              
//               {/* Skills & Resume */}
//               <Grid item xs={12} md={6}>
//                 <Typography variant="h6" gutterBottom sx={{ 
//                   color: 'primary.main',
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: 1
//                 }}>
//                   <AutoAwesome /> Skills & Resume
//                 </Typography>
                
//                 <Box sx={{ mb: 3 }}>
//                   <Typography variant="body2" color="text.secondary" fontWeight="medium" gutterBottom>
//                     Technical Skills
//                   </Typography>
//                   <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
//                     {selectedResume.skills.map((skill, index) => (
//                       <Chip 
//                         key={index} 
//                         label={skill} 
//                         size="small"
//                         color="primary"
//                         variant="outlined"
//                       />
//                     ))}
//                   </Box>
//                 </Box>
                
//                 <Paper 
//                   variant="outlined" 
//                   sx={{ 
//                     p: 3, 
//                     textAlign: 'center',
//                     bgcolor: alpha(theme.palette.primary.main, 0.02)
//                   }}
//                 >
//                   <Box sx={{ mb: 2 }}>
//                     {getFileIcon(selectedResume.resume)}
//                   </Box>
//                   <Typography variant="body1" gutterBottom>
//                     {selectedResume.resume}
//                   </Typography>
//                   <Button 
//                     variant="contained" 
//                     startIcon={<Download />}
//                     sx={{ mt: 1 }}
//                   >
//                     Download Resume
//                   </Button>
//                 </Paper>
//               </Grid>
//             </Grid>
//           )}
//         </DialogContent>
        
//         <DialogActions sx={{ 
//           borderTop: `1px solid ${theme.palette.divider}`,
//           py: 2,
//           px: 3
//         }}>
//           <Button onClick={handleClosePreview}>
//             Close
//           </Button>
//           <Button 
//             variant="contained"
//             onClick={() => {
//               handleStatusChange(selectedResume.applicantToken, "Selected");
//               handleClosePreview();
//             }}
//           >
//             Mark as Selected
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar for notifications */}
//       <Snackbar 
//         open={snackbar.open} 
//         autoHideDuration={4000} 
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
//       >
//         <Alert 
//           onClose={handleCloseSnackbar} 
//           severity={snackbar.severity}
//           variant="filled"
//           sx={{ width: '100%' }}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// };

// export default ResumeCollection;

// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   Container,
//   Card,
//   Grid,
//   Typography,
//   Avatar,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   TextField,
//   InputAdornment,
//   Chip,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   TablePagination,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   Checkbox,
//   alpha,
//   useTheme,
//   List,
//   ListItem,
//   ListItemText,
//   ListItemIcon
// } from "@mui/material";

// import {
//   Work,
//   History,
//   AutoAwesome,
//   Email,
//   Phone,
//   CalendarToday,
//   Visibility,
//   CheckCircle,
//   Cancel,
//   Download,
//   Search,
//   Person,
//   LocationOn,
//   CloudUpload,
//   PictureAsPdf,
//   Description,
//   Close
// } from "@mui/icons-material";

// const ResumeParser = () => {
//   const theme = useTheme();
  
//   // Mock jobs data
//   const [jobs, setJobs] = useState([
//     { id: 1, title: "Frontend Developer", department: "Engineering", applicantsCount: 100, postedDate: "2024-01-01", status: "Active" },
//     { id: 2, title: "Backend Developer", department: "Engineering", applicantsCount: 85, postedDate: "2024-01-05", status: "Active" },
//     { id: 3, title: "UX Designer", department: "Design", applicantsCount: 45, postedDate: "2024-01-10", status: "Active" },
//     { id: 4, title: "Product Manager", department: "Product", applicantsCount: 62, postedDate: "2024-01-08", status: "Active" }
//   ]);

//   // Mock resumes data
//   const [resumes, setResumes] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Doe", 
//       email: "john.doe@example.com", 
//       phone: "+1 (555) 123-4567", 
//       resume: "john_doe_resume.pdf", 
//       appliedDate: "2024-01-15", 
//       status: "Pending", 
//       jobId: 1, 
//       jobTitle: "Frontend Developer", 
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5"],
//       score: 85,
//       matchPercentage: 92
//     },
//     { 
//       id: 2, 
//       applicantToken: "APP002", 
//       name: "Jane Smith", 
//       email: "jane.smith@example.com", 
//       phone: "+1 (555) 987-6543", 
//       resume: "jane_smith_resume.docx", 
//       appliedDate: "2024-01-14", 
//       status: "Pending", 
//       jobId: 1, 
//       jobTitle: "Frontend Developer", 
//       experience: "3 years", 
//       location: "San Francisco, CA", 
//       skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX"],
//       score: 78,
//       matchPercentage: 87
//     },
//     { 
//       id: 3, 
//       applicantToken: "APP003", 
//       name: "Mike Johnson", 
//       email: "mike.johnson@example.com", 
//       phone: "+1 (555) 456-7890", 
//       resume: "mike_johnson_resume.pdf", 
//       appliedDate: "2024-01-13", 
//       status: "Selected", 
//       jobId: 2, 
//       jobTitle: "Backend Developer", 
//       experience: "4 years", 
//       location: "Austin, TX", 
//       skills: ["Node.js", "Python", "MongoDB", "AWS", "Docker"],
//       score: 92,
//       matchPercentage: 95
//     }
//   ]);

//   // AI Sort History data
//   const [aiSortHistory, setAiSortHistory] = useState([
//     { id: 1, jobId: 1, jobTitle: "Frontend Developer", date: "2024-01-20", resumesProcessed: 45, status: "Completed" },
//     { id: 2, jobId: 1, jobTitle: "Frontend Developer", date: "2024-01-18", resumesProcessed: 32, status: "Completed" },
//     { id: 3, jobId: 2, jobTitle: "Backend Developer", date: "2024-01-17", resumesProcessed: 28, status: "Completed" }
//   ]);

//   const [selectedJob, setSelectedJob] = useState("");
//   const [selectedResumes, setSelectedResumes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [selectedResume, setSelectedResume] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
//   const [aiSortModalOpen, setAiSortModalOpen] = useState(false);
//   const [historyModalOpen, setHistoryModalOpen] = useState(false);
//   const [dragActive, setDragActive] = useState(false);
//   const [uploadedFiles, setUploadedFiles] = useState([]);

//   // Handlers
//   const handleJobSelect = (e) => {
//     setSelectedJob(e.target.value);
//     setSelectedResumes([]);
//     setPage(0);
//   };

//   const handleResumeSelect = (token) => {
//     setSelectedResumes(prev => 
//       prev.includes(token) ? prev.filter(t => t !== token) : [...prev, token]
//     );
//   };

//   const handleSelectAll = () => {
//     const currentPageTokens = displayedResumes.map(r => r.applicantToken);
//     if (selectedResumes.length === currentPageTokens.length) {
//       setSelectedResumes([]);
//     } else {
//       setSelectedResumes(currentPageTokens);
//     }
//   };

//   const handleChangePage = (event, newPage) => setPage(newPage);
  
//   const handleChangeRowsPerPage = (event) => { 
//     setRowsPerPage(parseInt(event.target.value, 10)); 
//     setPage(0); 
//   };

//   const showSnackbar = (msg, sev) => setSnackbar({ open: true, message: msg, severity: sev });
//   const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

//   const getFilteredResumes = () => {
//     if (!selectedJob) return [];
//     let filtered = resumes.filter(r => r.jobId === parseInt(selectedJob));
    
//     if (searchTerm) {
//       filtered = filtered.filter(r => 
//         r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//         r.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
//         r.phone.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
    
//     if (statusFilter !== "all") {
//       filtered = filtered.filter(r => r.status === statusFilter);
//     }
    
//     return filtered;
//   };

//   const displayedResumes = getFilteredResumes().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );
  
//   const selectedJobData = jobs.find(job => job.id === parseInt(selectedJob));
  
//   const statusCounts = {
//     all: resumes.filter(r => r.jobId === parseInt(selectedJob)).length,
//     Pending: resumes.filter(r => r.jobId === parseInt(selectedJob) && r.status === "Pending").length,
//     Selected: resumes.filter(r => r.jobId === parseInt(selectedJob) && r.status === "Selected").length,
//     Rejected: resumes.filter(r => r.jobId === parseInt(selectedJob) && r.status === "Rejected").length
//   };

//   const handlePreview = (resume) => { 
//     setSelectedResume(resume); 
//     setPreviewOpen(true); 
//   };
  
//   const handleClosePreview = () => { 
//     setPreviewOpen(false); 
//     setSelectedResume(null); 
//   };
  
//   const getStatusColor = (status) => ({ 
//     Selected: "success", 
//     Rejected: "error", 
//     Pending: "warning" 
//   }[status] || "default");

//   const getInitials = (name) => {
//     return name.split(' ').map(n => n[0]).join('').toUpperCase();
//   };

//   const handleStatusChange = (applicantToken, newStatus) => {
//     setResumes(prev => prev.map(resume => 
//       resume.applicantToken === applicantToken ? 
//         { ...resume, status: newStatus } : resume
//     ));
//     showSnackbar(`Status updated to ${newStatus}`, "success");
//   };

//   const handleDownloadResumes = () => {
//     if (selectedResumes.length === 0) {
//       showSnackbar("Please select resumes first", "warning");
//       return;
//     }
    
//     setLoading(true);
//     showSnackbar(`Downloading ${selectedResumes.length} resumes...`, "info");
    
//     setTimeout(() => {
//       setLoading(false);
//       showSnackbar(`Successfully downloaded ${selectedResumes.length} resumes`, "success");
//     }, 2000);
//   };

//   const handleSortWithAI = () => {
//     if (selectedResumes.length === 0) {
//       showSnackbar("Please select resumes to sort", "warning");
//       return;
//     }
//     setAiSortModalOpen(true);
//   };

//   const handleDrag = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true);
//     } else if (e.type === "dragleave") {
//       setDragActive(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);

//     if (e.dataTransfer.files && e.dataTransfer.files[0]) {
//       const files = Array.from(e.dataTransfer.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size,
//         file: file
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const handleFileUpload = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       const files = Array.from(e.target.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size,
//         file: file
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const removeFile = (id) => {
//     setUploadedFiles(prev => prev.filter(file => file.id !== id));
//   };

//   const processAISort = () => {
//     setLoading(true);
//     showSnackbar("AI sorting in progress...", "info");
    
//     // Add to history
//     const newHistoryItem = {
//       id: aiSortHistory.length + 1,
//       jobId: parseInt(selectedJob),
//       jobTitle: selectedJobData?.title,
//       date: new Date().toISOString().split('T')[0],
//       resumesProcessed: uploadedFiles.length + selectedResumes.length,
//       status: "Completed"
//     };
    
//     setAiSortHistory(prev => [newHistoryItem, ...prev]);
    
//     setTimeout(() => {
//       setLoading(false);
//       setAiSortModalOpen(false);
//       setUploadedFiles([]);
//       showSnackbar("AI sorting completed successfully!", "success");
//     }, 3000);
//   };

//   const getJobHistory = () => {
//     if (!selectedJob) return [];
//     return aiSortHistory.filter(history => history.jobId === parseInt(selectedJob));
//   };

//   return (
//     <Container maxWidth="xl" sx={{ py: 4 }}>
//       {/* Job Selection Card */}
//       <Card sx={{ p: 3, mb: 4 }}>
//         <FormControl fullWidth>
//           <InputLabel>Select Job Posting for Resume Analysis</InputLabel>
//           <Select 
//             value={selectedJob} 
//             label="Select Job Posting for Resume Analysis" 
//             onChange={handleJobSelect}
//             renderValue={(value) => {
//               const job = jobs.find(j => j.id === value);
//               return job ? `${job.title} - ${job.department}` : "Type to search jobs by title, ID, or owner...";
//             }}
//           >
//             {jobs.map(job => (
//               <MenuItem key={job.id} value={job.id}>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
//                   <Avatar sx={{ 
//                     bgcolor: 'primary.main', 
//                     width: 40, 
//                     height: 40 
//                   }}>
//                     <Work />
//                   </Avatar>
//                   <Box sx={{ flexGrow: 1 }}>
//                     <Typography variant="body1" fontWeight="medium">
//                       {job.title}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {job.department} • {job.applicantsCount} applicants • Posted {job.postedDate}
//                     </Typography>
//                   </Box>
//                   <Chip 
//                     label={job.status} 
//                     size="small" 
//                     color={job.status === "Active" ? "success" : "default"}
//                     variant="outlined"
//                   />
//                 </Box>
//               </MenuItem>
//             ))}
//           </Select>
//         </FormControl>
//       </Card>

//       {/* Resumes Table Section */}
//       {selectedJob ? (
//         <>
//           {/* Stats and Actions */}
//           <Card sx={{ p: 3, mb: 3 }}>
//             <Grid container spacing={3} alignItems="center">
//               <Grid item xs={12} md={6}>
//                 <Typography variant="h6" gutterBottom>
//                   Resumes for {selectedJobData?.title}
//                 </Typography>
//                 <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
//                   <Chip 
//                     label={`All (${statusCounts.all})`}
//                     onClick={() => setStatusFilter("all")}
//                     variant={statusFilter === "all" ? "filled" : "outlined"}
//                     color={statusFilter === "all" ? "primary" : "default"}
//                   />
//                   <Chip 
//                     label={`Pending (${statusCounts.Pending})`}
//                     onClick={() => setStatusFilter("Pending")}
//                     variant={statusFilter === "Pending" ? "filled" : "outlined"}
//                     color={statusFilter === "Pending" ? "warning" : "default"}
//                   />
//                   <Chip 
//                     label={`Selected (${statusCounts.Selected})`}
//                     onClick={() => setStatusFilter("Selected")}
//                     variant={statusFilter === "Selected" ? "filled" : "outlined"}
//                     color={statusFilter === "Selected" ? "success" : "default"}
//                   />
//                   <Chip 
//                     label={`Rejected (${statusCounts.Rejected})`}
//                     onClick={() => setStatusFilter("Rejected")}
//                     variant={statusFilter === "Rejected" ? "filled" : "outlined"}
//                     color={statusFilter === "Rejected" ? "error" : "default"}
//                   />
//                 </Box>
//               </Grid>
              
//               <Grid item xs={12} md={6} sx={{ 
//                 display: 'flex', 
//                 gap: 2, 
//                 justifyContent: { xs: 'flex-start', md: 'flex-end' } 
//               }}>
//                 {selectedResumes.length > 0 && (
//                   <Chip 
//                     label={`${selectedResumes.length} selected`} 
//                     color="primary" 
//                     variant="outlined"
//                     onDelete={() => setSelectedResumes([])}
//                   />
//                 )}
                
//                 <Button 
//                   startIcon={<History />}
//                   variant="outlined"
//                   onClick={() => setHistoryModalOpen(true)}
//                   disabled={getJobHistory().length === 0}
//                 >
//                   AI Sort History
//                 </Button>
                
//                 <Button 
//                   startIcon={<Download />}
//                   variant="outlined"
//                   onClick={handleDownloadResumes}
//                   disabled={selectedResumes.length === 0 || loading}
//                 >
//                   Download Selected
//                 </Button>
                
//                 <Button 
//                   startIcon={<AutoAwesome />}
//                   variant="contained"
//                   onClick={handleSortWithAI}
//                   disabled={selectedResumes.length === 0 || loading}
//                   sx={{
//                     background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
//                   }}
//                 >
//                   Sort with AI
//                 </Button>
//               </Grid>
//             </Grid>
//           </Card>

//           {/* Search Bar */}
//           <Card sx={{ p: 2, mb: 2 }}>
//             <TextField
//               fullWidth
//               placeholder="Search resumes by name, email, or phone..."
//               value={searchTerm}
//               onChange={e => setSearchTerm(e.target.value)}
//               InputProps={{ 
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search color="action" />
//                   </InputAdornment>
//                 )
//               }}
//             />
//           </Card>

//           {/* Resumes Table */}
//           <Card sx={{ overflow: 'hidden' }}>
//             <TableContainer>
//               <Table>
//                 <TableHead>
//                   <TableRow sx={{ 
//                     bgcolor: theme.palette.grey[100],
//                     '& th': { 
//                       fontWeight: 'bold',
//                       fontSize: '0.875rem'
//                     }
//                   }}>
//                     <TableCell sx={{ width: 60 }}>
//                       <Checkbox 
//                         checked={selectedResumes.length === displayedResumes.length && displayedResumes.length > 0}
//                         onChange={handleSelectAll}
//                         indeterminate={selectedResumes.length > 0 && selectedResumes.length < displayedResumes.length}
//                       />
//                     </TableCell>
//                     <TableCell>Candidate Name</TableCell>
//                     <TableCell>Email</TableCell>
//                     <TableCell>Phone</TableCell>
//                     <TableCell>Applied Date</TableCell>
//                     <TableCell>Status</TableCell>
//                     <TableCell align="center">Actions</TableCell>
//                   </TableRow>
//                 </TableHead>
                
//                 <TableBody>
//                   {displayedResumes.length === 0 ? (
//                     <TableRow>
//                       <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
//                         <Box sx={{ textAlign: 'center' }}>
//                           <Person sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
//                           <Typography variant="h6" color="text.secondary" gutterBottom>
//                             No resumes found
//                           </Typography>
//                           <Typography variant="body2" color="text.secondary">
//                             {searchTerm || statusFilter !== "all" ? 
//                               "Try adjusting your search or filters" : 
//                               "No resumes found for this position"}
//                           </Typography>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     displayedResumes.map(resume => (
//                       <TableRow 
//                         key={resume.applicantToken} 
//                         hover
//                         sx={{ 
//                           '&:last-child td': { borderBottom: 0 },
//                           bgcolor: selectedResumes.includes(resume.applicantToken) ? 
//                             alpha(theme.palette.primary.main, 0.04) : 'inherit'
//                         }}
//                       >
//                         <TableCell>
//                           <Checkbox 
//                             checked={selectedResumes.includes(resume.applicantToken)}
//                             onChange={() => handleResumeSelect(resume.applicantToken)}
//                           />
//                         </TableCell>
                        
//                         <TableCell>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             <Avatar sx={{ 
//                               bgcolor: 'primary.main', 
//                               width: 42, 
//                               height: 42,
//                               fontWeight: 'bold'
//                             }}>
//                               {getInitials(resume.name)}
//                             </Avatar>
//                             <Box>
//                               <Typography variant="body1" fontWeight="medium">
//                                 {resume.name}
//                               </Typography>
//                               <Typography variant="body2" color="text.secondary">
//                                 {resume.location}
//                               </Typography>
//                             </Box>
//                           </Box>
//                         </TableCell>
                        
//                         <TableCell>
//                           <Typography variant="body2">
//                             {resume.email}
//                           </Typography>
//                         </TableCell>
                        
//                         <TableCell>
//                           <Typography variant="body2">
//                             {resume.phone}
//                           </Typography>
//                         </TableCell>
                        
//                         <TableCell>
//                           <Typography variant="body2">
//                             {new Date(resume.appliedDate).toLocaleDateString('en-US', {
//                               year: 'numeric',
//                               month: 'short',
//                               day: 'numeric'
//                             })}
//                           </Typography>
//                         </TableCell>
                        
//                         <TableCell>
//                           <Chip 
//                             label={resume.status} 
//                             color={getStatusColor(resume.status)} 
//                             size="small"
//                             variant="filled"
//                           />
//                         </TableCell>
                        
//                         <TableCell align="center">
//                           <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
//                             <Button 
//                               size="small" 
//                               startIcon={<Visibility />}
//                               onClick={() => handlePreview(resume)}
//                               variant="outlined"
//                             >
//                               View Resume
//                             </Button>
                            
//                             <IconButton 
//                               size="small"
//                               onClick={() => handleStatusChange(resume.applicantToken, "Selected")}
//                               color="success"
//                               sx={{ 
//                                 bgcolor: resume.status === "Selected" ? 
//                                   alpha(theme.palette.success.main, 0.2) : 'transparent'
//                               }}
//                             >
//                               <CheckCircle />
//                             </IconButton>
                            
//                             <IconButton 
//                               size="small"
//                               onClick={() => handleStatusChange(resume.applicantToken, "Rejected")}
//                               color="error"
//                               sx={{ 
//                                 bgcolor: resume.status === "Rejected" ? 
//                                   alpha(theme.palette.error.main, 0.2) : 'transparent'
//                               }}
//                             >
//                               <Cancel />
//                             </IconButton>
//                           </Box>
//                         </TableCell>
//                       </TableRow>
//                     ))
//                   )}
//                 </TableBody>
//               </Table>
//             </TableContainer>
            
//             {displayedResumes.length > 0 && (
//               <TablePagination
//                 rowsPerPageOptions={[5, 10, 25]}
//                 component="div"
//                 count={getFilteredResumes().length}
//                 rowsPerPage={rowsPerPage}
//                 page={page}
//                 onPageChange={handleChangePage}
//                 onRowsPerPageChange={handleChangeRowsPerPage}
//                 sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
//               />
//             )}
//           </Card>
//         </>
//       ) : (
//         // Empty State when no job is selected
//         <Card sx={{ 
//           p: 8, 
//           textAlign: 'center',
//           background: `linear-gradient(135deg, ${alpha(theme.palette.background.default, 0.8)} 0%, ${alpha(theme.palette.background.paper, 0.8)} 100%)`
//         }}>
//           <Work sx={{ fontSize: 80, color: 'text.secondary', mb: 3, opacity: 0.5 }} />
//           <Typography variant="h5" color="text.secondary" gutterBottom>
//             Select a Job Position
//           </Typography>
//           <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400, mx: 'auto', mb: 3 }}>
//             Choose a job position from the dropdown above to view and manage resumes
//           </Typography>
//         </Card>
//       )}

//       {/* Resume Preview Dialog */}
//       <Dialog 
//         open={previewOpen} 
//         onClose={handleClosePreview} 
//         maxWidth="md" 
//         fullWidth
//         PaperProps={{ sx: { borderRadius: 2 } }}
//       >
//         <DialogTitle sx={{ 
//           borderBottom: `1px solid ${theme.palette.divider}`,
//           pb: 2
//         }}>
//           <Typography variant="h6" fontWeight="bold">
//             Resume Preview - {selectedResume?.name}
//           </Typography>
//           <Typography variant="body2" color="text.secondary">
//             Application for {selectedResume?.jobTitle}
//           </Typography>
//         </DialogTitle>
        
//         <DialogContent sx={{ py: 3 }}>
//           {selectedResume && (
//             <Grid container spacing={4}>
//               <Grid item xs={12} md={6}>
//                 <Typography variant="h6" gutterBottom>
//                   Candidate Information
//                 </Typography>
                
//                 <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//                   <Box>
//                     <Typography variant="body2" color="text.secondary" fontWeight="medium">
//                       Full Name
//                     </Typography>
//                     <Typography variant="body1">
//                       {selectedResume.name}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography variant="body2" color="text.secondary" fontWeight="medium">
//                       Contact Information
//                     </Typography>
//                     <Typography variant="body1">
//                       <Email sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1 }} />
//                       {selectedResume.email}
//                     </Typography>
//                     <Typography variant="body1">
//                       <Phone sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1 }} />
//                       {selectedResume.phone}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography variant="body2" color="text.secondary" fontWeight="medium">
//                       Location & Experience
//                     </Typography>
//                     <Typography variant="body1">
//                       <LocationOn sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1 }} />
//                       {selectedResume.location}
//                     </Typography>
//                     <Typography variant="body1">
//                       <Work sx={{ fontSize: 16, verticalAlign: 'middle', mr: 1 }} />
//                       {selectedResume.experience}
//                     </Typography>
//                   </Box>
//                 </Box>
//               </Grid>
              
//               <Grid item xs={12} md={6}>
//                 <Typography variant="h6" gutterBottom>
//                   Resume File
//                 </Typography>
                
//                 <Paper 
//                   variant="outlined" 
//                   sx={{ 
//                     p: 3, 
//                     textAlign: 'center',
//                     bgcolor: alpha(theme.palette.primary.main, 0.02)
//                   }}
//                 >
//                   <Box sx={{ mb: 2 }}>
//                     {selectedResume.resume.toLowerCase().endsWith('.pdf') ? (
//                       <PictureAsPdf color="error" sx={{ fontSize: 48 }} />
//                     ) : (
//                       <Description color="primary" sx={{ fontSize: 48 }} />
//                     )}
//                   </Box>
//                   <Typography variant="body1" gutterBottom>
//                     {selectedResume.resume}
//                   </Typography>
//                   <Button 
//                     variant="contained" 
//                     startIcon={<Download />}
//                     sx={{ mt: 1 }}
//                   >
//                     Download Resume
//                   </Button>
//                 </Paper>
//               </Grid>
//             </Grid>
//           )}
//         </DialogContent>
        
//         <DialogActions sx={{ 
//           borderTop: `1px solid ${theme.palette.divider}`,
//           py: 2,
//           px: 3
//         }}>
//           <Button onClick={handleClosePreview}>
//             Close
//           </Button>
//           <Button 
//             variant="contained"
//             onClick={() => {
//               handleStatusChange(selectedResume.applicantToken, "Selected");
//               handleClosePreview();
//             }}
//           >
//             Mark as Selected
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* AI Sort Modal */}
//       <Dialog 
//         open={aiSortModalOpen} 
//         onClose={() => setAiSortModalOpen(false)} 
//         maxWidth="md" 
//         fullWidth
//         PaperProps={{ sx: { borderRadius: 2 } }}
//       >
//         <DialogTitle sx={{ 
//           borderBottom: `1px solid ${theme.palette.divider}`,
//           pb: 2
//         }}>
//           <Typography variant="h6" fontWeight="bold">
//             Sort Resumes with AI
//           </Typography>
//           <Typography variant="body2" color="text.secondary">
//             Upload additional resumes or use selected ones for AI-powered sorting
//           </Typography>
//         </DialogTitle>
        
//         <DialogContent sx={{ py: 3 }}>
//           <Grid container spacing={4}>
//             <Grid item xs={12}>
//               {/* Drag & Drop Area */}
//               <Box
//                 onDragEnter={handleDrag}
//                 onDragLeave={handleDrag}
//                 onDragOver={handleDrag}
//                 onDrop={handleDrop}
//                 sx={{
//                   border: `2px dashed ${dragActive ? theme.palette.primary.main : theme.palette.grey[300]}`,
//                   borderRadius: 2,
//                   p: 4,
//                   textAlign: 'center',
//                   bgcolor: dragActive ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease',
//                   '&:hover': {
//                     borderColor: theme.palette.primary.main,
//                     bgcolor: alpha(theme.palette.primary.main, 0.02)
//                   }
//                 }}
//                 onClick={() => document.getElementById('file-upload').click()}
//               >
//                 <CloudUpload sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
//                 <Typography variant="h6" gutterBottom>
//                   Drag & Drop Resumes Here
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                   or click to browse files
//                 </Typography>
//                 <Button variant="outlined" component="span">
//                   Browse Files
//                 </Button>
//                 <input
//                   id="file-upload"
//                   type="file"
//                   multiple
//                   accept=".pdf,.doc,.docx"
//                   style={{ display: 'none' }}
//                   onChange={handleFileUpload}
//                 />
//               </Box>
//             </Grid>

//             {/* Uploaded Files List */}
//             {uploadedFiles.length > 0 && (
//               <Grid item xs={12}>
//                 <Typography variant="h6" gutterBottom>
//                   Uploaded Files ({uploadedFiles.length})
//                 </Typography>
//                 <List sx={{ bgcolor: 'grey.50', borderRadius: 1 }}>
//                   {uploadedFiles.map((file) => (
//                     <ListItem
//                       key={file.id}
//                       secondaryAction={
//                         <IconButton edge="end" onClick={() => removeFile(file.id)}>
//                           <Close />
//                         </IconButton>
//                       }
//                     >
//                       <ListItemIcon>
//                         {file.name.toLowerCase().endsWith('.pdf') ? (
//                           <PictureAsPdf color="error" />
//                         ) : (
//                           <Description color="primary" />
//                         )}
//                       </ListItemIcon>
//                       <ListItemText
//                         primary={file.name}
//                         secondary={`${(file.size / 1024 / 1024).toFixed(2)} MB`}
//                       />
//                     </ListItem>
//                   ))}
//                 </List>
//               </Grid>
//             )}

//             {/* Selected Resumes Info */}
//             <Grid item xs={12}>
//               <Paper variant="outlined" sx={{ p: 2, bgcolor: 'primary.light' }}>
//                 <Typography variant="body2">
//                   <strong>{selectedResumes.length}</strong> resumes selected from the table will be included in AI sorting.
//                 </Typography>
//               </Paper>
//             </Grid>
//           </Grid>
//         </DialogContent>
        
//         <DialogActions sx={{ 
//           borderTop: `1px solid ${theme.palette.divider}`,
//           py: 2,
//           px: 3
//         }}>
//           <Button onClick={() => setAiSortModalOpen(false)}>
//             Cancel
//           </Button>
//           <Button 
//             variant="contained"
//             onClick={processAISort}
//             disabled={uploadedFiles.length === 0 && selectedResumes.length === 0}
//             startIcon={<AutoAwesome />}
//           >
//             Start AI Sorting
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* AI Sort History Modal */}
//       <Dialog 
//         open={historyModalOpen} 
//         onClose={() => setHistoryModalOpen(false)} 
//         maxWidth="sm" 
//         fullWidth
//         PaperProps={{ sx: { borderRadius: 2 } }}
//       >
//         <DialogTitle sx={{ 
//           borderBottom: `1px solid ${theme.palette.divider}`,
//           pb: 2
//         }}>
//           <Typography variant="h6" fontWeight="bold">
//             AI Sort History - {selectedJobData?.title}
//           </Typography>
//         </DialogTitle>
        
//         <DialogContent sx={{ py: 3 }}>
//           {getJobHistory().length === 0 ? (
//             <Box sx={{ textAlign: 'center', py: 4 }}>
//               <History sx={{ fontSize: 48, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//               <Typography variant="body1" color="text.secondary">
//                 No AI sort history found for this job
//               </Typography>
//             </Box>
//           ) : (
//             <List>
//               {getJobHistory().map((history) => (
//                 <ListItem
//                   key={history.id}
//                   divider
//                   sx={{ px: 0 }}
//                 >
//                   <ListItemIcon>
//                     <Avatar sx={{ bgcolor: 'primary.main' }}>
//                       <AutoAwesome />
//                     </Avatar>
//                   </ListItemIcon>
//                   <ListItemText
//                     primary={`AI Sort - ${history.date}`}
//                     secondary={`${history.resumesProcessed} resumes processed • ${history.status}`}
//                   />
//                   <Chip 
//                     label={history.status} 
//                     color={history.status === "Completed" ? "success" : "primary"}
//                     size="small"
//                   />
//                 </ListItem>
//               ))}
//             </List>
//           )}
//         </DialogContent>
        
//         <DialogActions sx={{ 
//           borderTop: `1px solid ${theme.palette.divider}`,
//           py: 2,
//           px: 3
//         }}>
//           <Button onClick={() => setHistoryModalOpen(false)}>
//             Close
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar for notifications */}
//       <Snackbar 
//         open={snackbar.open} 
//         autoHideDuration={4000} 
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
//       >
//         <Alert 
//           onClose={handleCloseSnackbar} 
//           severity={snackbar.severity}
//           variant="filled"
//           sx={{ width: '100%' }}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>

//       {/* Loading Overlay */}
//       {loading && (
//         <Box sx={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0,0,0,0.5)',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           zIndex: 9999
//         }}>
//           <Card sx={{ p: 4, textAlign: 'center' }}>
//             <CircularProgress sx={{ mb: 2 }} />
//             <Typography variant="h6">
//               Processing...
//             </Typography>
//             <Typography variant="body2" color="text.secondary">
//               Please wait while we process your request
//             </Typography>
//           </Card>
//         </Box>
//       )}
//     </Container>
//   );
// };

// export default ResumeParser;


// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   Container,
//   Card,
//   Grid,
//   Typography,
//   Avatar,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   TextField,
//   InputAdornment,
//   Chip,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   TablePagination,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   Checkbox,
//   alpha,
//   useTheme,
//   List,
//   ListItem,
//   ListItemText,
//   ListItemIcon,
//   Tabs,
//   Tab
// } from "@mui/material";

// import {
//   Work,
//   History,
//   AutoAwesome,
//   Email,
//   Phone,
//   CalendarToday,
//   Visibility,
//   CheckCircle,
//   Cancel,
//   Download,
//   Search,
//   Person,
//   LocationOn,
//   CloudUpload,
//   PictureAsPdf,
//   Description,
//   Close,
//   FormatListNumbered
// } from "@mui/icons-material";

// const ResumeParser = () => {
//   const theme = useTheme();
  
//   // Tab state
//   const [currentTab, setCurrentTab] = useState(0);
  
//   // Mock jobs data - Enhanced with more realistic data
//   const [jobs, setJobs] = useState([
//     { 
//       id: 1, 
//       title: "Frontend Developer", 
//       department: "Engineering", 
//       applicantsCount: 24, 
//       postedDate: "2024-01-15", 
//       status: "Active",
//       description: "React, JavaScript, TypeScript, HTML5, CSS3",
//       salary: "$90,000 - $120,000"
//     },
//     { 
//       id: 2, 
//       title: "Backend Developer", 
//       department: "Engineering", 
//       applicantsCount: 18, 
//       postedDate: "2024-01-10", 
//       status: "Active",
//       description: "Node.js, Python, MongoDB, AWS, Docker",
//       salary: "$100,000 - $130,000"
//     },
//     { 
//       id: 3, 
//       title: "UX Designer", 
//       department: "Design", 
//       applicantsCount: 12, 
//       postedDate: "2024-01-18", 
//       status: "Active",
//       description: "Figma, User Research, Prototyping, UI/UX",
//       salary: "$80,000 - $110,000"
//     },
//     { 
//       id: 4, 
//       title: "Product Manager", 
//       department: "Product", 
//       applicantsCount: 15, 
//       postedDate: "2024-01-12", 
//       status: "Active",
//       description: "Product Strategy, Agile, User Stories, Roadmapping",
//       salary: "$110,000 - $140,000"
//     }
//   ]);

//   // Enhanced resumes data with more realistic information
//   const [resumes, setResumes] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Davis", 
//       email: "john.davis@example.com", 
//       phone: "+1 (555) 123-4567", 
//       resume: "john_davis_resume.pdf", 
//       appliedDate: "2024-01-20", 
//       status: "Pending", 
//       jobId: 1, 
//       jobTitle: "Frontend Developer", 
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux", "Webpack"],
//       score: 85,
//       matchPercentage: 92,
//       rank: 1,
//       education: "BS Computer Science - MIT",
//       summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications"
//     },
//     { 
//       id: 2, 
//       applicantToken: "APP002", 
//       name: "Sarah Chen", 
//       email: "sarah.chen@example.com", 
//       phone: "+1 (555) 987-6543", 
//       resume: "sarah_chen_resume.docx", 
//       appliedDate: "2024-01-19", 
//       status: "Pending", 
//       jobId: 1, 
//       jobTitle: "Frontend Developer", 
//       experience: "3 years", 
//       location: "San Francisco, CA", 
//       skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX", "Jest", "Git"],
//       score: 78,
//       matchPercentage: 87,
//       rank: 2,
//       education: "BS Design & CS - Stanford",
//       summary: "Creative frontend developer passionate about user experience and modern web technologies"
//     },
//     { 
//       id: 3, 
//       applicantToken: "APP003", 
//       name: "Mike Rodriguez", 
//       email: "mike.rodriguez@example.com", 
//       phone: "+1 (555) 456-7890", 
//       resume: "mike_rodriguez_resume.pdf", 
//       appliedDate: "2024-01-18", 
//       status: "Selected", 
//       jobId: 2, 
//       jobTitle: "Backend Developer", 
//       experience: "4 years", 
//       location: "Austin, TX", 
//       skills: ["Node.js", "Python", "MongoDB", "AWS", "Docker", "Redis", "SQL"],
//       score: 92,
//       matchPercentage: 95,
//       rank: 1,
//       education: "MS Computer Science - UT Austin",
//       summary: "Backend engineer specializing in distributed systems and cloud infrastructure"
//     },
//     { 
//       id: 4, 
//       applicantToken: "APP004", 
//       name: "Emily Watson", 
//       email: "emily.watson@example.com", 
//       phone: "+1 (555) 234-5678", 
//       resume: "emily_watson_resume.pdf", 
//       appliedDate: "2024-01-21", 
//       status: "Pending", 
//       jobId: 1, 
//       jobTitle: "Frontend Developer", 
//       experience: "2 years", 
//       location: "Chicago, IL", 
//       skills: ["React", "JavaScript", "CSS3", "Bootstrap", "REST APIs", "JQuery"],
//       score: 65,
//       matchPercentage: 72,
//       rank: 3,
//       education: "BS Software Engineering - UIUC",
//       summary: "Junior frontend developer eager to learn and contribute to innovative projects"
//     },
//     { 
//       id: 5, 
//       applicantToken: "APP005", 
//       name: "David Kim", 
//       email: "david.kim@example.com", 
//       phone: "+1 (555) 876-5432", 
//       resume: "david_kim_resume.pdf", 
//       appliedDate: "2024-01-17", 
//       status: "Rejected", 
//       jobId: 2, 
//       jobTitle: "Backend Developer", 
//       experience: "6 years", 
//       location: "Seattle, WA", 
//       skills: ["Java", "Spring Boot", "MySQL", "Kubernetes", "AWS", "Microservices"],
//       score: 88,
//       matchPercentage: 82,
//       rank: 2,
//       education: "BS Computer Engineering - UW",
//       summary: "Experienced backend developer with strong Java and cloud architecture skills"
//     }
//   ]);

//   // AI Sort History data - Pre-populated with demo history
//   const [aiSortHistory, setAiSortHistory] = useState([
//     { 
//       id: 1, 
//       jobId: 1, 
//       jobTitle: "Frontend Developer", 
//       date: "2024-01-22", 
//       resumesProcessed: 8, 
//       status: "Completed",
//       topCandidate: "Sarah Chen",
//       avgScore: 76
//     },
//     { 
//       id: 2, 
//       jobId: 2, 
//       jobTitle: "Backend Developer", 
//       date: "2024-01-21", 
//       resumesProcessed: 6, 
//       status: "Completed",
//       topCandidate: "Mike Rodriguez",
//       avgScore: 82
//     },
//     { 
//       id: 3, 
//       jobId: 1, 
//       jobTitle: "Frontend Developer", 
//       date: "2024-01-18", 
//       resumesProcessed: 5, 
//       status: "Completed",
//       topCandidate: "John Davis",
//       avgScore: 74
//     }
//   ]);

//   // Ranking list data - Pre-populated with demo ranking
//   const [rankingList, setRankingList] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Davis", 
//       email: "john.davis@example.com", 
//       phone: "+1 (555) 123-4567", 
//       resume: "john_davis_resume.pdf", 
//       appliedDate: "2024-01-20", 
//       status: "Pending", 
//       jobId: 1, 
//       jobTitle: "Frontend Developer", 
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux", "Webpack"],
//       score: 85,
//       matchPercentage: 92,
//       rank: 1,
//       education: "BS Computer Science - MIT",
//       summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications",
//       strengths: ["React Expertise", "TypeScript", "Performance Optimization"],
//       improvements: ["Could improve testing experience"]
//     },
//     { 
//       id: 2, 
//       applicantToken: "APP002", 
//       name: "Sarah Chen", 
//       email: "sarah.chen@example.com", 
//       phone: "+1 (555) 987-6543", 
//       resume: "sarah_chen_resume.docx", 
//       appliedDate: "2024-01-19", 
//       status: "Pending", 
//       jobId: 1, 
//       jobTitle: "Frontend Developer", 
//       experience: "3 years", 
//       location: "San Francisco, CA", 
//       skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX", "Jest", "Git"],
//       score: 78,
//       matchPercentage: 87,
//       rank: 2,
//       education: "BS Design & CS - Stanford",
//       summary: "Creative frontend developer passionate about user experience and modern web technologies",
//       strengths: ["UI/UX Focus", "Clean Code", "Collaboration"],
//       improvements: ["Limited TypeScript experience"]
//     },
//     { 
//       id: 4, 
//       applicantToken: "APP004", 
//       name: "Emily Watson", 
//       email: "emily.watson@example.com", 
//       phone: "+1 (555) 234-5678", 
//       resume: "emily_watson_resume.pdf", 
//       appliedDate: "2024-01-21", 
//       status: "Pending", 
//       jobId: 1, 
//       jobTitle: "Frontend Developer", 
//       experience: "2 years", 
//       location: "Chicago, IL", 
//       skills: ["React", "JavaScript", "CSS3", "Bootstrap", "REST APIs", "JQuery"],
//       score: 65,
//       matchPercentage: 72,
//       rank: 3,
//       education: "BS Software Engineering - UIUC",
//       summary: "Junior frontend developer eager to learn and contribute to innovative projects",
//       strengths: ["Fast Learner", "Modern React", "Communication"],
//       improvements: ["Limited professional experience"]
//     }
//   ]);

//   const [selectedJob, setSelectedJob] = useState("");
//   const [selectedResumes, setSelectedResumes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [selectedResume, setSelectedResume] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
//   const [aiSortModalOpen, setAiSortModalOpen] = useState(false);
//   const [historyModalOpen, setHistoryModalOpen] = useState(false);
//   const [dragActive, setDragActive] = useState(false);
//   const [uploadedFiles, setUploadedFiles] = useState([]);

//   // Handlers
//   const handleTabChange = (event, newValue) => {
//     setCurrentTab(newValue);
//   };

//   const handleJobSelect = (e) => {
//     setSelectedJob(e.target.value);
//     setSelectedResumes([]);
//     setPage(0);
//     // Reset to first tab when job changes
//     setCurrentTab(0);
//   };

//   const handleResumeSelect = (token) => {
//     setSelectedResumes(prev => 
//       prev.includes(token) ? prev.filter(t => t !== token) : [...prev, token]
//     );
//   };

//   const handleSelectAll = () => {
//     const currentPageTokens = displayedResumes.map(r => r.applicantToken);
//     if (selectedResumes.length === currentPageTokens.length) {
//       setSelectedResumes([]);
//     } else {
//       setSelectedResumes(currentPageTokens);
//     }
//   };

//   const handleChangePage = (event, newPage) => setPage(newPage);
  
//   const handleChangeRowsPerPage = (event) => { 
//     setRowsPerPage(parseInt(event.target.value, 10)); 
//     setPage(0); 
//   };

//   const showSnackbar = (msg, sev) => setSnackbar({ open: true, message: msg, severity: sev });
//   const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

//   const getFilteredResumes = () => {
//     if (!selectedJob) return [];
//     let filtered = resumes.filter(r => r.jobId === parseInt(selectedJob));
    
//     if (searchTerm) {
//       filtered = filtered.filter(r => 
//         r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//         r.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
//         r.phone.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
    
//     if (statusFilter !== "all") {
//       filtered = filtered.filter(r => r.status === statusFilter);
//     }
    
//     return filtered;
//   };

//   const displayedResumes = getFilteredResumes().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );
  
//   const selectedJobData = jobs.find(job => job.id === parseInt(selectedJob));
  
//   const statusCounts = {
//     all: resumes.filter(r => r.jobId === parseInt(selectedJob)).length,
//     Pending: resumes.filter(r => r.jobId === parseInt(selectedJob) && r.status === "Pending").length,
//     Selected: resumes.filter(r => r.jobId === parseInt(selectedJob) && r.status === "Selected").length,
//     Rejected: resumes.filter(r => r.jobId === parseInt(selectedJob) && r.status === "Rejected").length
//   };

//   const handlePreview = (resume) => { 
//     setSelectedResume(resume); 
//     setPreviewOpen(true); 
//   };
  
//   const handleClosePreview = () => { 
//     setPreviewOpen(false); 
//     setSelectedResume(null); 
//   };
  
//   const getStatusColor = (status) => ({ 
//     Selected: "success", 
//     Rejected: "error", 
//     Pending: "warning" 
//   }[status] || "default");

//   const getInitials = (name) => {
//     return name.split(' ').map(n => n[0]).join('').toUpperCase();
//   };

//   const handleStatusChange = (applicantToken, newStatus) => {
//     setResumes(prev => prev.map(resume => 
//       resume.applicantToken === applicantToken ? 
//         { ...resume, status: newStatus } : resume
//     ));
    
//     // Also update ranking list if candidate is there
//     setRankingList(prev => prev.map(resume => 
//       resume.applicantToken === applicantToken ? 
//         { ...resume, status: newStatus } : resume
//     ));
    
//     showSnackbar(`Status updated to ${newStatus}`, "success");
//   };

//   const handleDownloadResumes = () => {
//     if (selectedResumes.length === 0) {
//       showSnackbar("Please select resumes first", "warning");
//       return;
//     }
    
//     setLoading(true);
//     showSnackbar(`Downloading ${selectedResumes.length} resumes...`, "info");
    
//     setTimeout(() => {
//       setLoading(false);
//       showSnackbar(`Successfully downloaded ${selectedResumes.length} resumes`, "success");
//       // Move to AI Sort tab after download
//       setCurrentTab(1);
//     }, 2000);
//   };

//   const handleSortWithAI = () => {
//     if (selectedResumes.length === 0 && uploadedFiles.length === 0) {
//       showSnackbar("Please select resumes or upload files to sort", "warning");
//       return;
//     }
//     setAiSortModalOpen(true);
//   };

//   const handleDrag = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true);
//     } else if (e.type === "dragleave") {
//       setDragActive(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);

//     if (e.dataTransfer.files && e.dataTransfer.files[0]) {
//       const files = Array.from(e.dataTransfer.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size,
//         file: file
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const handleFileUpload = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       const files = Array.from(e.target.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size,
//         file: file
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const removeFile = (id) => {
//     setUploadedFiles(prev => prev.filter(file => file.id !== id));
//   };

//   const processAISort = () => {
//     setLoading(true);
//     setAiSortModalOpen(false);
//     showSnackbar("AI sorting in progress...", "info");
    
//     // Simulate AI sorting and generate ranking
//     const processedResumes = [
//       ...resumes.filter(r => selectedResumes.includes(r.applicantToken)),
//       ...uploadedFiles.map((file, index) => ({
//         id: resumes.length + index + 1,
//         applicantToken: `UPL${String(index + 1).padStart(3, '0')}`,
//         name: `Candidate from ${file.name.split('.')[0]}`,
//         email: `candidate${index + 1}@example.com`,
//         phone: "+1 (555) 000-0000",
//         resume: file.name,
//         appliedDate: new Date().toISOString().split('T')[0],
//         status: "Pending",
//         jobId: parseInt(selectedJob),
//         jobTitle: selectedJobData?.title,
//         experience: "Not specified",
//         location: "Unknown",
//         skills: ["AI Processed"],
//         score: Math.floor(Math.random() * 30) + 70, // Random score between 70-100
//         matchPercentage: Math.floor(Math.random() * 20) + 80, // Random match 80-100%
//         rank: 0,
//         education: "AI Analyzed",
//         summary: "Resume processed and analyzed by AI system"
//       }))
//     ];

//     // Sort by score and assign ranks
//     const sortedResumes = processedResumes
//       .sort((a, b) => b.score - a.score)
//       .map((resume, index) => ({
//         ...resume,
//         rank: index + 1
//       }));

//     setRankingList(sortedResumes);
    
//     // Add to history
//     const newHistoryItem = {
//       id: aiSortHistory.length + 1,
//       jobId: parseInt(selectedJob),
//       jobTitle: selectedJobData?.title,
//       date: new Date().toISOString().split('T')[0],
//       resumesProcessed: sortedResumes.length,
//       status: "Completed",
//       topCandidate: sortedResumes[0]?.name || "No candidates",
//       avgScore: Math.round(sortedResumes.reduce((acc, curr) => acc + curr.score, 0) / sortedResumes.length)
//     };
    
//     setAiSortHistory(prev => [newHistoryItem, ...prev]);
    
//     setTimeout(() => {
//       setLoading(false);
//       setUploadedFiles([]);
//       setSelectedResumes([]);
//       showSnackbar("AI sorting completed successfully!", "success");
//       // Move to Ranking tab after completion
//       setCurrentTab(2);
//     }, 3000);
//   };

//   const getJobHistory = () => {
//     if (!selectedJob) return aiSortHistory;
//     return aiSortHistory.filter(history => history.jobId === parseInt(selectedJob));
//   };

//   // Tab configuration
//   const tabs = [
//     { label: "Download Resumes", icon: <Download fontSize="small" /> },
//     { label: "Sort with AI", icon: <AutoAwesome fontSize="small" /> },
//     { label: "Ranking List", icon: <FormatListNumbered fontSize="small" /> },
//     { label: "History", icon: <History fontSize="small" /> }
//   ];

//   // Demo file data for upload
//   const demoFiles = [
//     { id: "demo1", name: "alex_thompson_resume.pdf", size: 2450000 },
//     { id: "demo2", name: "maria_garcia_resume.docx", size: 1850000 },
//     { id: "demo3", name: "robert_wilson_resume.pdf", size: 3120000 }
//   ];

//   const addDemoFiles = () => {
//     setUploadedFiles(demoFiles);
//     showSnackbar("Demo files added for testing", "info");
//   };

//   return (
//     <Container maxWidth="xl" sx={{ py: 3 }}>
//       {/* Job Selection Card */}
//       <Card sx={{ p: 2.5, mb: 3, borderRadius: 2 }}>
//         <FormControl fullWidth>
//           <InputLabel>Select Job Posting for Resume Analysis</InputLabel>
//           <Select 
//             value={selectedJob} 
//             label="Select Job Posting for Resume Analysis" 
//             onChange={handleJobSelect}
//             renderValue={(value) => {
//               const job = jobs.find(j => j.id === value);
//               return job ? `${job.title} - ${job.department}` : "Type to search jobs by title, ID, or owner...";
//             }}
//           >
//             {jobs.map(job => (
//               <MenuItem key={job.id} value={job.id}>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, width: '100%' }}>
//                   <Avatar sx={{ 
//                     bgcolor: 'primary.main', 
//                     width: 36, 
//                     height: 36 
//                   }}>
//                     <Work fontSize="small" />
//                   </Avatar>
//                   <Box sx={{ flexGrow: 1 }}>
//                     <Typography variant="body1" fontWeight="medium">
//                       {job.title}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {job.department} • {job.applicantsCount} applicants • Posted {job.postedDate}
//                     </Typography>
//                     <Typography variant="body2" color="primary" sx={{ mt: 0.5, fontSize: '0.75rem' }}>
//                       {job.description}
//                     </Typography>
//                   </Box>
//                   <Chip 
//                     label={job.status} 
//                     size="small" 
//                     color={job.status === "Active" ? "success" : "default"}
//                     variant="outlined"
//                   />
//                 </Box>
//               </MenuItem>
//             ))}
//           </Select>
//         </FormControl>
//       </Card>

//       {selectedJob ? (
//         <>
//           {/* Tabs Section */}
//           <Card sx={{ mb: 2, borderRadius: 2 }}>
//             <Tabs 
//               value={currentTab} 
//               onChange={handleTabChange}
//               variant="fullWidth"
//               sx={{
//                 borderBottom: `1px solid ${theme.palette.divider}`,
//                 '& .MuiTab-root': {
//                   py: 1.5,
//                   minHeight: 'auto',
//                   fontSize: '0.875rem'
//                 }
//               }}
//             >
//               {tabs.map((tab, index) => (
//                 <Tab 
//                   key={index}
//                   icon={tab.icon}
//                   iconPosition="start"
//                   label={tab.label}
//                   sx={{
//                     fontWeight: currentTab === index ? '600' : '400',
//                     fontSize: '0.875rem'
//                   }}
//                 />
//               ))}
//             </Tabs>
//           </Card>

//           {/* Tab Content */}
//           <Card sx={{ p: 2.5, borderRadius: 2 }}>
//             {/* Tab 1: Download Resumes */}
//             {currentTab === 0 && (
//               <Box>
//                 <Typography variant="h6" gutterBottom fontWeight="600">
//                   Select and Download Resumes - {selectedJobData?.title}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                   Choose resumes you want to download for AI processing. {selectedJobData?.applicantsCount} applicants found.
//                 </Typography>

//                 {/* Stats and Actions */}
//                 <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
//                   <Grid item xs={12} md={6}>
//                     <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                       <Chip 
//                         label={`All (${statusCounts.all})`}
//                         onClick={() => setStatusFilter("all")}
//                         variant={statusFilter === "all" ? "filled" : "outlined"}
//                         color={statusFilter === "all" ? "primary" : "default"}
//                         size="small"
//                       />
//                       <Chip 
//                         label={`Pending (${statusCounts.Pending})`}
//                         onClick={() => setStatusFilter("Pending")}
//                         variant={statusFilter === "Pending" ? "filled" : "outlined"}
//                         color={statusFilter === "Pending" ? "warning" : "default"}
//                         size="small"
//                       />
//                       <Chip 
//                         label={`Selected (${statusCounts.Selected})`}
//                         onClick={() => setStatusFilter("Selected")}
//                         variant={statusFilter === "Selected" ? "filled" : "outlined"}
//                         color={statusFilter === "Selected" ? "success" : "default"}
//                         size="small"
//                       />
//                       <Chip 
//                         label={`Rejected (${statusCounts.Rejected})`}
//                         onClick={() => setStatusFilter("Rejected")}
//                         variant={statusFilter === "Rejected" ? "filled" : "outlined"}
//                         color={statusFilter === "Rejected" ? "error" : "default"}
//                         size="small"
//                       />
//                     </Box>
//                   </Grid>
                  
//                   <Grid item xs={12} md={6} sx={{ 
//                     display: 'flex', 
//                     gap: 1, 
//                     justifyContent: { xs: 'flex-start', md: 'flex-end' } 
//                   }}>
//                     {selectedResumes.length > 0 && (
//                       <Chip 
//                         label={`${selectedResumes.length} selected`} 
//                         color="primary" 
//                         variant="outlined"
//                         size="small"
//                         onDelete={() => setSelectedResumes([])}
//                       />
//                     )}
                    
//                     <Button 
//                       startIcon={<Download fontSize="small" />}
//                       variant="contained"
//                       size="small"
//                       onClick={handleDownloadResumes}
//                       disabled={selectedResumes.length === 0 || loading}
//                     >
//                       Download Selected
//                     </Button>

//                     {/* Demo helper button */}
//                     <Button 
//                       variant="outlined"
//                       size="small"
//                       onClick={() => {
//                         const allTokens = getFilteredResumes().map(r => r.applicantToken);
//                         setSelectedResumes(allTokens);
//                         showSnackbar(`Selected all ${allTokens.length} resumes for demo`, "info");
//                       }}
//                     >
//                       Select All for Demo
//                     </Button>
//                   </Grid>
//                 </Grid>

//                 {/* Search Bar */}
//                 <Card sx={{ p: 1.5, mb: 2, borderRadius: 1 }}>
//                   <TextField
//                     fullWidth
//                     placeholder="Search resumes by name, email, or phone..."
//                     value={searchTerm}
//                     onChange={e => setSearchTerm(e.target.value)}
//                     size="small"
//                     InputProps={{ 
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <Search fontSize="small" color="action" />
//                         </InputAdornment>
//                       )
//                     }}
//                   />
//                 </Card>

//                 {/* Resumes Table */}
//                 <TableContainer>
//                   <Table>
//                     <TableHead>
//                       <TableRow sx={{ 
//                         bgcolor: theme.palette.grey[50],
//                         '& th': { 
//                           fontWeight: '600',
//                           fontSize: '0.75rem',
//                           py: 1
//                         }
//                       }}>
//                         <TableCell sx={{ width: 50 }}>
//                           <Checkbox 
//                             size="small"
//                             checked={selectedResumes.length === displayedResumes.length && displayedResumes.length > 0}
//                             onChange={handleSelectAll}
//                             indeterminate={selectedResumes.length > 0 && selectedResumes.length < displayedResumes.length}
//                           />
//                         </TableCell>
//                         <TableCell>Candidate Name</TableCell>
//                         <TableCell>Email</TableCell>
//                         <TableCell>Phone</TableCell>
//                         <TableCell>Applied Date</TableCell>
//                         <TableCell>Status</TableCell>
//                         <TableCell align="center">Actions</TableCell>
//                       </TableRow>
//                     </TableHead>
                    
//                     <TableBody>
//                       {displayedResumes.length === 0 ? (
//                         <TableRow>
//                           <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
//                             <Box sx={{ textAlign: 'center' }}>
//                               <Person sx={{ fontSize: 48, color: 'text.secondary', mb: 1, opacity: 0.5 }} />
//                               <Typography variant="body1" color="text.secondary" gutterBottom>
//                                 No resumes found
//                               </Typography>
//                               <Typography variant="body2" color="text.secondary">
//                                 {searchTerm || statusFilter !== "all" ? 
//                                   "Try adjusting your search or filters" : 
//                                   "No resumes found for this position"}
//                               </Typography>
//                             </Box>
//                           </TableCell>
//                         </TableRow>
//                       ) : (
//                         displayedResumes.map(resume => (
//                           <TableRow 
//                             key={resume.applicantToken} 
//                             hover
//                             sx={{ 
//                               '&:last-child td': { borderBottom: 0 },
//                               bgcolor: selectedResumes.includes(resume.applicantToken) ? 
//                                 alpha(theme.palette.primary.main, 0.04) : 'inherit'
//                             }}
//                           >
//                             <TableCell>
//                               <Checkbox 
//                                 size="small"
//                                 checked={selectedResumes.includes(resume.applicantToken)}
//                                 onChange={() => handleResumeSelect(resume.applicantToken)}
//                               />
//                             </TableCell>
                            
//                             <TableCell>
//                               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//                                 <Avatar sx={{ 
//                                   bgcolor: 'primary.main', 
//                                   width: 36, 
//                                   height: 36,
//                                   fontWeight: '600',
//                                   fontSize: '0.875rem'
//                                 }}>
//                                   {getInitials(resume.name)}
//                                 </Avatar>
//                                 <Box>
//                                   <Typography variant="body2" fontWeight="medium">
//                                     {resume.name}
//                                   </Typography>
//                                   <Typography variant="caption" color="text.secondary">
//                                     {resume.location} • {resume.experience}
//                                   </Typography>
//                                 </Box>
//                               </Box>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Typography variant="body2">
//                                 {resume.email}
//                               </Typography>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Typography variant="body2">
//                                 {resume.phone}
//                               </Typography>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Typography variant="body2">
//                                 {new Date(resume.appliedDate).toLocaleDateString('en-US', {
//                                   year: 'numeric',
//                                   month: 'short',
//                                   day: 'numeric'
//                                 })}
//                               </Typography>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Chip 
//                                 label={resume.status} 
//                                 color={getStatusColor(resume.status)} 
//                                 size="small"
//                                 variant="filled"
//                               />
//                             </TableCell>
                            
//                             <TableCell align="center">
//                               <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
//                                 <Button 
//                                   size="small" 
//                                   startIcon={<Visibility fontSize="small" />}
//                                   onClick={() => handlePreview(resume)}
//                                   variant="outlined"
//                                   sx={{ minWidth: 'auto' }}
//                                 >
//                                   View
//                                 </Button>
//                               </Box>
//                             </TableCell>
//                           </TableRow>
//                         ))
//                       )}
//                     </TableBody>
//                   </Table>
//                 </TableContainer>
                
//                 {displayedResumes.length > 0 && (
//                   <TablePagination
//                     rowsPerPageOptions={[5, 10, 25]}
//                     component="div"
//                     count={getFilteredResumes().length}
//                     rowsPerPage={rowsPerPage}
//                     page={page}
//                     onPageChange={handleChangePage}
//                     onRowsPerPageChange={handleChangeRowsPerPage}
//                     sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
//                   />
//                 )}
//               </Box>
//             )}

//             {/* Tab 2: Sort with AI */}
//             {currentTab === 1 && (
//               <Box>
//                 <Typography variant="h6" gutterBottom fontWeight="600">
//                   AI Resume Sorting - {selectedJobData?.title}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                   Upload resumes or use downloaded ones for AI-powered sorting and ranking
//                 </Typography>

//                 <Grid container spacing={2}>
//                   <Grid item xs={12} md={6}>
//                     <Card sx={{ p: 2, height: '100%', borderRadius: 2 }}>
//                       <Typography variant="subtitle1" gutterBottom fontWeight="600">
//                         Upload New Resumes
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                         Drag and drop or click to upload resume files (PDF, DOC, DOCX)
//                       </Typography>

//                       <Box
//                         onDragEnter={handleDrag}
//                         onDragLeave={handleDrag}
//                         onDragOver={handleDrag}
//                         onDrop={handleDrop}
//                         sx={{
//                           border: `2px dashed ${dragActive ? theme.palette.primary.main : theme.palette.grey[300]}`,
//                           borderRadius: 1.5,
//                           p: 3,
//                           textAlign: 'center',
//                           bgcolor: dragActive ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
//                           cursor: 'pointer',
//                           transition: 'all 0.2s ease',
//                           '&:hover': {
//                             borderColor: theme.palette.primary.main,
//                             bgcolor: alpha(theme.palette.primary.main, 0.02)
//                           }
//                         }}
//                         onClick={() => document.getElementById('file-upload').click()}
//                       >
//                         <CloudUpload sx={{ fontSize: 40, color: 'primary.main', mb: 1.5 }} />
//                         <Typography variant="body1" gutterBottom fontWeight="medium">
//                           Drag & Drop Resumes Here
//                         </Typography>
//                         <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
//                           or click to browse files
//                         </Typography>
//                         <Button variant="outlined" component="span" size="small">
//                           Browse Files
//                         </Button>
//                         <input
//                           id="file-upload"
//                           type="file"
//                           multiple
//                           accept=".pdf,.doc,.docx"
//                           style={{ display: 'none' }}
//                           onChange={handleFileUpload}
//                         />
//                       </Box>

//                       <Box sx={{ mt: 1.5, textAlign: 'center' }}>
//                         <Button 
//                           variant="text" 
//                           size="small"
//                           onClick={addDemoFiles}
//                         >
//                           Add Demo Files for Testing
//                         </Button>
//                       </Box>

//                       {uploadedFiles.length > 0 && (
//                         <Box sx={{ mt: 2 }}>
//                           <Typography variant="subtitle1" gutterBottom fontWeight="600">
//                             Uploaded Files ({uploadedFiles.length})
//                           </Typography>
//                           <List sx={{ bgcolor: 'grey.50', borderRadius: 1 }}>
//                             {uploadedFiles.map((file) => (
//                               <ListItem
//                                 key={file.id}
//                                 secondaryAction={
//                                   <IconButton edge="end" size="small" onClick={() => removeFile(file.id)}>
//                                     <Close fontSize="small" />
//                                   </IconButton>
//                                 }
//                                 sx={{ py: 0.5 }}
//                               >
//                                 <ListItemIcon sx={{ minWidth: 32 }}>
//                                   {file.name.toLowerCase().endsWith('.pdf') ? (
//                                     <PictureAsPdf color="error" fontSize="small" />
//                                   ) : (
//                                     <Description color="primary" fontSize="small" />
//                                   )}
//                                 </ListItemIcon>
//                                 <ListItemText
//                                   primary={file.name}
//                                   primaryTypographyProps={{ variant: 'body2' }}
//                                   secondary={`${(file.size / 1024 / 1024).toFixed(2)} MB`}
//                                   secondaryTypographyProps={{ variant: 'caption' }}
//                                 />
//                               </ListItem>
//                             ))}
//                           </List>
//                         </Box>
//                       )}
//                     </Card>
//                   </Grid>

//                   <Grid item xs={12} md={6}>
//                     <Card sx={{ p: 2, height: '100%', borderRadius: 2 }}>
//                       <Typography variant="subtitle1" gutterBottom fontWeight="600">
//                         Selected Resumes from Downloads
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                         Resumes selected from the download section
//                       </Typography>

//                       {selectedResumes.length > 0 ? (
//                         <Box>
//                           <Paper variant="outlined" sx={{ p: 1.5, bgcolor: 'primary.light', mb: 1.5 }}>
//                             <Typography variant="body2">
//                               <strong>{selectedResumes.length}</strong> resumes selected from the table.
//                             </Typography>
//                           </Paper>
                          
//                           <List>
//                             {resumes
//                               .filter(r => selectedResumes.includes(r.applicantToken))
//                               .map(resume => (
//                                 <ListItem key={resume.applicantToken} divider sx={{ py: 1 }}>
//                                   <ListItemIcon sx={{ minWidth: 40 }}>
//                                     <Avatar sx={{ bgcolor: 'primary.main', width: 28, height: 28, fontSize: '0.75rem' }}>
//                                       {getInitials(resume.name)}
//                                     </Avatar>
//                                   </ListItemIcon>
//                                   <ListItemText
//                                     primary={resume.name}
//                                     secondary={`Score: ${resume.score || 'N/A'} • ${resume.experience}`}
//                                     primaryTypographyProps={{ variant: 'body2', fontWeight: 'medium' }}
//                                     secondaryTypographyProps={{ variant: 'caption' }}
//                                   />
//                                 </ListItem>
//                               ))}
//                           </List>
//                         </Box>
//                       ) : (
//                         <Box sx={{ textAlign: 'center', py: 3 }}>
//                           <Person sx={{ fontSize: 40, color: 'text.secondary', mb: 1.5, opacity: 0.5 }} />
//                           <Typography variant="body1" color="text.secondary">
//                             No resumes selected
//                           </Typography>
//                           <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
//                             Go to "Download Resumes" tab to select resumes, or upload files on the left.
//                           </Typography>
//                         </Box>
//                       )}
//                     </Card>
//                   </Grid>
//                 </Grid>

//                 <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3, gap: 1.5 }}>
//                   <Button 
//                     variant="outlined"
//                     size="small"
//                     onClick={() => setCurrentTab(0)}
//                   >
//                     Back to Download
//                   </Button>
//                   <Button 
//                     variant="contained"
//                     size="medium"
//                     startIcon={<AutoAwesome fontSize="small" />}
//                     onClick={handleSortWithAI}
//                     disabled={(selectedResumes.length === 0 && uploadedFiles.length === 0) || loading}
//                     sx={{
//                       background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
//                       px: 3,
//                       py: 1
//                     }}
//                   >
//                     Start AI Sorting
//                   </Button>
//                 </Box>

//                 {/* Demo Info Card */}
//                 <Card sx={{ p: 1.5, mt: 2, bgcolor: 'info.light', borderRadius: 1 }}>
//                   <Typography variant="body2">
//                     <strong>Demo Tip:</strong> Select resumes from the Download tab or use the "Add Demo Files" button above to test the AI sorting functionality.
//                   </Typography>
//                 </Card>
//               </Box>
//             )}

//             {/* Tab 3: Ranking List */}
//             {currentTab === 2 && (
//               <Box>
//                 <Typography variant="h6" gutterBottom fontWeight="600">
//                   AI Ranking Results - {selectedJobData?.title}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                   Resumes ranked by AI based on job requirements and candidate qualifications
//                 </Typography>

//                 {rankingList.length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <FormatListNumbered sx={{ fontSize: 56, color: 'text.secondary', mb: 1.5, opacity: 0.5 }} />
//                     <Typography variant="h6" color="text.secondary" gutterBottom>
//                       No ranking data available
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                       Use the "Sort with AI" tab to generate rankings
//                     </Typography>
//                     <Button 
//                       variant="contained" 
//                       size="small"
//                       onClick={() => setCurrentTab(1)}
//                       startIcon={<AutoAwesome fontSize="small" />}
//                     >
//                       Go to AI Sorting
//                     </Button>
//                   </Box>
//                 ) : (
//                   <TableContainer>
//                     <Table>
//                       <TableHead>
//                         <TableRow sx={{ 
//                           bgcolor: theme.palette.grey[50],
//                           '& th': { 
//                             fontWeight: '600',
//                             fontSize: '0.75rem',
//                             py: 1
//                           }
//                         }}>
//                           <TableCell sx={{ width: 70 }}>Rank</TableCell>
//                           <TableCell>Candidate Name</TableCell>
//                           <TableCell>Score</TableCell>
//                           <TableCell>Match %</TableCell>
//                           <TableCell>Experience</TableCell>
//                           <TableCell>Skills</TableCell>
//                           <TableCell>Status</TableCell>
//                           <TableCell align="center">Actions</TableCell>
//                         </TableRow>
//                       </TableHead>
                      
//                       <TableBody>
//                         {rankingList.map(resume => (
//                           <TableRow key={resume.applicantToken} hover>
//                             <TableCell>
//                               <Chip 
//                                 label={`#${resume.rank}`}
//                                 color={
//                                   resume.rank === 1 ? "primary" :
//                                   resume.rank === 2 ? "secondary" :
//                                   resume.rank === 3 ? "success" : "default"
//                                 }
//                                 variant="filled"
//                                 size="small"
//                                 sx={{ 
//                                   fontWeight: '600',
//                                   fontSize: '0.75rem'
//                                 }}
//                               />
//                             </TableCell>
                            
//                             <TableCell>
//                               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//                                 <Avatar sx={{ 
//                                   bgcolor: 'primary.main', 
//                                   width: 36, 
//                                   height: 36,
//                                   fontWeight: '600',
//                                   fontSize: '0.875rem'
//                                 }}>
//                                   {getInitials(resume.name)}
//                                 </Avatar>
//                                 <Box>
//                                   <Typography variant="body2" fontWeight="medium">
//                                     {resume.name}
//                                   </Typography>
//                                   <Typography variant="caption" color="text.secondary">
//                                     {resume.email}
//                                   </Typography>
//                                 </Box>
//                               </Box>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Typography variant="body2" fontWeight="600" color="primary">
//                                 {resume.score}/100
//                               </Typography>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Typography variant="body2" fontWeight="medium">
//                                 {resume.matchPercentage}%
//                               </Typography>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Typography variant="body2">
//                                 {resume.experience}
//                               </Typography>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', maxWidth: 180 }}>
//                                 {resume.skills.slice(0, 3).map((skill, index) => (
//                                   <Chip 
//                                     key={index}
//                                     label={skill}
//                                     size="small"
//                                     variant="outlined"
//                                   />
//                                 ))}
//                                 {resume.skills.length > 3 && (
//                                   <Chip 
//                                     label={`+${resume.skills.length - 3}`}
//                                     size="small"
//                                     variant="outlined"
//                                   />
//                                 )}
//                               </Box>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Chip 
//                                 label={resume.status} 
//                                 color={getStatusColor(resume.status)} 
//                                 size="small"
//                                 variant="filled"
//                               />
//                             </TableCell>
                            
//                             <TableCell align="center">
//                               <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
//                                 <Button 
//                                   size="small" 
//                                   startIcon={<Visibility fontSize="small" />}
//                                   onClick={() => handlePreview(resume)}
//                                   variant="outlined"
//                                   sx={{ minWidth: 'auto' }}
//                                 >
//                                   View
//                                 </Button>
                                
//                                 <IconButton 
//                                   size="small"
//                                   onClick={() => handleStatusChange(resume.applicantToken, "Selected")}
//                                   color="success"
//                                 >
//                                   <CheckCircle fontSize="small" />
//                                 </IconButton>
                                
//                                 <IconButton 
//                                   size="small"
//                                   onClick={() => handleStatusChange(resume.applicantToken, "Rejected")}
//                                   color="error"
//                                 >
//                                   <Cancel fontSize="small" />
//                                 </IconButton>
//                               </Box>
//                             </TableCell>
//                           </TableRow>
//                         ))}
//                       </TableBody>
//                     </Table>
//                   </TableContainer>
//                 )}

//                 {rankingList.length > 0 && (
//                   <Box sx={{ mt: 2, p: 1.5, bgcolor: 'success.light', borderRadius: 1 }}>
//                     <Typography variant="body2">
//                       <strong>AI Analysis Complete:</strong> The system has ranked {rankingList.length} candidates based on their match with the job requirements. Top candidate: <strong>{rankingList[0]?.name}</strong> with a score of {rankingList[0]?.score}/100.
//                     </Typography>
//                   </Box>
//                 )}
//               </Box>
//             )}

//             {/* Tab 4: History */}
//             {currentTab === 3 && (
//               <Box>
//                 <Typography variant="h6" gutterBottom fontWeight="600">
//                   AI Sort History - {selectedJobData?.title}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                   Previous AI sorting sessions for this job position
//                 </Typography>

//                 {getJobHistory().length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <History sx={{ fontSize: 56, color: 'text.secondary', mb: 1.5, opacity: 0.5 }} />
//                     <Typography variant="h6" color="text.secondary" gutterBottom>
//                       No AI sort history found
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Use the "Sort with AI" tab to start processing resumes
//                     </Typography>
//                   </Box>
//                 ) : (
//                   <List>
//                     {getJobHistory().map((history) => (
//                       <ListItem
//                         key={history.id}
//                         divider
//                         sx={{ 
//                           px: 0,
//                           py: 1.5
//                         }}
//                       >
//                         <ListItemIcon>
//                           <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
//                             <AutoAwesome fontSize="small" />
//                           </Avatar>
//                         </ListItemIcon>
//                         <Box sx={{ flexGrow: 1 }}>
//                           <ListItemText
//                             primary={`AI Sort Session - ${history.date}`}
//                             secondary={`${history.resumesProcessed} resumes processed • Job: ${history.jobTitle}`}
//                             primaryTypographyProps={{ variant: 'body2', fontWeight: 'medium' }}
//                             secondaryTypographyProps={{ variant: 'caption' }}
//                           />
//                           <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
//                             Top Candidate: <strong>{history.topCandidate}</strong> • Average Score: <strong>{history.avgScore}/100</strong>
//                           </Typography>
//                         </Box>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
//                           <Chip 
//                             label={history.status} 
//                             color={history.status === "Completed" ? "success" : "primary"}
//                             size="small"
//                           />
//                           <Button 
//                             size="small" 
//                             variant="outlined"
//                             onClick={() => {
//                               // Load this session's ranking data
//                               const sessionResumes = rankingList.filter(r => r.jobId === history.jobId);
//                               if (sessionResumes.length > 0) {
//                                 setRankingList(sessionResumes);
//                                 setCurrentTab(2); // Switch to ranking tab
//                               } else {
//                                 showSnackbar("No ranking data available for this session", "info");
//                               }
//                             }}
//                           >
//                             View Results
//                           </Button>
//                         </Box>
//                       </ListItem>
//                     ))}
//                   </List>
//                 )}

//                 {/* Demo History Info */}
//                 <Card sx={{ p: 1.5, mt: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
//                   <Typography variant="body2" color="text.secondary">
//                     <strong>Note:</strong> This shows all AI sorting sessions. Each session processes resumes and generates a ranked list that you can review in the "Ranking List" tab.
//                   </Typography>
//                 </Card>
//               </Box>
//             )}
//           </Card>
//         </>
//       ) : (
//         // Empty State when no job is selected
//         <Card sx={{ 
//           p: 6, 
//           textAlign: 'center',
//           borderRadius: 2,
//           background: `linear-gradient(135deg, ${alpha(theme.palette.background.default, 0.8)} 0%, ${alpha(theme.palette.background.paper, 0.8)} 100%)`
//         }}>
//           <Work sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//           <Typography variant="h5" color="text.secondary" gutterBottom fontWeight="600">
//             Select a Job Position
//           </Typography>
//           <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400, mx: 'auto', mb: 2 }}>
//             Choose a job position from the dropdown above to view and manage resumes. 
//             The system will show you applicants and allow AI-powered sorting and ranking.
//           </Typography>
//           <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 400, mx: 'auto' }}>
//             <strong>Demo Tip:</strong> Select "Frontend Developer" to see the most comprehensive demo data.
//           </Typography>
//         </Card>
//       )}

//       {/* Resume Preview Dialog */}
//       <Dialog 
//         open={previewOpen} 
//         onClose={handleClosePreview} 
//         maxWidth="md" 
//         fullWidth
//         PaperProps={{ sx: { borderRadius: 2 } }}
//       >
//         <DialogTitle sx={{ 
//           borderBottom: `1px solid ${theme.palette.divider}`,
//           pb: 2,
//           pt: 2
//         }}>
//           <Typography variant="h6" fontWeight="600">
//             Resume Preview - {selectedResume?.name}
//           </Typography>
//           <Typography variant="body2" color="text.secondary">
//             Application for {selectedResume?.jobTitle}
//           </Typography>
//         </DialogTitle>
        
//         <DialogContent sx={{ py: 2 }}>
//           {selectedResume && (
//             <Grid container spacing={3}>
//               <Grid item xs={12} md={6}>
//                 <Typography variant="subtitle1" gutterBottom fontWeight="600">
//                   Candidate Information
//                 </Typography>
                
//                 <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
//                   <Box>
//                     <Typography variant="body2" color="text.secondary" fontWeight="medium">
//                       Full Name
//                     </Typography>
//                     <Typography variant="body1">
//                       {selectedResume.name}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography variant="body2" color="text.secondary" fontWeight="medium">
//                       Contact Information
//                     </Typography>
//                     <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                       <Email fontSize="small" />
//                       {selectedResume.email}
//                     </Typography>
//                     <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                       <Phone fontSize="small" />
//                       {selectedResume.phone}
//                     </Typography>
//                   </Box>
                  
//                   <Box>
//                     <Typography variant="body2" color="text.secondary" fontWeight="medium">
//                       Location & Experience
//                     </Typography>
//                     <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                       <LocationOn fontSize="small" />
//                       {selectedResume.location}
//                     </Typography>
//                     <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                       <Work fontSize="small" />
//                       {selectedResume.experience}
//                     </Typography>
//                   </Box>

//                   <Box>
//                     <Typography variant="body2" color="text.secondary" fontWeight="medium">
//                       Education
//                     </Typography>
//                     <Typography variant="body1">
//                       {selectedResume.education}
//                     </Typography>
//                   </Box>

//                   {selectedResume.rank && (
//                     <Box>
//                       <Typography variant="body2" color="text.secondary" fontWeight="medium">
//                         AI Ranking
//                       </Typography>
//                       <Typography variant="body1">
//                         Rank: #{selectedResume.rank} • Score: {selectedResume.score}/100
//                       </Typography>
//                       <Typography variant="body1">
//                         Match: {selectedResume.matchPercentage}%
//                       </Typography>
//                       {selectedResume.strengths && (
//                         <Box sx={{ mt: 0.5 }}>
//                           <Typography variant="body2" color="success.main" fontWeight="medium">
//                             Strengths: {selectedResume.strengths.join(", ")}
//                           </Typography>
//                         </Box>
//                       )}
//                     </Box>
//                   )}
//                 </Box>
//               </Grid>
              
//               <Grid item xs={12} md={6}>
//                 <Typography variant="subtitle1" gutterBottom fontWeight="600">
//                   Professional Summary
//                 </Typography>
//                 <Paper variant="outlined" sx={{ p: 1.5, mb: 2 }}>
//                   <Typography variant="body2">
//                     {selectedResume.summary}
//                   </Typography>
//                 </Paper>

//                 <Typography variant="subtitle1" gutterBottom fontWeight="600">
//                   Resume File
//                 </Typography>
                
//                 <Paper 
//                   variant="outlined" 
//                   sx={{ 
//                     p: 2, 
//                     textAlign: 'center',
//                     bgcolor: alpha(theme.palette.primary.main, 0.02)
//                   }}
//                 >
//                   <Box sx={{ mb: 1.5 }}>
//                     {selectedResume.resume.toLowerCase().endsWith('.pdf') ? (
//                       <PictureAsPdf color="error" sx={{ fontSize: 40 }} />
//                     ) : (
//                       <Description color="primary" sx={{ fontSize: 40 }} />
//                     )}
//                   </Box>
//                   <Typography variant="body1" gutterBottom>
//                     {selectedResume.resume}
//                   </Typography>
//                   <Button 
//                     variant="contained" 
//                     size="small"
//                     startIcon={<Download fontSize="small" />}
//                     sx={{ mt: 1 }}
//                   >
//                     Download Resume
//                   </Button>
//                 </Paper>

//                 <Typography variant="subtitle1" gutterBottom fontWeight="600" sx={{ mt: 2 }}>
//                   Skills
//                 </Typography>
//                 <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
//                   {selectedResume.skills.map((skill, index) => (
//                     <Chip 
//                       key={index}
//                       label={skill}
//                       variant="outlined"
//                       size="small"
//                     />
//                   ))}
//                 </Box>
//               </Grid>
//             </Grid>
//           )}
//         </DialogContent>
        
//         <DialogActions sx={{ 
//           borderTop: `1px solid ${theme.palette.divider}`,
//           py: 1.5,
//           px: 2
//         }}>
//           <Button onClick={handleClosePreview} size="small">
//             Close
//           </Button>
//           <Button 
//             variant="contained"
//             size="small"
//             onClick={() => {
//               handleStatusChange(selectedResume.applicantToken, "Selected");
//               handleClosePreview();
//             }}
//           >
//             Mark as Selected
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* AI Sort Confirmation Modal */}
//       <Dialog
//         open={aiSortModalOpen}
//         onClose={() => setAiSortModalOpen(false)}
//         maxWidth="sm"
//         fullWidth
//         PaperProps={{ sx: { borderRadius: 2 } }}
//       >
//         <DialogTitle sx={{ pb: 1 }}>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <AutoAwesome color="primary" fontSize="small" />
//             <Typography variant="h6" fontWeight="600">Confirm AI Sorting</Typography>
//           </Box>
//         </DialogTitle>
//         <DialogContent>
//           <Typography variant="body1" sx={{ mb: 1.5 }}>
//             You are about to process {selectedResumes.length + uploadedFiles.length} resumes with AI:
//           </Typography>
//           <List dense>
//             {selectedResumes.length > 0 && (
//               <ListItem>
//                 <ListItemText 
//                   primary={`${selectedResumes.length} selected resumes`}
//                   secondary="From downloaded applications"
//                   primaryTypographyProps={{ variant: 'body2' }}
//                   secondaryTypographyProps={{ variant: 'caption' }}
//                 />
//               </ListItem>
//             )}
//             {uploadedFiles.length > 0 && (
//               <ListItem>
//                 <ListItemText 
//                   primary={`${uploadedFiles.length} uploaded files`}
//                   secondary="New resume files"
//                   primaryTypographyProps={{ variant: 'body2' }}
//                   secondaryTypographyProps={{ variant: 'caption' }}
//                 />
//               </ListItem>
//             )}
//           </List>
//           <Typography variant="body2" color="text.secondary">
//             The AI will analyze and rank candidates based on job requirements, skills, and experience.
//           </Typography>
//         </DialogContent>
//         <DialogActions sx={{ px: 2, pb: 2 }}>
//           <Button onClick={() => setAiSortModalOpen(false)} size="small">Cancel</Button>
//           <Button 
//             variant="contained" 
//             onClick={processAISort}
//             startIcon={<AutoAwesome fontSize="small" />}
//             size="small"
//           >
//             Start AI Processing
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar for notifications */}
//       <Snackbar 
//         open={snackbar.open} 
//         autoHideDuration={4000} 
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
//       >
//         <Alert 
//           onClose={handleCloseSnackbar} 
//           severity={snackbar.severity}
//           variant="filled"
//           sx={{ width: '100%' }}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>

//       {/* Loading Overlay */}
//       {loading && (
//         <Box sx={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0,0,0,0.5)',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           zIndex: 9999
//         }}>
//           <Card sx={{ p: 3, textAlign: 'center', minWidth: 280, borderRadius: 2 }}>
//             <CircularProgress sx={{ mb: 1.5 }} size={32} />
//             <Typography variant="h6">
//               AI Processing...
//             </Typography>
//             <Typography variant="body2" color="text.secondary">
//               Analyzing resumes and generating rankings
//             </Typography>
//           </Card>
//         </Box>
//       )}
//     </Container>
//   );
// };

// export default ResumeParser;



// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   Container,
//   Card,
//   Grid,
//   Typography,
//   Avatar,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   TextField,
//   InputAdornment,
//   Chip,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   TablePagination,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   Checkbox,
//   alpha,
//   useTheme,
//   Tabs,
//   Tab,
//   Divider,
//   LinearProgress
// } from "@mui/material";

// import {
//   Work,
//   History,
//   AutoAwesome,
//   Email,
//   Phone,
//   Visibility,
//   CheckCircle,
//   Cancel,
//   Download,
//   Search,
//   Person,
//   LocationOn,
//   CloudUpload,
//   PictureAsPdf,
//   Close,
//   FormatListNumbered,
//   Star,
//   Business,
//   CalendarToday,
//   FilterList
// } from "@mui/icons-material";

// const ResumeParser = () => {
//   const theme = useTheme();
  
//   const [currentTab, setCurrentTab] = useState(0);
//   const [selectedJob, setSelectedJob] = useState("");
//   const [selectedResumes, setSelectedResumes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [selectedResume, setSelectedResume] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [scoreFilter, setScoreFilter] = useState("all");
//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
//   const [aiSortModalOpen, setAiSortModalOpen] = useState(false);
//   const [dragActive, setDragActive] = useState(false);
//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [historyViewOpen, setHistoryViewOpen] = useState(false);
//   const [selectedHistory, setSelectedHistory] = useState(null);

//   // Jobs Data
//   const [jobs] = useState([
//     { 
//       id: "JOB-001", 
//       title: "Frontend Developer", 
//       department: "Engineering", 
//       applicantsCount: 24, 
//       status: "Active",
//       description: "React, JavaScript, TypeScript",
//       requirements: "5+ years experience with modern frontend frameworks"
//     },
//     { 
//       id: "JOB-002", 
//       title: "Backend Developer", 
//       department: "Engineering", 
//       applicantsCount: 18, 
//       status: "Active",
//       description: "Node.js, Python, MongoDB, AWS",
//       requirements: "4+ years experience with backend technologies"
//     }
//   ]);

//   // Resumes Data - Sorted by score in descending order
//   const [resumes] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Davis", 
//       email: "john.davis@example.com", 
//       phone: "+1 (555) 123-4567",
//       resume: "john_davis_resume.pdf", 
//       appliedDate: "2024-01-20", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux"],
//       score: 92,
//       matchPercentage: 95,
//       rank: 1,
//       education: "BS Computer Science - MIT",
//       summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications. Strong expertise in React ecosystem and modern JavaScript.",
//       experienceDetails: [
//         "Senior Frontend Engineer at TechCorp (2020-Present)",
//         "Frontend Developer at StartupInc (2018-2020)"
//       ],
//       achievements: [
//         "Led team that improved application performance by 40%",
//         "Implemented design system used by 50+ developers"
//       ]
//     },
//     { 
//       id: 2, 
//       applicantToken: "APP002", 
//       name: "Sarah Chen", 
//       email: "sarah.chen@example.com", 
//       phone: "+1 (555) 987-6543",
//       resume: "sarah_chen_resume.docx", 
//       appliedDate: "2024-01-19", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "3 years", 
//       location: "San Francisco, CA", 
//       skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX", "Jest"],
//       score: 85,
//       matchPercentage: 88,
//       rank: 2,
//       education: "BS Design & Computer Science - Stanford University",
//       summary: "Creative frontend developer passionate about user experience and modern web technologies. Strong design background with technical implementation skills.",
//       experienceDetails: [
//         "Frontend Developer at DesignTech (2021-Present)",
//         "UI Developer at CreativeLab (2019-2021)"
//       ],
//       achievements: [
//         "Redesigned user interface increasing user engagement by 25%",
//         "Developed component library adopted across multiple projects"
//       ]
//     },
//     { 
//       id: 3, 
//       applicantToken: "APP003", 
//       name: "Mike Rodriguez", 
//       email: "mike.rodriguez@example.com", 
//       phone: "+1 (555) 456-7890",
//       resume: "mike_rodriguez_resume.pdf", 
//       appliedDate: "2024-01-18", 
//       status: "Selected", 
//       jobId: "JOB-002", 
//       jobTitle: "Backend Developer", 
//       department: "Engineering",
//       experience: "4 years", 
//       location: "Austin, TX", 
//       skills: ["Node.js", "Python", "MongoDB", "AWS", "Docker", "Redis"],
//       score: 78,
//       matchPercentage: 82,
//       rank: 1,
//       education: "MS Computer Science - University of Texas at Austin",
//       summary: "Backend engineer specializing in distributed systems and cloud infrastructure. Experience building scalable APIs and microservices architecture.",
//       experienceDetails: [
//         "Backend Engineer at CloudSystems (2020-Present)",
//         "Software Developer at DataTech (2018-2020)"
//       ],
//       achievements: [
//         "Designed system handling 1M+ daily requests",
//         "Reduced API response time by 60% through optimization"
//       ]
//     }
//   ]);

//   // Ranking List Data - Sorted by score in descending order
//   const [rankingList] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Davis", 
//       email: "john.davis@example.com", 
//       phone: "+1 (555) 123-4567",
//       resume: "john_davis_resume.pdf", 
//       appliedDate: "2024-01-20", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux"],
//       score: 92,
//       matchPercentage: 95,
//       rank: 1,
//       education: "BS Computer Science - MIT",
//       summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications. Strong expertise in React ecosystem and modern JavaScript.",
//       experienceDetails: [
//         "Senior Frontend Engineer at TechCorp (2020-Present)",
//         "Frontend Developer at StartupInc (2018-2020)"
//       ],
//       achievements: [
//         "Led team that improved application performance by 40%",
//         "Implemented design system used by 50+ developers"
//       ],
//       aiAnalysis: {
//         technicalSkills: 90,
//         experience: 95,
//         education: 88,
//         culturalFit: 82,
//         strengths: ["React Expertise", "Performance Optimization", "Team Leadership"],
//         improvements: ["Limited testing experience", "Could improve documentation skills"],
//         notes: "Strong candidate with excellent React skills and leadership experience. Well-suited for senior positions."
//       }
//     },
//     { 
//       id: 2, 
//       applicantToken: "APP002", 
//       name: "Sarah Chen", 
//       email: "sarah.chen@example.com", 
//       phone: "+1 (555) 987-6543",
//       resume: "sarah_chen_resume.docx", 
//       appliedDate: "2024-01-19", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "3 years", 
//       location: "San Francisco, CA", 
//       skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX", "Jest"],
//       score: 85,
//       matchPercentage: 88,
//       rank: 2,
//       education: "BS Design & Computer Science - Stanford University",
//       summary: "Creative frontend developer passionate about user experience and modern web technologies. Strong design background with technical implementation skills.",
//       experienceDetails: [
//         "Frontend Developer at DesignTech (2021-Present)",
//         "UI Developer at CreativeLab (2019-2021)"
//       ],
//       achievements: [
//         "Redesigned user interface increasing user engagement by 25%",
//         "Developed component library adopted across multiple projects"
//       ],
//       aiAnalysis: {
//         technicalSkills: 85,
//         experience: 75,
//         education: 92,
//         culturalFit: 88,
//         strengths: ["UI/UX Focus", "Clean Code", "Collaboration Skills"],
//         improvements: ["Limited TypeScript experience", "Less enterprise experience"],
//         notes: "Great design sense and collaboration skills. Would benefit from TypeScript training."
//       }
//     },
//     { 
//       id: 4, 
//       applicantToken: "APP004", 
//       name: "Emily Watson", 
//       email: "emily.watson@example.com", 
//       phone: "+1 (555) 234-5678",
//       resume: "emily_watson_resume.pdf", 
//       appliedDate: "2024-01-21", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "2 years", 
//       location: "Chicago, IL", 
//       skills: ["React", "JavaScript", "CSS3", "Bootstrap", "REST APIs"],
//       score: 72,
//       matchPercentage: 75,
//       rank: 3,
//       education: "BS Software Engineering - UIUC",
//       summary: "Junior frontend developer eager to learn and contribute to innovative projects. Strong foundation in modern web technologies.",
//       experienceDetails: [
//         "Frontend Developer at WebSolutions (2022-Present)"
//       ],
//       achievements: [
//         "Implemented responsive designs for mobile applications",
//         "Collaborated on agile team delivering features on schedule"
//       ]
//     }
//   ].sort((a, b) => b.score - a.score).map((resume, index) => ({
//     ...resume,
//     rank: index + 1
//   })));

//   // AI Sort History - All history
//   const [aiSortHistory] = useState([
//     { 
//       id: 1, 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       date: "2024-01-22", 
//       resumesProcessed: 8, 
//       status: "Completed",
//       topCandidate: "Sarah Chen",
//       avgScore: 76,
//       processingTime: "2 minutes 34 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     },
//     { 
//       id: 2, 
//       jobId: "JOB-002", 
//       jobTitle: "Backend Developer", 
//       department: "Engineering",
//       date: "2024-01-21", 
//       resumesProcessed: 6, 
//       status: "Completed",
//       topCandidate: "Mike Rodriguez",
//       avgScore: 82,
//       processingTime: "1 minute 58 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     },
//     { 
//       id: 3, 
//       jobId: "JOB-003", 
//       jobTitle: "UX Designer", 
//       department: "Design",
//       date: "2024-01-20", 
//       resumesProcessed: 5, 
//       status: "Completed",
//       topCandidate: "Emily Watson",
//       avgScore: 79,
//       processingTime: "2 minutes 12 seconds",
//       criteria: ["Design Skills", "Experience", "Education", "Portfolio Quality"]
//     },
//     { 
//       id: 4, 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       date: "2024-01-18", 
//       resumesProcessed: 7, 
//       status: "Completed",
//       topCandidate: "John Davis",
//       avgScore: 81,
//       processingTime: "2 minutes 45 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     }
//   ]);

//   // Handlers
//   const handleTabChange = (event, newValue) => {
//     setCurrentTab(newValue);
//   };

//   const handleJobSelect = (e) => {
//     setSelectedJob(e.target.value);
//     setSelectedResumes([]);
//     setPage(0);
//   };

//   const handleResumeSelect = (token) => {
//     setSelectedResumes(prev => 
//       prev.includes(token) ? prev.filter(t => t !== token) : [...prev, token]
//     );
//   };

//   const handleSelectAll = () => {
//     const currentPageTokens = displayedResumes.map(r => r.applicantToken);
//     if (selectedResumes.length === currentPageTokens.length) {
//       setSelectedResumes([]);
//     } else {
//       setSelectedResumes(currentPageTokens);
//     }
//   };

//   const handleChangePage = (event, newPage) => setPage(newPage);
  
//   const handleChangeRowsPerPage = (event) => { 
//     setRowsPerPage(parseInt(event.target.value, 10)); 
//     setPage(0); 
//   };

//   const showSnackbar = (msg, sev) => setSnackbar({ open: true, message: msg, severity: sev });
//   const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

//   const getFilteredResumes = () => {
//     if (!selectedJob) return [];
//     let filtered = resumes.filter(r => r.jobId === selectedJob);
    
//     if (searchTerm) {
//       filtered = filtered.filter(r => 
//         r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//         r.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         r.applicantToken.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
    
//     if (statusFilter !== "all") {
//       filtered = filtered.filter(r => r.status === statusFilter);
//     }
    
//     return filtered.sort((a, b) => b.score - a.score);
//   };

//   const getFilteredRankingList = () => {
//     let filtered = [...rankingList];
    
//     if (scoreFilter !== "all") {
//       switch(scoreFilter) {
//         case "excellent":
//           filtered = filtered.filter(r => r.score >= 90);
//           break;
//         case "good":
//           filtered = filtered.filter(r => r.score >= 80 && r.score < 90);
//           break;
//         case "average":
//           filtered = filtered.filter(r => r.score >= 70 && r.score < 80);
//           break;
//         case "poor":
//           filtered = filtered.filter(r => r.score < 70);
//           break;
//         default:
//           break;
//       }
//     }
    
//     return filtered;
//   };

//   const displayedResumes = getFilteredResumes().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );

//   const displayedRankingList = getFilteredRankingList().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );
  
//   const selectedJobData = jobs.find(job => job.id === selectedJob);
  
//   const statusCounts = {
//     all: resumes.filter(r => r.jobId === selectedJob).length,
//     Pending: resumes.filter(r => r.jobId === selectedJob && r.status === "Pending").length,
//     Selected: resumes.filter(r => r.jobId === selectedJob && r.status === "Selected").length,
//     Rejected: resumes.filter(r => r.jobId === selectedJob && r.status === "Rejected").length
//   };

//   const handlePreview = (resume) => { 
//     setSelectedResume(resume); 
//     setPreviewOpen(true); 
//   };
  
//   const handleClosePreview = () => { 
//     setPreviewOpen(false); 
//     setSelectedResume(null); 
//   };

//   const handleHistoryView = (history) => {
//     setSelectedHistory(history);
//     setHistoryViewOpen(true);
//   };

//   const handleCloseHistoryView = () => {
//     setHistoryViewOpen(false);
//     setSelectedHistory(null);
//   };
  
//   const getStatusColor = (status) => ({ 
//     Selected: "success", 
//     Rejected: "error", 
//     Pending: "warning" 
//   }[status] || "default");

//   const getInitials = (name) => {
//     return name.split(' ').map(n => n[0]).join('').toUpperCase();
//   };

//   const handleStatusChange = (applicantToken, newStatus) => {
//     showSnackbar(`Status updated to ${newStatus}`, "success");
//   };

//   const handleDownloadResumes = () => {
//     if (selectedResumes.length === 0) {
//       showSnackbar("Please select resumes first", "warning");
//       return;
//     }
    
//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       showSnackbar(`Downloaded ${selectedResumes.length} resumes`, "success");
//       setCurrentTab(1);
//     }, 1500);
//   };

//   const handleSortWithAI = () => {
//     if (selectedResumes.length === 0 && uploadedFiles.length === 0) {
//       showSnackbar("Please select resumes or upload files", "warning");
//       return;
//     }
//     setAiSortModalOpen(true);
//   };

//   const handleDrag = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true);
//     } else if (e.type === "dragleave") {
//       setDragActive(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);

//     if (e.dataTransfer.files && e.dataTransfer.files[0]) {
//       const files = Array.from(e.dataTransfer.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const handleFileUpload = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       const files = Array.from(e.target.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const removeFile = (id) => {
//     setUploadedFiles(prev => prev.filter(file => file.id !== id));
//   };

//   const processAISort = () => {
//     setLoading(true);
//     setAiSortModalOpen(false);
    
//     setTimeout(() => {
//       setLoading(false);
//       setUploadedFiles([]);
//       setSelectedResumes([]);
//       showSnackbar("AI analysis completed", "success");
//       setCurrentTab(2);
//     }, 2000);
//   };

//   // Tabs configuration
//   const tabs = [
//     { label: "Resume Library", icon: <Download /> },
//     { label: "AI Processing", icon: <AutoAwesome /> },
//     { label: "Ranked List", icon: <FormatListNumbered /> },
//     { label: "History", icon: <History /> }
//   ];

//   return (
//     <Container maxWidth="xl" sx={{ py: 4 }}>
//       {/* Header */}
//       {/* <Box sx={{ mb: 4 }}>
//         <Typography variant="h4" fontWeight="600" gutterBottom color="primary">
//           AI Resume Parser
//         </Typography>
//         <Typography variant="body1" color="text.secondary">
//           Intelligent resume analysis and candidate ranking
//         </Typography>
//       </Box> */}

//       {/* Job Selection */}
//       <Card sx={{ p: 3, mb: 3, borderRadius: 2 }}>
//         <FormControl fullWidth>
//           <InputLabel>Select Job Position</InputLabel>
//           <Select 
//             value={selectedJob} 
//             label="Select Job Position" 
//             onChange={handleJobSelect}
//           >
//             {jobs.map(job => (
//               <MenuItem key={job.id} value={job.id}>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
//                   <Avatar sx={{ bgcolor: 'primary.main' }}>
//                     <Work />
//                   </Avatar>
//                   <Box>
//                     <Typography fontWeight="600">
//                       {job.title}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {job.id} • {job.department} • {job.applicantsCount} applicants
//                     </Typography>
//                   </Box>
//                 </Box>
//               </MenuItem>
//             ))}
//           </Select>
//         </FormControl>
//       </Card>

//       {selectedJob ? (
//         <>
//           {/* Selected Job Info */}
//           <Card sx={{ p: 2, mb: 2, borderRadius: 2, bgcolor: 'primary.light' }}>
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//               <Box>
//                 <Typography variant="h6" fontWeight="600">
//                   {selectedJobData?.title}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   {selectedJobData?.id} • {selectedJobData?.department} • {selectedJobData?.applicantsCount} Applicants
//                 </Typography>
//               </Box>
//               <Chip 
//                 label={selectedJobData?.status} 
//                 color="success" 
//                 variant="filled"
//               />
//             </Box>
//           </Card>

//           {/* Tabs */}
//           <Card sx={{ mb: 3, borderRadius: 2 }}>
//             <Tabs 
//               value={currentTab} 
//               onChange={handleTabChange}
//               variant="fullWidth"
//             >
//               {tabs.map((tab, index) => (
//                 <Tab 
//                   key={index}
//                   icon={tab.icon}
//                   label={tab.label}
//                 />
//               ))}
//             </Tabs>
//           </Card>

//           {/* Tab Content */}
//           <Card sx={{ p: 3, borderRadius: 2 }}>
//             {/* Tab 1: Resume Library */}
//             {currentTab === 0 && (
//               <Box>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//                   <Box>
//                     <Typography variant="h6" fontWeight="600" gutterBottom>
//                       Resume Library
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Manage and select resumes for AI processing
//                     </Typography>
//                   </Box>
                  
//                   <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//                     {selectedResumes.length > 0 && (
//                       <Chip 
//                         label={`${selectedResumes.length} selected`} 
//                         color="primary" 
//                         variant="outlined"
//                       />
//                     )}
//                     <Button 
//                       variant="contained"
//                       startIcon={<Download />}
//                       onClick={handleDownloadResumes}
//                       disabled={selectedResumes.length === 0}
//                     >
//                       Download Selected
//                     </Button>
//                   </Box>
//                 </Box>

//                 {/* Filters and Search */}
//                 <Grid container spacing={2} sx={{ mb: 3 }}>
//                   <Grid item xs={12} md={6}>
//                     <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                       <Chip 
//                         label={`All (${statusCounts.all})`}
//                         onClick={() => setStatusFilter("all")}
//                         variant={statusFilter === "all" ? "filled" : "outlined"}
//                         color="primary"
//                       />
//                       <Chip 
//                         label={`Pending (${statusCounts.Pending})`}
//                         onClick={() => setStatusFilter("Pending")}
//                         variant={statusFilter === "Pending" ? "filled" : "outlined"}
//                         color="warning"
//                       />
//                       <Chip 
//                         label={`Selected (${statusCounts.Selected})`}
//                         onClick={() => setStatusFilter("Selected")}
//                         variant={statusFilter === "Selected" ? "filled" : "outlined"}
//                         color="success"
//                       />
//                     </Box>
//                   </Grid>
                  
//                   <Grid item xs={12} md={6}>
//                     <TextField
//                       fullWidth
//                       placeholder="Search by name, email, or applicant ID..."
//                       value={searchTerm}
//                       onChange={e => setSearchTerm(e.target.value)}
//                       InputProps={{ 
//                         startAdornment: (
//                           <InputAdornment position="start">
//                             <Search />
//                           </InputAdornment>
//                         )
//                       }}
//                     />
//                   </Grid>
//                 </Grid>

//                 {/* Resumes Table */}
//                 <TableContainer>
//                   <Table>
//                     <TableHead>
//                       <TableRow sx={{ backgroundColor: 'grey.50' }}>
//                         <TableCell padding="checkbox">
//                           <Checkbox 
//                             checked={selectedResumes.length === displayedResumes.length && displayedResumes.length > 0}
//                             onChange={handleSelectAll}
//                             indeterminate={selectedResumes.length > 0 && selectedResumes.length < displayedResumes.length}
//                           />
//                         </TableCell>
//                         <TableCell>Candidate</TableCell>
//                         <TableCell>Applicant ID</TableCell>
//                         <TableCell>Department</TableCell>
//                         <TableCell>Contact</TableCell>
//                         <TableCell>Applied Date</TableCell>
//                         <TableCell>Status</TableCell>
//                         <TableCell align="center">Actions</TableCell>
//                       </TableRow>
//                     </TableHead>
                    
//                     <TableBody>
//                       {displayedResumes.map(resume => (
//                         <TableRow 
//                           key={resume.applicantToken} 
//                           hover
//                           sx={{ 
//                             bgcolor: selectedResumes.includes(resume.applicantToken) ? 
//                               alpha(theme.palette.primary.main, 0.04) : 'inherit'
//                           }}
//                         >
//                           <TableCell padding="checkbox">
//                             <Checkbox 
//                               checked={selectedResumes.includes(resume.applicantToken)}
//                               onChange={() => handleResumeSelect(resume.applicantToken)}
//                             />
//                           </TableCell>
                          
//                           <TableCell>
//                             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                               <Avatar sx={{ bgcolor: 'primary.main' }}>
//                                 {getInitials(resume.name)}
//                               </Avatar>
//                               <Box>
//                                 <Typography fontWeight="600" noWrap>
//                                   {resume.name}
//                                 </Typography>
//                                 <Typography variant="body2" color="text.secondary" noWrap>
//                                   {resume.experience}
//                                 </Typography>
//                                 <Typography variant="caption" color="text.secondary" noWrap>
//                                   {resume.location}
//                                 </Typography>
//                               </Box>
//                             </Box>
//                           </TableCell>

//                           <TableCell>
//                             <Chip 
//                               label={resume.applicantToken}
//                               size="small"
//                               variant="outlined"
//                               color="primary"
//                             />
//                           </TableCell>

//                           <TableCell>
//                             <Box>
//                               <Typography variant="body2" fontWeight="500" noWrap>
//                                 {resume.department}
//                               </Typography>
//                               <Typography variant="caption" color="text.secondary" noWrap>
//                                 {resume.jobId}
//                               </Typography>
//                             </Box>
//                           </TableCell>

//                           <TableCell>
//                             <Box>
//                               <Typography variant="body2" noWrap>
//                                 {resume.email}
//                               </Typography>
//                               <Typography variant="caption" color="text.secondary" noWrap>
//                                 {resume.phone}
//                               </Typography>
//                             </Box>
//                           </TableCell>
                          
//                           <TableCell>
//                             <Typography variant="body2" noWrap>
//                               {new Date(resume.appliedDate).toLocaleDateString()}
//                             </Typography>
//                           </TableCell>
                          
//                           <TableCell>
//                             <Chip 
//                               label={resume.status} 
//                               color={getStatusColor(resume.status)} 
//                               size="small"
//                             />
//                           </TableCell>
                          
//                           <TableCell align="center">
//                             <IconButton 
//                               onClick={() => handlePreview(resume)}
//                               color="primary"
//                             >
//                               <Visibility />
//                             </IconButton>
//                           </TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>
//                 </TableContainer>
                
//                 {displayedResumes.length > 0 && (
//                   <TablePagination
//                     rowsPerPageOptions={[5, 10, 25]}
//                     component="div"
//                     count={getFilteredResumes().length}
//                     rowsPerPage={rowsPerPage}
//                     page={page}
//                     onPageChange={handleChangePage}
//                     onRowsPerPageChange={handleChangeRowsPerPage}
//                   />
//                 )}
//               </Box>
//             )}

//             {/* Tab 2: AI Processing */}
//             {currentTab === 1 && (
//               <Box>
//                 <Typography variant="h6" fontWeight="600" gutterBottom>
//                   AI Resume Processing
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
//                   Upload resumes or process selected candidates with AI analysis
//                 </Typography>

//                 <Grid container spacing={3}>
//                   {/* Upload Section */}
//                   <Grid item xs={12} md={6}>
//                     <Card sx={{ p: 3, height: '100%' }}>
//                       <Typography variant="h6" gutterBottom fontWeight="600">
//                         Upload New Resumes
//                       </Typography>
                      
//                       <Box
//                         onDragEnter={handleDrag}
//                         onDragLeave={handleDrag}
//                         onDragOver={handleDrag}
//                         onDrop={handleDrop}
//                         sx={{
//                           border: `2px dashed ${dragActive ? theme.palette.primary.main : theme.palette.grey[300]}`,
//                           borderRadius: 2,
//                           p: 4,
//                           textAlign: 'center',
//                           bgcolor: dragActive ? alpha(theme.palette.primary.main, 0.05) : 'grey.50',
//                           cursor: 'pointer',
//                           mb: 2
//                         }}
//                         onClick={() => document.getElementById('file-upload').click()}
//                       >
//                         <CloudUpload sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
//                         <Typography variant="body1" gutterBottom fontWeight="600">
//                           Drop resumes here
//                         </Typography>
//                         <Typography variant="body2" color="text.secondary">
//                           Supports PDF, DOC, DOCX files
//                         </Typography>
//                         <input
//                           id="file-upload"
//                           type="file"
//                           multiple
//                           accept=".pdf,.doc,.docx"
//                           style={{ display: 'none' }}
//                           onChange={handleFileUpload}
//                         />
//                       </Box>

//                       {uploadedFiles.length > 0 && (
//                         <Box>
//                           <Typography variant="subtitle1" gutterBottom fontWeight="600">
//                             Files to Process ({uploadedFiles.length})
//                           </Typography>
//                           {uploadedFiles.map((file) => (
//                             <Box key={file.id} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
//                               <PictureAsPdf color="error" />
//                               <Typography variant="body2" sx={{ flexGrow: 1 }}>
//                                 {file.name}
//                               </Typography>
//                               <IconButton size="small" onClick={() => removeFile(file.id)}>
//                                 <Close />
//                               </IconButton>
//                             </Box>
//                           ))}
//                         </Box>
//                       )}
//                     </Card>
//                   </Grid>

//                   {/* Selected Resumes */}
//                   <Grid item xs={12} md={6}>
//                     <Card sx={{ p: 3, height: '100%' }}>
//                       <Typography variant="h6" gutterBottom fontWeight="600">
//                         Selected from Library
//                       </Typography>

//                       {selectedResumes.length > 0 ? (
//                         <Box>
//                           <Box sx={{ p: 2, bgcolor: 'primary.light', borderRadius: 1, mb: 2 }}>
//                             <Typography variant="body2" fontWeight="600">
//                               {selectedResumes.length} candidates selected for AI analysis
//                             </Typography>
//                           </Box>
                          
//                           {resumes
//                             .filter(r => selectedResumes.includes(r.applicantToken))
//                             .map(resume => (
//                               <Box key={resume.applicantToken} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, p: 1 }}>
//                                 <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
//                                   {getInitials(resume.name)}
//                                 </Avatar>
//                                 <Box sx={{ flexGrow: 1 }}>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {resume.name}
//                                   </Typography>
//                                   <Typography variant="caption" color="text.secondary">
//                                     {resume.applicantToken} • {resume.department}
//                                   </Typography>
//                                 </Box>
//                               </Box>
//                             ))}
//                         </Box>
//                       ) : (
//                         <Box sx={{ textAlign: 'center', py: 4 }}>
//                           <Person sx={{ fontSize: 48, color: 'text.secondary', mb: 1, opacity: 0.5 }} />
//                           <Typography variant="body2" color="text.secondary">
//                             No candidates selected from library
//                           </Typography>
//                         </Box>
//                       )}
//                     </Card>
//                   </Grid>
//                 </Grid>

//                 <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, gap: 2 }}>
//                   <Button 
//                     variant="outlined"
//                     onClick={() => setCurrentTab(0)}
//                   >
//                     Back to Library
//                   </Button>
//                   <Button 
//                     variant="contained"
//                     size="large"
//                     startIcon={<AutoAwesome />}
//                     onClick={handleSortWithAI}
//                     disabled={(selectedResumes.length === 0 && uploadedFiles.length === 0)}
//                   >
//                     Start AI Analysis
//                   </Button>
//                 </Box>
//               </Box>
//             )}

//             {/* Tab 3: Ranked List */}
//             {currentTab === 2 && (
//               <Box>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//                   <Box>
//                     <Typography variant="h6" fontWeight="600" gutterBottom>
//                       AI Ranked Candidates
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Candidates ranked by AI score (Highest to Lowest)
//                     </Typography>
//                   </Box>
//                   <Chip 
//                     label={`${rankingList.length} candidates ranked`}
//                     color="primary"
//                     variant="outlined"
//                   />
//                 </Box>

//                 {/* Score Filters */}
//                 <Box sx={{ mb: 3 }}>
//                   <Typography variant="subtitle2" fontWeight="600" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                     <FilterList fontSize="small" />
//                     Filter by Score
//                   </Typography>
//                   <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                     <Chip 
//                       label="All Scores"
//                       onClick={() => setScoreFilter("all")}
//                       variant={scoreFilter === "all" ? "filled" : "outlined"}
//                       color="primary"
//                     />
//                     <Chip 
//                       label="Excellent (90-100)"
//                       onClick={() => setScoreFilter("excellent")}
//                       variant={scoreFilter === "excellent" ? "filled" : "outlined"}
//                       color="success"
//                     />
//                     <Chip 
//                       label="Good (80-89)"
//                       onClick={() => setScoreFilter("good")}
//                       variant={scoreFilter === "good" ? "filled" : "outlined"}
//                       color="info"
//                     />
//                     <Chip 
//                       label="Average (70-79)"
//                       onClick={() => setScoreFilter("average")}
//                       variant={scoreFilter === "average" ? "filled" : "outlined"}
//                       color="warning"
//                     />
//                     <Chip 
//                       label="Poor (<70)"
//                       onClick={() => setScoreFilter("poor")}
//                       variant={scoreFilter === "poor" ? "filled" : "outlined"}
//                       color="error"
//                     />
//                   </Box>
//                 </Box>

//                 {displayedRankingList.length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <FormatListNumbered sx={{ fontSize: 48, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//                     <Typography variant="h6" color="text.secondary" gutterBottom>
//                       No rankings available
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                       {scoreFilter !== "all" ? "No candidates match the selected score filter" : "Process resumes with AI to generate rankings"}
//                     </Typography>
//                     {scoreFilter !== "all" && (
//                       <Button 
//                         variant="outlined" 
//                         onClick={() => setScoreFilter("all")}
//                       >
//                         Clear Filter
//                       </Button>
//                     )}
//                   </Box>
//                 ) : (
//                   <TableContainer>
//                     <Table>
//                       <TableHead>
//                         <TableRow sx={{ backgroundColor: 'grey.50' }}>
//                           <TableCell>Rank</TableCell>
//                           <TableCell>Candidate</TableCell>
//                           <TableCell>Department</TableCell>
//                           <TableCell>AI Score</TableCell>
//                           <TableCell>Match %</TableCell>
//                           <TableCell>Experience</TableCell>
//                           <TableCell>Status</TableCell>
//                           <TableCell align="center">Actions</TableCell>
//                         </TableRow>
//                       </TableHead>
                      
//                       <TableBody>
//                         {displayedRankingList.map(resume => (
//                           <TableRow key={resume.applicantToken} hover>
//                             <TableCell>
//                               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                 <Chip 
//                                   label={`#${resume.rank}`}
//                                   color={
//                                     resume.rank === 1 ? "primary" :
//                                     resume.rank === 2 ? "secondary" : "default"
//                                   }
//                                   variant="filled"
//                                 />
//                                 {resume.rank <= 3 && (
//                                   <Star sx={{ color: '#FFD700' }} />
//                                 )}
//                               </Box>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                                 <Avatar sx={{ bgcolor: 'primary.main' }}>
//                                   {getInitials(resume.name)}
//                                 </Avatar>
//                                 <Box>
//                                   <Typography fontWeight="600" noWrap>
//                                     {resume.name}
//                                   </Typography>
//                                   <Typography variant="body2" color="text.secondary" noWrap>
//                                     {resume.email}
//                                   </Typography>
//                                   <Typography variant="caption" color="text.secondary" noWrap>
//                                     {resume.applicantToken}
//                                   </Typography>
//                                 </Box>
//                               </Box>
//                             </TableCell>

//                             <TableCell>
//                               <Box>
//                                 <Typography variant="body2" fontWeight="500" noWrap>
//                                   {resume.department}
//                                 </Typography>
//                                 <Typography variant="caption" color="text.secondary" noWrap>
//                                   {resume.jobId}
//                                 </Typography>
//                               </Box>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                 <Typography fontWeight="600" color="primary">
//                                   {resume.score}
//                                 </Typography>
//                                 <LinearProgress 
//                                   variant="determinate" 
//                                   value={resume.score} 
//                                   sx={{ 
//                                     width: 60,
//                                     height: 6,
//                                     borderRadius: 3
//                                   }}
//                                 />
//                               </Box>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Typography fontWeight="600" color="primary">
//                                 {resume.matchPercentage}%
//                               </Typography>
//                             </TableCell>

//                             <TableCell>
//                               <Typography variant="body2" noWrap>
//                                 {resume.experience}
//                               </Typography>
//                             </TableCell>
                            
//                             <TableCell>
//                               <Chip 
//                                 label={resume.status} 
//                                 color={getStatusColor(resume.status)} 
//                                 size="small"
//                               />
//                             </TableCell>
                            
//                             <TableCell align="center">
//                               <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
//                                 <IconButton 
//                                   onClick={() => handlePreview(resume)}
//                                   color="primary"
//                                 >
//                                   <Visibility />
//                                 </IconButton>
//                                 <IconButton 
//                                   onClick={() => handleStatusChange(resume.applicantToken, "Selected")}
//                                   color="success"
//                                 >
//                                   <CheckCircle />
//                                 </IconButton>
//                                 <IconButton 
//                                   onClick={() => handleStatusChange(resume.applicantToken, "Rejected")}
//                                   color="error"
//                                 >
//                                   <Cancel />
//                                 </IconButton>
//                               </Box>
//                             </TableCell>
//                           </TableRow>
//                         ))}
//                       </TableBody>
//                     </Table>
//                   </TableContainer>
//                 )}

//                 {displayedRankingList.length > 0 && (
//                   <TablePagination
//                     rowsPerPageOptions={[5, 10, 25]}
//                     component="div"
//                     count={getFilteredRankingList().length}
//                     rowsPerPage={rowsPerPage}
//                     page={page}
//                     onPageChange={handleChangePage}
//                     onRowsPerPageChange={handleChangeRowsPerPage}
//                   />
//                 )}
//               </Box>
//             )}

//             {/* Tab 4: History */}
//             {currentTab === 3 && (
//               <Box>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//                   <Box>
//                     <Typography variant="h6" fontWeight="600" gutterBottom>
//                       Analysis History
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Complete history of all AI processing sessions
//                     </Typography>
//                   </Box>
//                   <Chip 
//                     label={`${aiSortHistory.length} total sessions`}
//                     color="primary"
//                     variant="outlined"
//                   />
//                 </Box>

//                 {aiSortHistory.length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <History sx={{ fontSize: 48, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//                     <Typography variant="body2" color="text.secondary">
//                       No analysis history found
//                     </Typography>
//                   </Box>
//                 ) : (
//                   <Grid container spacing={2}>
//                     {aiSortHistory.map((history) => (
//                       <Grid item xs={12} key={history.id}>
//                         <Card sx={{ p: 2 }}>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             <Avatar sx={{ bgcolor: 'primary.main' }}>
//                               <AutoAwesome />
//                             </Avatar>
//                             <Box sx={{ flexGrow: 1 }}>
//                               <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//                                 <Box>
//                                   <Typography variant="h6" fontWeight="600">
//                                     {history.jobTitle}
//                                   </Typography>
//                                   <Typography variant="body2" color="text.secondary">
//                                     {history.jobId} • {history.department} • {history.date}
//                                   </Typography>
//                                 </Box>
//                                 <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//                                   <Chip 
//                                     label={history.status} 
//                                     color="success"
//                                     size="small"
//                                   />
//                                   <Button 
//                                     variant="outlined" 
//                                     size="small"
//                                     onClick={() => handleHistoryView(history)}
//                                   >
//                                     View Details
//                                   </Button>
//                                 </Box>
//                               </Box>
                              
//                               <Grid container spacing={2} sx={{ mt: 1 }}>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Resumes Processed
//                                   </Typography>
//                                   <Typography variant="h6" fontWeight="600" color="primary">
//                                     {history.resumesProcessed}
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Top Candidate
//                                   </Typography>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {history.topCandidate}
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Average Score
//                                   </Typography>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {history.avgScore}/100
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Processing Time
//                                   </Typography>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {history.processingTime}
//                                   </Typography>
//                                 </Grid>
//                               </Grid>
//                             </Box>
//                           </Box>
//                         </Card>
//                       </Grid>
//                     ))}
//                   </Grid>
//                 )}
//               </Box>
//             )}
//           </Card>
//         </>
//       ) : (
//         // Empty State
//         <Card sx={{ p: 6, textAlign: 'center' }}>
//           <Work sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//           <Typography variant="h5" color="text.secondary" gutterBottom>
//             Select a Job Position
//           </Typography>
//           <Typography variant="body1" color="text.secondary">
//             Choose a job position to start analyzing resumes with AI
//           </Typography>
//         </Card>
//       )}

//       {/* Resume Preview Dialog */}
//       <Dialog 
//         open={previewOpen} 
//         onClose={handleClosePreview} 
//         maxWidth="md" 
//         fullWidth
//       >
//         <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           <Typography variant="h6" fontWeight="600">
//             Candidate Profile
//           </Typography>
//           <IconButton onClick={handleClosePreview}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent>
//           {selectedResume && (
//             <Grid container spacing={3}>
//               <Grid item xs={12} md={4}>
//                 <Box sx={{ textAlign: 'center', mb: 3 }}>
//                   <Avatar sx={{ 
//                     bgcolor: 'primary.main', 
//                     width: 80, 
//                     height: 80,
//                     fontSize: '1.5rem',
//                     fontWeight: '600',
//                     mx: 'auto',
//                     mb: 2
//                   }}>
//                     {getInitials(selectedResume.name)}
//                   </Avatar>
//                   <Typography variant="h6" fontWeight="600">
//                     {selectedResume.name}
//                   </Typography>
//                   <Typography variant="body2" color="text.secondary">
//                     {selectedResume.experience}
//                   </Typography>
//                 </Box>

//                 <Box sx={{ mb: 2 }}>
//                   <Typography variant="subtitle2" fontWeight="600" gutterBottom>
//                     Contact Information
//                   </Typography>
//                   <Typography variant="body2" sx={{ mb: 1 }}>
//                     <Email sx={{ fontSize: 16, mr: 1, verticalAlign: 'text-bottom' }} />
//                     {selectedResume.email}
//                   </Typography>
//                   <Typography variant="body2" sx={{ mb: 1 }}>
//                     <Phone sx={{ fontSize: 16, mr: 1, verticalAlign: 'text-bottom' }} />
//                     {selectedResume.phone}
//                   </Typography>
//                   <Typography variant="body2">
//                     <LocationOn sx={{ fontSize: 16, mr: 1, verticalAlign: 'text-bottom' }} />
//                     {selectedResume.location}
//                   </Typography>
//                 </Box>

//                 <Box sx={{ mb: 2 }}>
//                   <Typography variant="subtitle2" fontWeight="600" gutterBottom>
//                     Education
//                   </Typography>
//                   <Typography variant="body2">
//                     {selectedResume.education}
//                   </Typography>
//                 </Box>

//                 <Box sx={{ mb: 2 }}>
//                   <Typography variant="subtitle2" fontWeight="600" gutterBottom>
//                     Applied Position
//                   </Typography>
//                   <Typography variant="body2">
//                     {selectedResume.jobTitle}
//                   </Typography>
//                   <Typography variant="caption" color="text.secondary">
//                     {selectedResume.jobId} • {selectedResume.department}
//                   </Typography>
//                 </Box>

//                 {selectedResume.score && (
//                   <Box sx={{ p: 2, bgcolor: 'primary.light', borderRadius: 1 }}>
//                     <Typography variant="subtitle2" fontWeight="600" gutterBottom>
//                       AI Analysis Score
//                     </Typography>
//                     <Box sx={{ textAlign: 'center' }}>
//                       <Typography variant="h4" fontWeight="600" color="primary">
//                         {selectedResume.score}
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         Overall Score /100
//                       </Typography>
//                       <Typography variant="body2" sx={{ mt: 0.5 }}>
//                         Match: {selectedResume.matchPercentage}%
//                       </Typography>
//                       <Chip 
//                         label={`Rank #${selectedResume.rank}`}
//                         color="primary"
//                         size="small"
//                         sx={{ mt: 1 }}
//                       />
//                     </Box>
//                   </Box>
//                 )}
//               </Grid>

//               <Grid item xs={12} md={8}>
//                 <Box sx={{ mb: 3 }}>
//                   <Typography variant="subtitle1" fontWeight="600" gutterBottom>
//                     Professional Summary
//                   </Typography>
//                   <Card variant="outlined" sx={{ p: 2 }}>
//                     <Typography variant="body1">
//                       {selectedResume.summary}
//                     </Typography>
//                   </Card>
//                 </Box>

//                 <Box sx={{ mb: 3 }}>
//                   <Typography variant="subtitle1" fontWeight="600" gutterBottom>
//                     Work Experience
//                   </Typography>
//                   <Box sx={{ pl: 2 }}>
//                     {selectedResume.experienceDetails?.map((exp, index) => (
//                       <Typography key={index} variant="body2" sx={{ mb: 1 }}>
//                         • {exp}
//                       </Typography>
//                     ))}
//                   </Box>
//                 </Box>

//                 <Box sx={{ mb: 3 }}>
//                   <Typography variant="subtitle1" fontWeight="600" gutterBottom>
//                     Key Achievements
//                   </Typography>
//                   <Box sx={{ pl: 2 }}>
//                     {selectedResume.achievements?.map((achievement, index) => (
//                       <Typography key={index} variant="body2" sx={{ mb: 1 }}>
//                         • {achievement}
//                       </Typography>
//                     ))}
//                   </Box>
//                 </Box>

//                 <Box sx={{ mb: 3 }}>
//                   <Typography variant="subtitle1" fontWeight="600" gutterBottom>
//                     Skills & Technologies
//                   </Typography>
//                   <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                     {selectedResume.skills.map((skill, index) => (
//                       <Chip 
//                         key={index}
//                         label={skill}
//                         variant="outlined"
//                         size="small"
//                       />
//                     ))}
//                   </Box>
//                 </Box>

//                 <Box>
//                   <Typography variant="subtitle1" fontWeight="600" gutterBottom>
//                     Resume Document
//                   </Typography>
//                   <Card variant="outlined" sx={{ p: 2 }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                       <PictureAsPdf color="error" />
//                       <Box sx={{ flexGrow: 1 }}>
//                         <Typography variant="body2" fontWeight="600">
//                           {selectedResume.resume}
//                         </Typography>
//                         <Typography variant="caption" color="text.secondary">
//                           Applied on {new Date(selectedResume.appliedDate).toLocaleDateString()}
//                         </Typography>
//                       </Box>
//                       <Button variant="outlined" size="small">
//                         Download
//                       </Button>
//                     </Box>
//                   </Card>
//                 </Box>
//               </Grid>
//             </Grid>
//           )}
//         </DialogContent>
        
//         <DialogActions>
//           <Button onClick={handleClosePreview}>
//             Close
//           </Button>
//           <Button 
//             variant="contained"
//             onClick={() => {
//               handleStatusChange(selectedResume.applicantToken, "Selected");
//               handleClosePreview();
//             }}
//           >
//             Select Candidate
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* History View Dialog */}
//       <Dialog 
//         open={historyViewOpen} 
//         onClose={handleCloseHistoryView} 
//         maxWidth="md" 
//         fullWidth
//       >
//         <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           <Typography variant="h6" fontWeight="600">
//             Analysis Session Details
//           </Typography>
//           <IconButton onClick={handleCloseHistoryView}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent>
//           {selectedHistory && (
//             <Box>
//               <Box sx={{ mb: 3 }}>
//                 <Typography variant="h5" fontWeight="600" gutterBottom>
//                   {selectedHistory.jobTitle}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   {selectedHistory.jobId} • {selectedHistory.department}
//                 </Typography>
//               </Box>

//               <Grid container spacing={3}>
//                 <Grid item xs={12} sm={6}>
//                   <Card sx={{ p: 2, textAlign: 'center' }}>
//                     <Typography variant="h3" fontWeight="600" color="primary">
//                       {selectedHistory.resumesProcessed}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Resumes Processed
//                     </Typography>
//                   </Card>
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                   <Card sx={{ p: 2, textAlign: 'center' }}>
//                     <Typography variant="h3" fontWeight="600" color="primary">
//                       {selectedHistory.avgScore}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Average Score
//                     </Typography>
//                   </Card>
//                 </Grid>
//               </Grid>

//               <Box sx={{ mt: 3 }}>
//                 <Typography variant="h6" fontWeight="600" gutterBottom>
//                   Session Information
//                 </Typography>
//                 <Card variant="outlined" sx={{ p: 2 }}>
//                   <Grid container spacing={2}>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Date Processed
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedHistory.date}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Processing Time
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedHistory.processingTime}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Top Candidate
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedHistory.topCandidate}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Status
//                       </Typography>
//                       <Chip 
//                         label={selectedHistory.status} 
//                         color="success"
//                         size="small"
//                       />
//                     </Grid>
//                   </Grid>
//                 </Card>
//               </Box>

//               <Box sx={{ mt: 3 }}>
//                 <Typography variant="h6" fontWeight="600" gutterBottom>
//                   Evaluation Criteria
//                 </Typography>
//                 <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                   {selectedHistory.criteria.map((criterion, index) => (
//                     <Chip 
//                       key={index}
//                       label={criterion}
//                       variant="outlined"
//                       color="primary"
//                     />
//                   ))}
//                 </Box>
//               </Box>
//             </Box>
//           )}
//         </DialogContent>
        
//         <DialogActions>
//           <Button onClick={handleCloseHistoryView}>
//             Close
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* AI Sort Modal */}
//       <Dialog
//         open={aiSortModalOpen}
//         onClose={() => setAiSortModalOpen(false)}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle>
//           <Typography variant="h6" fontWeight="600">
//             Confirm AI Analysis
//           </Typography>
//         </DialogTitle>
//         <DialogContent>
//           <Typography variant="body1" sx={{ mb: 2 }}>
//             Process {selectedResumes.length + uploadedFiles.length} items with AI?
//           </Typography>
//           <Typography variant="body2" color="text.secondary">
//             This will analyze resumes and generate ranked candidate list based on job requirements.
//           </Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setAiSortModalOpen(false)}>
//             Cancel
//           </Button>
//           <Button 
//             variant="contained" 
//             onClick={processAISort}
//           >
//             Start Analysis
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar */}
//       <Snackbar 
//         open={snackbar.open} 
//         autoHideDuration={4000} 
//         onClose={handleCloseSnackbar}
//       >
//         <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>

//       {/* Loading Overlay */}
//       {loading && (
//         <Box sx={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0,0,0,0.5)',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           zIndex: 9999
//         }}>
//           <Card sx={{ p: 4, textAlign: 'center' }}>
//             <CircularProgress sx={{ mb: 2 }} />
//             <Typography variant="h6">
//               Processing...
//             </Typography>
//           </Card>
//         </Box>
//       )}
//     </Container>
//   );
// };

// export default ResumeParser;


// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   Container,
//   Card,
//   Grid,
//   Typography,
//   Avatar,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   TextField,
//   InputAdornment,
//   Chip,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   TablePagination,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   Checkbox,
//   alpha,
//   useTheme,
//   Tabs,
//   Tab,
//   Divider,
//   LinearProgress,
//   Stack
// } from "@mui/material";
// import { Build, Warning, } from '@mui/icons-material';

// import {
//   Work,
//   History,
//   AutoAwesome,
//   Email,
//   Phone,
//   Visibility,
//   CheckCircle,
//   Cancel,
//   Download,
//   Search,
//   Person,
//   LocationOn,
//   CloudUpload,
//   PictureAsPdf,
//   Close,
//   FormatListNumbered,
//   Star,
//   Business,
//   CalendarToday,
//   FilterList,
//   Code,
//   Psychology,
//   School,
//   Groups,
//   FolderOpen,
//   TrendingUp,
//   ExpandMore
// } from "@mui/icons-material";

// const ResumeParser = () => {
//   const theme = useTheme();
  
//   const [currentTab, setCurrentTab] = useState(0);
//   const [selectedDepartment, setSelectedDepartment] = useState("");
//   const [selectedJob, setSelectedJob] = useState("");
//   const [selectedResumes, setSelectedResumes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [selectedResume, setSelectedResume] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [scoreFilter, setScoreFilter] = useState("all");
//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
//   const [aiSortModalOpen, setAiSortModalOpen] = useState(false);
//   const [dragActive, setDragActive] = useState(false);
//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [historyViewOpen, setHistoryViewOpen] = useState(false);
//   const [selectedHistory, setSelectedHistory] = useState(null);

//   // Departments Data
//   const [departments] = useState([
//     { id: "DEPT-ENG", name: "Engineering", icon: <Code />, color: "#4361ee" },
//     { id: "DEPT-DESIGN", name: "Design", icon: <Psychology />, color: "#7209b7" },
//     { id: "DEPT-MKT", name: "Marketing", icon: <Groups />, color: "#f72585" },
//     { id: "DEPT-SALES", name: "Sales", icon: <Business />, color: "#4cc9f0" },
//     { id: "DEPT-HR", name: "Human Resources", icon: <Person />, color: "#4895ef" }
//   ]);

//   // Jobs Data - Organized by department
//   const [jobs] = useState([
//     { 
//       id: "JOB-001", 
//       title: "Frontend Developer", 
//       department: "Engineering", 
//       departmentId: "DEPT-ENG",
//       applicantsCount: 24, 
//       status: "Active",
//       description: "React, JavaScript, TypeScript",
//       requirements: "5+ years experience with modern frontend frameworks",
//       location: "San Francisco, CA",
//       type: "Full-time",
//       postedDate: "2024-01-15"
//     },
//     { 
//       id: "JOB-002", 
//       title: "Backend Developer", 
//       department: "Engineering", 
//       departmentId: "DEPT-ENG",
//       applicantsCount: 18, 
//       status: "Active",
//       description: "Node.js, Python, MongoDB, AWS",
//       requirements: "4+ years experience with backend technologies",
//       location: "Remote",
//       type: "Full-time",
//       postedDate: "2024-01-10"
//     },
//     { 
//       id: "JOB-003", 
//       title: "UX Designer", 
//       department: "Design", 
//       departmentId: "DEPT-DESIGN",
//       applicantsCount: 12, 
//       status: "Active",
//       description: "Figma, User Research, Prototyping",
//       requirements: "3+ years experience in UX design",
//       location: "New York, NY",
//       type: "Full-time",
//       postedDate: "2024-01-12"
//     },
//     { 
//       id: "JOB-004", 
//       title: "Digital Marketing Specialist", 
//       department: "Marketing", 
//       departmentId: "DEPT-MKT",
//       applicantsCount: 8, 
//       status: "Active",
//       description: "SEO, Social Media, Content Marketing",
//       requirements: "2+ years experience in digital marketing",
//       location: "Chicago, IL",
//       type: "Full-time",
//       postedDate: "2024-01-08"
//     }
//   ]);

//   // Resumes Data - Sorted by score in descending order
//   const [resumes] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Davis", 
//       email: "john.davis@example.com", 
//       phone: "+1 (555) 123-4567",
//       resume: "john_davis_resume.pdf", 
//       appliedDate: "2024-01-20", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux"],
//       score: 92,
//       matchPercentage: 95,
//       rank: 1,
//       education: "BS Computer Science - MIT",
//       summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications. Strong expertise in React ecosystem and modern JavaScript.",
//       experienceDetails: [
//         "Senior Frontend Engineer at TechCorp (2020-Present)",
//         "Frontend Developer at StartupInc (2018-2020)"
//       ],
//       achievements: [
//         "Led team that improved application performance by 40%",
//         "Implemented design system used by 50+ developers"
//       ]
//     },
//     { 
//       id: 2, 
//       applicantToken: "APP002", 
//       name: "Sarah Chen", 
//       email: "sarah.chen@example.com", 
//       phone: "+1 (555) 987-6543",
//       resume: "sarah_chen_resume.docx", 
//       appliedDate: "2024-01-19", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "3 years", 
//       location: "San Francisco, CA", 
//       skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX", "Jest"],
//       score: 85,
//       matchPercentage: 88,
//       rank: 2,
//       education: "BS Design & Computer Science - Stanford University",
//       summary: "Creative frontend developer passionate about user experience and modern web technologies. Strong design background with technical implementation skills.",
//       experienceDetails: [
//         "Frontend Developer at DesignTech (2021-Present)",
//         "UI Developer at CreativeLab (2019-2021)"
//       ],
//       achievements: [
//         "Redesigned user interface increasing user engagement by 25%",
//         "Developed component library adopted across multiple projects"
//       ]
//     },
//     { 
//       id: 3, 
//       applicantToken: "APP003", 
//       name: "Mike Rodriguez", 
//       email: "mike.rodriguez@example.com", 
//       phone: "+1 (555) 456-7890",
//       resume: "mike_rodriguez_resume.pdf", 
//       appliedDate: "2024-01-18", 
//       status: "Selected", 
//       jobId: "JOB-002", 
//       jobTitle: "Backend Developer", 
//       department: "Engineering",
//       experience: "4 years", 
//       location: "Austin, TX", 
//       skills: ["Node.js", "Python", "MongoDB", "AWS", "Docker", "Redis"],
//       score: 78,
//       matchPercentage: 82,
//       rank: 1,
//       education: "MS Computer Science - University of Texas at Austin",
//       summary: "Backend engineer specializing in distributed systems and cloud infrastructure. Experience building scalable APIs and microservices architecture.",
//       experienceDetails: [
//         "Backend Engineer at CloudSystems (2020-Present)",
//         "Software Developer at DataTech (2018-2020)"
//       ],
//       achievements: [
//         "Designed system handling 1M+ daily requests",
//         "Reduced API response time by 60% through optimization"
//       ]
//     }
//   ]);

//   // Ranking List Data - Sorted by score in descending order with detailed AI analysis
//   const [rankingList] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Davis", 
//       email: "john.davis@example.com", 
//       phone: "+1 (555) 123-4567",
//       resume: "john_davis_resume.pdf", 
//       appliedDate: "2024-01-20", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux"],
//       score: 92,
//       matchPercentage: 95,
//       rank: 1,
//       education: "BS Computer Science - MIT",
//       summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications. Strong expertise in React ecosystem and modern JavaScript.",
//       experienceDetails: [
//         "Senior Frontend Engineer at TechCorp (2020-Present)",
//         "Frontend Developer at StartupInc (2018-2020)"
//       ],
//       achievements: [
//         "Led team that improved application performance by 40%",
//         "Implemented design system used by 50+ developers"
//       ],
//       aiAnalysis: {
//         technicalSkills: 90,
//         experience: 95,
//         education: 88,
//         culturalFit: 82,
//         communication: 85,
//         problemSolving: 92,
//         leadership: 88,
//         strengths: ["React Expertise", "Performance Optimization", "Team Leadership", "Architecture Design"],
//         improvements: ["Limited testing experience", "Could improve documentation skills"],
//         notes: "Strong candidate with excellent React skills and leadership experience. Well-suited for senior positions. Shows great potential for technical leadership roles.",
//         recommendation: "Highly Recommended for Interview"
//       }
//     },
//     { 
//       id: 2, 
//       applicantToken: "APP002", 
//       name: "Sarah Chen", 
//       email: "sarah.chen@example.com", 
//       phone: "+1 (555) 987-6543",
//       resume: "sarah_chen_resume.docx", 
//       appliedDate: "2024-01-19", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "3 years", 
//       location: "San Francisco, CA", 
//       skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX", "Jest"],
//       score: 85,
//       matchPercentage: 88,
//       rank: 2,
//       education: "BS Design & Computer Science - Stanford University",
//       summary: "Creative frontend developer passionate about user experience and modern web technologies. Strong design background with technical implementation skills.",
//       experienceDetails: [
//         "Frontend Developer at DesignTech (2021-Present)",
//         "UI Developer at CreativeLab (2019-2021)"
//       ],
//       achievements: [
//         "Redesigned user interface increasing user engagement by 25%",
//         "Developed component library adopted across multiple projects"
//       ],
//       aiAnalysis: {
//         technicalSkills: 85,
//         experience: 75,
//         education: 92,
//         culturalFit: 88,
//         communication: 90,
//         problemSolving: 82,
//         leadership: 78,
//         strengths: ["UI/UX Focus", "Clean Code", "Collaboration Skills", "Design Thinking"],
//         improvements: ["Limited TypeScript experience", "Less enterprise experience", "Needs more leadership exposure"],
//         notes: "Great design sense and collaboration skills. Excellent communicator with strong user empathy. Would benefit from TypeScript training.",
//         recommendation: "Recommended for Interview"
//       }
//     },
//     { 
//       id: 4, 
//       applicantToken: "APP004", 
//       name: "Emily Watson", 
//       email: "emily.watson@example.com", 
//       phone: "+1 (555) 234-5678",
//       resume: "emily_watson_resume.pdf", 
//       appliedDate: "2024-01-21", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "2 years", 
//       location: "Chicago, IL", 
//       skills: ["React", "JavaScript", "CSS3", "Bootstrap", "REST APIs"],
//       score: 72,
//       matchPercentage: 75,
//       rank: 3,
//       education: "BS Software Engineering - UIUC",
//       summary: "Junior frontend developer eager to learn and contribute to innovative projects. Strong foundation in modern web technologies.",
//       experienceDetails: [
//         "Frontend Developer at WebSolutions (2022-Present)"
//       ],
//       achievements: [
//         "Implemented responsive designs for mobile applications",
//         "Collaborated on agile team delivering features on schedule"
//       ],
//       aiAnalysis: {
//         technicalSkills: 78,
//         experience: 65,
//         education: 85,
//         culturalFit: 82,
//         communication: 80,
//         problemSolving: 75,
//         leadership: 68,
//         strengths: ["Quick Learner", "Team Player", "Attention to Detail", "Adaptability"],
//         improvements: ["Limited experience with state management", "Needs more complex project exposure", "Could improve testing skills"],
//         notes: "Promising junior candidate with good foundation. Shows strong learning ability and team collaboration skills.",
//         recommendation: "Consider for Junior Role"
//       }
//     }
//   ].sort((a, b) => b.score - a.score).map((resume, index) => ({
//     ...resume,
//     rank: index + 1
//   })));

//   // AI Sort History - All history
//   const [aiSortHistory] = useState([
//     { 
//       id: 1, 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       date: "2024-01-22", 
//       resumesProcessed: 8, 
//       status: "Completed",
//       topCandidate: "Sarah Chen",
//       avgScore: 76,
//       processingTime: "2 minutes 34 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     },
//     { 
//       id: 2, 
//       jobId: "JOB-002", 
//       jobTitle: "Backend Developer", 
//       department: "Engineering",
//       date: "2024-01-21", 
//       resumesProcessed: 6, 
//       status: "Completed",
//       topCandidate: "Mike Rodriguez",
//       avgScore: 82,
//       processingTime: "1 minute 58 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     },
//     { 
//       id: 3, 
//       jobId: "JOB-003", 
//       jobTitle: "UX Designer", 
//       department: "Design",
//       date: "2024-01-20", 
//       resumesProcessed: 5, 
//       status: "Completed",
//       topCandidate: "Emily Watson",
//       avgScore: 79,
//       processingTime: "2 minutes 12 seconds",
//       criteria: ["Design Skills", "Experience", "Education", "Portfolio Quality"]
//     },
//     { 
//       id: 4, 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       date: "2024-01-18", 
//       resumesProcessed: 7, 
//       status: "Completed",
//       topCandidate: "John Davis",
//       avgScore: 81,
//       processingTime: "2 minutes 45 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     }
//   ]);

//   // Handlers
//   const handleTabChange = (event, newValue) => {
//     setCurrentTab(newValue);
//   };

//   const handleDepartmentSelect = (e) => {
//     setSelectedDepartment(e.target.value);
//     setSelectedJob("");
//     setSelectedResumes([]);
//     setPage(0);
//   };

//   const handleJobSelect = (e) => {
//     setSelectedJob(e.target.value);
//     setSelectedResumes([]);
//     setPage(0);
//   };

//   const handleResumeSelect = (token) => {
//     setSelectedResumes(prev => 
//       prev.includes(token) ? prev.filter(t => t !== token) : [...prev, token]
//     );
//   };

//   const handleSelectAll = () => {
//     const currentPageTokens = displayedResumes.map(r => r.applicantToken);
//     if (selectedResumes.length === currentPageTokens.length) {
//       setSelectedResumes([]);
//     } else {
//       setSelectedResumes(currentPageTokens);
//     }
//   };

//   const handleChangePage = (event, newPage) => setPage(newPage);
  
//   const handleChangeRowsPerPage = (event) => { 
//     setRowsPerPage(parseInt(event.target.value, 10)); 
//     setPage(0); 
//   };

//   const showSnackbar = (msg, sev) => setSnackbar({ open: true, message: msg, severity: sev });
//   const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

//   const getFilteredResumes = () => {
//     if (!selectedJob) return [];
//     let filtered = resumes.filter(r => r.jobId === selectedJob);
    
//     if (searchTerm) {
//       filtered = filtered.filter(r => 
//         r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//         r.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         r.applicantToken.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
    
//     if (statusFilter !== "all") {
//       filtered = filtered.filter(r => r.status === statusFilter);
//     }
    
//     return filtered.sort((a, b) => b.score - a.score);
//   };

//   const getFilteredRankingList = () => {
//     let filtered = [...rankingList];
    
//     if (scoreFilter !== "all") {
//       switch(scoreFilter) {
//         case "excellent":
//           filtered = filtered.filter(r => r.score >= 90);
//           break;
//         case "good":
//           filtered = filtered.filter(r => r.score >= 80 && r.score < 90);
//           break;
//         case "average":
//           filtered = filtered.filter(r => r.score >= 70 && r.score < 80);
//           break;
//         case "poor":
//           filtered = filtered.filter(r => r.score < 70);
//           break;
//         default:
//           break;
//       }
//     }
    
//     return filtered;
//   };

//   const displayedResumes = getFilteredResumes().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );

//   const displayedRankingList = getFilteredRankingList().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );
  
//   const selectedJobData = jobs.find(job => job.id === selectedJob);
//   const selectedDepartmentData = departments.find(dept => dept.id === selectedDepartment);
  
//   const statusCounts = {
//     all: resumes.filter(r => r.jobId === selectedJob).length,
//     Pending: resumes.filter(r => r.jobId === selectedJob && r.status === "Pending").length,
//     Selected: resumes.filter(r => r.jobId === selectedJob && r.status === "Selected").length,
//     Rejected: resumes.filter(r => r.jobId === selectedJob && r.status === "Rejected").length
//   };

//   const handlePreview = (resume) => { 
//     setSelectedResume(resume); 
//     setPreviewOpen(true); 
//   };
  
//   const handleClosePreview = () => { 
//     setPreviewOpen(false); 
//     setSelectedResume(null); 
//   };

//   const handleHistoryView = (history) => {
//     setSelectedHistory(history);
//     setHistoryViewOpen(true);
//   };

//   const handleCloseHistoryView = () => {
//     setHistoryViewOpen(false);
//     setSelectedHistory(null);
//   };
  
//   const getStatusColor = (status) => ({ 
//     Selected: "success", 
//     Rejected: "error", 
//     Pending: "warning" 
//   }[status] || "default");

//   const getInitials = (name) => {
//     return name.split(' ').map(n => n[0]).join('').toUpperCase();
//   };

//   const handleStatusChange = (applicantToken, newStatus) => {
//     showSnackbar(`Status updated to ${newStatus}`, "success");
//   };

//   const handleDownloadResumes = () => {
//     if (selectedResumes.length === 0) {
//       showSnackbar("Please select resumes first", "warning");
//       return;
//     }
    
//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       showSnackbar(`Downloaded ${selectedResumes.length} resumes`, "success");
//       setCurrentTab(1);
//     }, 1500);
//   };

//   const handleSortWithAI = () => {
//     if (selectedResumes.length === 0 && uploadedFiles.length === 0) {
//       showSnackbar("Please select resumes or upload files", "warning");
//       return;
//     }
//     setAiSortModalOpen(true);
//   };

//   const handleDrag = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true);
//     } else if (e.type === "dragleave") {
//       setDragActive(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);

//     if (e.dataTransfer.files && e.dataTransfer.files[0]) {
//       const files = Array.from(e.dataTransfer.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const handleFileUpload = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       const files = Array.from(e.target.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const removeFile = (id) => {
//     setUploadedFiles(prev => prev.filter(file => file.id !== id));
//   };

//   const processAISort = () => {
//     setLoading(true);
//     setAiSortModalOpen(false);
    
//     setTimeout(() => {
//       setLoading(false);
//       setUploadedFiles([]);
//       setSelectedResumes([]);
//       showSnackbar("AI analysis completed", "success");
//       setCurrentTab(2);
//     }, 2000);
//   };

//   // Get jobs filtered by selected department
//   const filteredJobs = selectedDepartment 
//     ? jobs.filter(job => job.departmentId === selectedDepartment)
//     : [];

//   // Tabs configuration
//   const tabs = [
//     { label: "Resume Library", icon: <Download /> },
//     { label: "AI Processing", icon: <AutoAwesome /> },
//     { label: "Ranked List", icon: <FormatListNumbered /> },
//     { label: "History", icon: <History /> }
//   ];

//   return (
//     <Container maxWidth="xl" sx={{ py: 4 }}>
//       {/* Header */}
//       {/* <Box sx={{ mb: 4 }}>
//         <Typography variant="h4" fontWeight="700" gutterBottom color="primary">
//           AI Resume Parser
//         </Typography>
//         <Typography variant="body1" color="text.secondary">
//           Intelligent resume analysis and candidate ranking system
//         </Typography>
//       </Box> */}

//       {/* Department and Job Selection */}
//       <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2 }}>
//         <Typography variant="h6" fontWeight="600" gutterBottom color="primary" sx={{ mb: 3 }}>
//           Select Position
//         </Typography>
//         <Grid container spacing={3}>
//           <Grid item xs={12} md={6}>
//             <FormControl fullWidth size="medium">
//               <InputLabel 
//                 sx={{ 
//                   fontSize: '1rem',
//                   fontWeight: 500,
//                   color: 'text.secondary'
//                 }}
//               >
//                 Select Department
//               </InputLabel>
//               <Select 
//                 value={selectedDepartment} 
//                 label="Select Department" 
//                 onChange={handleDepartmentSelect}
//                 sx={{ 
//                   borderRadius: 2,
//                   height: '56px',
//                   '& .MuiSelect-select': {
//                     padding: '12px 14px',
//                     display: 'flex',
//                     alignItems: 'center'
//                   },
//                   '& .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'grey.300',
//                     borderWidth: '1px'
//                   },
//                   '&:hover .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'primary.main',
//                     borderWidth: '1px'
//                   },
//                   '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'primary.main',
//                     borderWidth: '2px',
//                   }
//                 }}
//                 MenuProps={{
//                   PaperProps: {
//                     sx: {
//                       borderRadius: 2,
//                       marginTop: 1,
//                       boxShadow: 3
//                     }
//                   }
//                 }}
//               >
//                 {departments.map(dept => (
//                   <MenuItem key={dept.id} value={dept.id} sx={{ py: 2 }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                       <Avatar sx={{ bgcolor: dept.color, width: 40, height: 40 }}>
//                         {dept.icon}
//                       </Avatar>
//                       <Box>
//                         <Typography fontWeight="600" fontSize="1rem">
//                           {dept.name}
//                         </Typography>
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
//               <InputLabel 
//                 sx={{ 
//                   fontSize: '1rem',
//                   fontWeight: 500,
//                   color: 'text.secondary'
//                 }}
//               >
//                 Select Job Position
//               </InputLabel>
//               <Select 
//                 value={selectedJob} 
//                 label="Select Job Position" 
//                 onChange={handleJobSelect}
//                 sx={{ 
//                   borderRadius: 2,
//                   height: '56px',
//                   '& .MuiSelect-select': {
//                     padding: '12px 14px',
//                     display: 'flex',
//                     alignItems: 'center'
//                   },
//                   '& .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'grey.300',
//                     borderWidth: '1px'
//                   },
//                   '&:hover .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'primary.main',
//                     borderWidth: '1px'
//                   },
//                   '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'primary.main',
//                     borderWidth: '2px',
//                   }
//                 }}
//                 MenuProps={{
//                   PaperProps: {
//                     sx: {
//                       borderRadius: 2,
//                       marginTop: 1,
//                       boxShadow: 3
//                     }
//                   }
//                 }}
//               >
//                 {filteredJobs.map(job => (
//                   <MenuItem key={job.id} value={job.id} sx={{ py: 2 }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
//                       <Avatar sx={{ bgcolor: 'secondary.main', width: 44, height: 44 }}>
//                         <Work />
//                       </Avatar>
//                       <Box sx={{ flexGrow: 1 }}>
//                         <Typography fontWeight="600" fontSize="1rem">
//                           {job.title}
//                         </Typography>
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
//       </Card>

//       {selectedJob ? (
//         <>
//           {/* Selected Job Info */}
//           <Card sx={{ p: 3, mb: 3, borderRadius: 3, bgcolor: 'primary.light', boxShadow: 1 }}>
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//               <Box>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
//                   <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
//                     <Work />
//                   </Avatar>
//                   <Box>
//                     <Typography variant="h5" fontWeight="700">
//                       {selectedJobData?.title}
//                     </Typography>
//                     <Typography variant="body1" color="text.secondary">
//                       {selectedJobData?.department} • {selectedJobData?.location}
//                     </Typography>
//                   </Box>
//                 </Box>
//                 <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
//                   <Chip 
//                     label={`${selectedJobData?.applicantsCount} Applicants`} 
//                     color="primary" 
//                     variant="outlined"
//                     size="small"
//                   />
//                   <Chip 
//                     label={selectedJobData?.type} 
//                     color="secondary" 
//                     variant="outlined"
//                     size="small"
//                   />
//                   <Chip 
//                     label={selectedJobData?.status} 
//                     color="success" 
//                     variant="filled"
//                     size="small"
//                   />
//                 </Box>
//               </Box>
//               <Box sx={{ textAlign: 'right' }}>
//                 <Typography variant="caption" color="text.secondary" display="block">
//                   Job ID
//                 </Typography>
//                 <Typography variant="body1" fontWeight="600">
//                   {selectedJobData?.id}
//                 </Typography>
//               </Box>
//             </Box>
//           </Card>

//           {/* Tabs */}
//           <Card sx={{ mb: 3, borderRadius: 3, boxShadow: 2 }}>
//             <Tabs 
//               value={currentTab} 
//               onChange={handleTabChange}
//               variant="fullWidth"
//               sx={{
//                 '& .MuiTab-root': {
//                   py: 2,
//                   fontSize: '0.9rem',
//                   fontWeight: 600,
//                   minHeight: '60px'
//                 }
//               }}
//             >
//               {tabs.map((tab, index) => (
//                 <Tab 
//                   key={index}
//                   icon={tab.icon}
//                   label={tab.label}
//                 />
//               ))}
//             </Tabs>
//           </Card>

//           {/* Tab Content */}
//           <Card sx={{ borderRadius: 3, boxShadow: 2, overflow: 'hidden' }}>
//             {/* Tab 1: Resume Library */}
//             {currentTab === 0 && (
//               <Box sx={{ p: 0 }}>
//                 {/* Header Section */}
//                 <Box sx={{ p: 3, pb: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                     <Box>
//                       <Typography variant="h6" fontWeight="700" gutterBottom>
//                         Resume Library
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         Manage and select resumes for AI processing
//                       </Typography>
//                     </Box>
                    
//                     <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//                       {selectedResumes.length > 0 && (
//                         <Chip 
//                           label={`${selectedResumes.length} selected`} 
//                           color="primary" 
//                           variant="outlined"
//                           size="small"
//                         />
//                       )}
//                       <Button 
//                         variant="contained"
//                         startIcon={<Download />}
//                         onClick={handleDownloadResumes}
//                         disabled={selectedResumes.length === 0}
//                         size="medium"
//                       >
//                         Download Selected
//                       </Button>
//                     </Box>
//                   </Box>

//                   {/* Filters and Search */}
//                   <Grid container spacing={2} alignItems="center">
//                     <Grid item xs={12} md={6}>
//                       <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                         <Chip 
//                           label={`All (${statusCounts.all})`}
//                           onClick={() => setStatusFilter("all")}
//                           variant={statusFilter === "all" ? "filled" : "outlined"}
//                           color="primary"
//                           size="small"
//                         />
//                         <Chip 
//                           label={`Pending (${statusCounts.Pending})`}
//                           onClick={() => setStatusFilter("Pending")}
//                           variant={statusFilter === "Pending" ? "filled" : "outlined"}
//                           color="warning"
//                           size="small"
//                         />
//                         <Chip 
//                           label={`Selected (${statusCounts.Selected})`}
//                           onClick={() => setStatusFilter("Selected")}
//                           variant={statusFilter === "Selected" ? "filled" : "outlined"}
//                           color="success"
//                           size="small"
//                         />
//                       </Box>
//                     </Grid>
                    
//                     <Grid item xs={12} md={6}>
//                       <TextField
//                         fullWidth
//                         size="small"
//                         placeholder="Search candidates..."
//                         value={searchTerm}
//                         onChange={e => setSearchTerm(e.target.value)}
//                         InputProps={{ 
//                           startAdornment: (
//                             <InputAdornment position="start">
//                               <Search fontSize="small" />
//                             </InputAdornment>
//                           ),
//                           sx: { borderRadius: 2 }
//                         }}
//                       />
//                     </Grid>
//                   </Grid>
//                 </Box>

//                 {/* Resumes Table */}
//                 <TableContainer>
//                   <Table>
//                     <TableHead>
//                       <TableRow sx={{ backgroundColor: 'grey.50' }}>
//                         <TableCell padding="checkbox" sx={{ pl: 3 }}>
//                           <Checkbox 
//                             checked={selectedResumes.length === displayedResumes.length && displayedResumes.length > 0}
//                             onChange={handleSelectAll}
//                             indeterminate={selectedResumes.length > 0 && selectedResumes.length < displayedResumes.length}
//                           />
//                         </TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Candidate</TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Applicant ID</TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Contact</TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Applied Date</TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Status</TableCell>
//                         <TableCell align="center" sx={{ fontWeight: 600, fontSize: '0.9rem', pr: 3 }}>Actions</TableCell>
//                       </TableRow>
//                     </TableHead>
                    
//                     <TableBody>
//                       {displayedResumes.map((resume, index) => (
//                         <TableRow 
//                           key={resume.applicantToken} 
//                           hover
//                           sx={{ 
//                             bgcolor: selectedResumes.includes(resume.applicantToken) ? 
//                               alpha(theme.palette.primary.main, 0.04) : 'inherit',
//                             '&:last-child td': { borderBottom: 0 }
//                           }}
//                         >
//                           <TableCell padding="checkbox" sx={{ pl: 3 }}>
//                             <Checkbox 
//                               checked={selectedResumes.includes(resume.applicantToken)}
//                               onChange={() => handleResumeSelect(resume.applicantToken)}
//                             />
//                           </TableCell>
                          
//                           <TableCell>
//                             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                               <Avatar 
//                                 sx={{ 
//                                   bgcolor: 'primary.main',
//                                   width: 40,
//                                   height: 40,
//                                   fontSize: '0.9rem',
//                                   fontWeight: 600
//                                 }}
//                               >
//                                 {getInitials(resume.name)}
//                               </Avatar>
//                               <Box>
//                                 <Typography fontWeight="600" fontSize="0.9rem">
//                                   {resume.name}
//                                 </Typography>
//                                 <Typography variant="body2" color="text.secondary" fontSize="0.8rem">
//                                   {resume.experience} • {resume.location}
//                                 </Typography>
//                                 <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5, flexWrap: 'wrap' }}>
//                                   {resume.skills.slice(0, 2).map((skill, idx) => (
//                                     <Chip
//                                       key={idx}
//                                       label={skill}
//                                       size="small"
//                                       variant="outlined"
//                                       sx={{ height: 20, fontSize: '0.7rem' }}
//                                     />
//                                   ))}
//                                   {resume.skills.length > 2 && (
//                                     <Chip
//                                       label={`+${resume.skills.length - 2}`}
//                                       size="small"
//                                       variant="outlined"
//                                       sx={{ height: 20, fontSize: '0.7rem' }}
//                                     />
//                                   )}
//                                 </Box>
//                               </Box>
//                             </Box>
//                           </TableCell>

//                           <TableCell>
//                             <Chip 
//                               label={resume.applicantToken}
//                               size="small"
//                               variant="outlined"
//                               color="primary"
//                               sx={{ fontWeight: 500 }}
//                             />
//                           </TableCell>

//                           <TableCell>
//                             <Box>
//                               <Typography variant="body2" fontSize="0.9rem" noWrap>
//                                 {resume.email}
//                               </Typography>
//                               <Typography variant="caption" color="text.secondary" noWrap>
//                                 {resume.phone}
//                               </Typography>
//                             </Box>
//                           </TableCell>
                          
//                           <TableCell>
//                             <Box>
//                               <Typography variant="body2" fontSize="0.9rem" noWrap>
//                                 {new Date(resume.appliedDate).toLocaleDateString()}
//                               </Typography>
//                               <Typography variant="caption" color="text.secondary">
//                                 {new Date(resume.appliedDate).toLocaleDateString('en-US', { weekday: 'short' })}
//                               </Typography>
//                             </Box>
//                           </TableCell>
                          
//                           <TableCell>
//                             <Chip 
//                               label={resume.status} 
//                               color={getStatusColor(resume.status)} 
//                               size="small"
//                               sx={{ fontWeight: 500, minWidth: 80 }}
//                             />
//                           </TableCell>
                          
//                           <TableCell align="center" sx={{ pr: 3 }}>
//                             <IconButton 
//                               onClick={() => handlePreview(resume)}
//                               color="primary"
//                               size="small"
//                               sx={{ 
//                                 bgcolor: 'primary.light',
//                                 '&:hover': { bgcolor: 'primary.main', color: 'white' }
//                               }}
//                             >
//                               <Visibility fontSize="small" />
//                             </IconButton>
//                           </TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>
//                 </TableContainer>
                
//                 {displayedResumes.length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <FolderOpen sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//                     <Typography variant="h6" color="text.secondary" gutterBottom>
//                       No resumes found
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {searchTerm || statusFilter !== "all" 
//                         ? "Try adjusting your search or filters" 
//                         : "No resumes available for the selected job position"
//                       }
//                     </Typography>
//                   </Box>
//                 ) : (
//                   <TablePagination
//                     rowsPerPageOptions={[5, 10, 25]}
//                     component="div"
//                     count={getFilteredResumes().length}
//                     rowsPerPage={rowsPerPage}
//                     page={page}
//                     onPageChange={handleChangePage}
//                     onRowsPerPageChange={handleChangeRowsPerPage}
//                     sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
//                   />
//                 )}
//               </Box>
//             )}

//             {/* Tab 2: AI Processing */}
//             {currentTab === 1 && (
//               <Box sx={{ p: 3 }}>
//                 <Typography variant="h6" fontWeight="700" gutterBottom>
//                   AI Resume Processing
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
//                   Upload resumes or process selected candidates with AI analysis
//                 </Typography>

//                 <Grid container spacing={3}>
//                   {/* Upload Section */}
//                   <Grid item xs={12} md={6}>
//                     <Card sx={{ p: 3, height: '100%', borderRadius: 2 }}>
//                       <Typography variant="h6" gutterBottom fontWeight="600">
//                         Upload New Resumes
//                       </Typography>
                      
//                       <Box
//                         onDragEnter={handleDrag}
//                         onDragLeave={handleDrag}
//                         onDragOver={handleDrag}
//                         onDrop={handleDrop}
//                         sx={{
//                           border: `2px dashed ${dragActive ? theme.palette.primary.main : theme.palette.grey[300]}`,
//                           borderRadius: 2,
//                           p: 4,
//                           textAlign: 'center',
//                           bgcolor: dragActive ? alpha(theme.palette.primary.main, 0.05) : 'grey.50',
//                           cursor: 'pointer',
//                           mb: 2,
//                           transition: 'all 0.2s ease-in-out',
//                           '&:hover': {
//                             borderColor: theme.palette.primary.main,
//                             bgcolor: alpha(theme.palette.primary.main, 0.02)
//                           }
//                         }}
//                         onClick={() => document.getElementById('file-upload').click()}
//                       >
//                         <CloudUpload sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
//                         <Typography variant="body1" gutterBottom fontWeight="600">
//                           Drop resumes here
//                         </Typography>
//                         <Typography variant="body2" color="text.secondary">
//                           Supports PDF, DOC, DOCX files
//                         </Typography>
//                         <input
//                           id="file-upload"
//                           type="file"
//                           multiple
//                           accept=".pdf,.doc,.docx"
//                           style={{ display: 'none' }}
//                           onChange={handleFileUpload}
//                         />
//                       </Box>

//                       {uploadedFiles.length > 0 && (
//                         <Box>
//                           <Typography variant="subtitle1" gutterBottom fontWeight="600">
//                             Files to Process ({uploadedFiles.length})
//                           </Typography>
//                           {uploadedFiles.map((file) => (
//                             <Box key={file.id} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
//                               <PictureAsPdf color="error" />
//                               <Typography variant="body2" sx={{ flexGrow: 1 }}>
//                                 {file.name}
//                               </Typography>
//                               <IconButton size="small" onClick={() => removeFile(file.id)}>
//                                 <Close />
//                               </IconButton>
//                             </Box>
//                           ))}
//                         </Box>
//                       )}
//                     </Card>
//                   </Grid>

//                   {/* Selected Resumes */}
//                   <Grid item xs={12} md={6}>
//                     <Card sx={{ p: 3, height: '100%', borderRadius: 2 }}>
//                       <Typography variant="h6" gutterBottom fontWeight="600">
//                         Selected from Library
//                       </Typography>

//                       {selectedResumes.length > 0 ? (
//                         <Box>
//                           <Box sx={{ p: 2, bgcolor: 'primary.light', borderRadius: 1, mb: 2 }}>
//                             <Typography variant="body2" fontWeight="600">
//                               {selectedResumes.length} candidates selected for AI analysis
//                             </Typography>
//                           </Box>
                          
//                           {resumes
//                             .filter(r => selectedResumes.includes(r.applicantToken))
//                             .map(resume => (
//                               <Box key={resume.applicantToken} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, p: 1 }}>
//                                 <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
//                                   {getInitials(resume.name)}
//                                 </Avatar>
//                                 <Box sx={{ flexGrow: 1 }}>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {resume.name}
//                                   </Typography>
//                                   <Typography variant="caption" color="text.secondary">
//                                     {resume.applicantToken} • {resume.department}
//                                   </Typography>
//                                 </Box>
//                               </Box>
//                             ))}
//                         </Box>
//                       ) : (
//                         <Box sx={{ textAlign: 'center', py: 4 }}>
//                           <Person sx={{ fontSize: 48, color: 'text.secondary', mb: 1, opacity: 0.5 }} />
//                           <Typography variant="body2" color="text.secondary">
//                             No candidates selected from library
//                           </Typography>
//                         </Box>
//                       )}
//                     </Card>
//                   </Grid>
//                 </Grid>

//                 <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, gap: 2 }}>
//                   <Button 
//                     variant="outlined"
//                     onClick={() => setCurrentTab(0)}
//                   >
//                     Back to Library
//                   </Button>
//                   <Button 
//                     variant="contained"
//                     size="large"
//                     startIcon={<AutoAwesome />}
//                     onClick={handleSortWithAI}
//                     disabled={(selectedResumes.length === 0 && uploadedFiles.length === 0)}
//                   >
//                     Start AI Analysis
//                   </Button>
//                 </Box>
//               </Box>
//             )}

//             {/* Tab 3: Ranked List */}
//             {currentTab === 2 && (
//               <Box sx={{ p: 0 }}>
//                 {/* Header Section */}
//                 <Box sx={{ p: 3, pb: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                     <Box>
//                       <Typography variant="h6" fontWeight="700" gutterBottom>
//                         AI Ranked Candidates
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         Candidates ranked by AI score (Highest to Lowest)
//                       </Typography>
//                     </Box>
//                     <Chip 
//                       label={`${rankingList.length} candidates ranked`}
//                       color="primary"
//                       variant="outlined"
//                     />
//                   </Box>

//                   {/* Score Filters */}
//                   <Box>
//                     <Typography variant="subtitle2" fontWeight="600" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                       <FilterList fontSize="small" />
//                       Filter by Score
//                     </Typography>
//                     <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                       <Chip 
//                         label="All Scores"
//                         onClick={() => setScoreFilter("all")}
//                         variant={scoreFilter === "all" ? "filled" : "outlined"}
//                         color="primary"
//                         size="small"
//                       />
//                       <Chip 
//                         label="Excellent (90-100)"
//                         onClick={() => setScoreFilter("excellent")}
//                         variant={scoreFilter === "excellent" ? "filled" : "outlined"}
//                         color="success"
//                         size="small"
//                       />
//                       <Chip 
//                         label="Good (80-89)"
//                         onClick={() => setScoreFilter("good")}
//                         variant={scoreFilter === "good" ? "filled" : "outlined"}
//                         color="info"
//                         size="small"
//                       />
//                       <Chip 
//                         label="Average (70-79)"
//                         onClick={() => setScoreFilter("average")}
//                         variant={scoreFilter === "average" ? "filled" : "outlined"}
//                         color="warning"
//                         size="small"
//                       />
//                       <Chip 
//                         label="Poor (<70)"
//                         onClick={() => setScoreFilter("poor")}
//                         variant={scoreFilter === "poor" ? "filled" : "outlined"}
//                         color="error"
//                         size="small"
//                       />
//                     </Box>
//                   </Box>
//                 </Box>

//                 {displayedRankingList.length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <FormatListNumbered sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//                     <Typography variant="h6" color="text.secondary" gutterBottom>
//                       No rankings available
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                       {scoreFilter !== "all" ? "No candidates match the selected score filter" : "Process resumes with AI to generate rankings"}
//                     </Typography>
//                     {scoreFilter !== "all" && (
//                       <Button 
//                         variant="outlined" 
//                         onClick={() => setScoreFilter("all")}
//                       >
//                         Clear Filter
//                       </Button>
//                     )}
//                   </Box>
//                 ) : (
//                   <>
//                     <TableContainer>
//                       <Table>
//                         <TableHead>
//                           <TableRow sx={{ backgroundColor: 'grey.50' }}>
//                             <TableCell sx={{ pl: 3, fontWeight: 600, fontSize: '0.9rem' }}>Rank</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Candidate</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>AI Score</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Match %</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Experience</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Status</TableCell>
//                             <TableCell align="center" sx={{ pr: 3, fontWeight: 600, fontSize: '0.9rem' }}>Actions</TableCell>
//                           </TableRow>
//                         </TableHead>
                        
//                         <TableBody>
//                           {displayedRankingList.map(resume => (
//                             <TableRow key={resume.applicantToken} hover>
//                               <TableCell sx={{ pl: 3 }}>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                   <Chip 
//                                     label={`#${resume.rank}`}
//                                     color={
//                                       resume.rank === 1 ? "primary" :
//                                       resume.rank === 2 ? "secondary" : "default"
//                                     }
//                                     variant="filled"
//                                     size="small"
//                                     sx={{ fontWeight: 600, minWidth: 50 }}
//                                   />
//                                   {resume.rank <= 3 && (
//                                     <Star sx={{ color: '#FFD700', fontSize: 18 }} />
//                                   )}
//                                 </Box>
//                               </TableCell>
                              
//                               <TableCell>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                                   <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
//                                     {getInitials(resume.name)}
//                                   </Avatar>
//                                   <Box>
//                                     <Typography fontWeight="600" fontSize="0.9rem">
//                                       {resume.name}
//                                     </Typography>
//                                     <Typography variant="body2" color="text.secondary" fontSize="0.8rem">
//                                       {resume.email}
//                                     </Typography>
//                                     <Typography variant="caption" color="text.secondary" fontSize="0.7rem">
//                                       {resume.applicantToken}
//                                     </Typography>
//                                   </Box>
//                                 </Box>
//                               </TableCell>
                              
//                               <TableCell>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                   <Typography fontWeight="600" color="primary" fontSize="0.9rem">
//                                     {resume.score}
//                                   </Typography>
//                                   <LinearProgress 
//                                     variant="determinate" 
//                                     value={resume.score} 
//                                     sx={{ 
//                                       width: 60,
//                                       height: 6,
//                                       borderRadius: 3,
//                                       bgcolor: 'grey.200',
//                                       '& .MuiLinearProgress-bar': {
//                                         bgcolor: resume.score >= 90 ? 'success.main' : 
//                                                 resume.score >= 80 ? 'info.main' :
//                                                 resume.score >= 70 ? 'warning.main' : 'error.main'
//                                       }
//                                     }}
//                                   />
//                                 </Box>
//                               </TableCell>
                              
//                               <TableCell>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                   <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
//                                   <Typography fontWeight="600" color="primary" fontSize="0.9rem">
//                                     {resume.matchPercentage}%
//                                   </Typography>
//                                 </Box>
//                               </TableCell>

//                               <TableCell>
//                                 <Typography variant="body2" fontSize="0.9rem">
//                                   {resume.experience}
//                                 </Typography>
//                               </TableCell>
                              
//                               <TableCell>
//                                 <Chip 
//                                   label={resume.status} 
//                                   color={getStatusColor(resume.status)} 
//                                   size="small"
//                                   sx={{ fontWeight: 500, minWidth: 80 }}
//                                 />
//                               </TableCell>
                              
//                               <TableCell align="center" sx={{ pr: 3 }}>
//                                 <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
//                                   <IconButton 
//                                     onClick={() => handlePreview(resume)}
//                                     color="primary"
//                                     size="small"
//                                     sx={{ 
//                                       bgcolor: 'primary.light',
//                                       '&:hover': { bgcolor: 'primary.main', color: 'white' }
//                                     }}
//                                   >
//                                     <Visibility fontSize="small" />
//                                   </IconButton>
//                                   <IconButton 
//                                     onClick={() => handleStatusChange(resume.applicantToken, "Selected")}
//                                     color="success"
//                                     size="small"
//                                     sx={{ 
//                                       bgcolor: 'success.light',
//                                       '&:hover': { bgcolor: 'success.main', color: 'white' }
//                                     }}
//                                   >
//                                     <CheckCircle fontSize="small" />
//                                   </IconButton>
//                                   <IconButton 
//                                     onClick={() => handleStatusChange(resume.applicantToken, "Rejected")}
//                                     color="error"
//                                     size="small"
//                                     sx={{ 
//                                       bgcolor: 'error.light',
//                                       '&:hover': { bgcolor: 'error.main', color: 'white' }
//                                     }}
//                                   >
//                                     <Cancel fontSize="small" />
//                                   </IconButton>
//                                 </Box>
//                               </TableCell>
//                             </TableRow>
//                           ))}
//                         </TableBody>
//                       </Table>
//                     </TableContainer>

//                     <TablePagination
//                       rowsPerPageOptions={[5, 10, 25]}
//                       component="div"
//                       count={getFilteredRankingList().length}
//                       rowsPerPage={rowsPerPage}
//                       page={page}
//                       onPageChange={handleChangePage}
//                       onRowsPerPageChange={handleChangeRowsPerPage}
//                       sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
//                     />
//                   </>
//                 )}
//               </Box>
//             )}

//             {/* Tab 4: History */}
//             {currentTab === 3 && (
//               <Box sx={{ p: 3 }}>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//                   <Box>
//                     <Typography variant="h6" fontWeight="700" gutterBottom>
//                       Analysis History
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Complete history of all AI processing sessions
//                     </Typography>
//                   </Box>
//                   <Chip 
//                     label={`${aiSortHistory.length} total sessions`}
//                     color="primary"
//                     variant="outlined"
//                   />
//                 </Box>

//                 {aiSortHistory.length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <History sx={{ fontSize: 48, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//                     <Typography variant="body2" color="text.secondary">
//                       No analysis history found
//                     </Typography>
//                   </Box>
//                 ) : (
//                   <Grid container spacing={2}>
//                     {aiSortHistory.map((history) => (
//                       <Grid item xs={12} key={history.id}>
//                         <Card sx={{ p: 2, borderRadius: 2 }}>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             <Avatar sx={{ bgcolor: 'primary.main' }}>
//                               <AutoAwesome />
//                             </Avatar>
//                             <Box sx={{ flexGrow: 1 }}>
//                               <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//                                 <Box>
//                                   <Typography variant="h6" fontWeight="600">
//                                     {history.jobTitle}
//                                   </Typography>
//                                   <Typography variant="body2" color="text.secondary">
//                                     {history.jobId} • {history.department} • {history.date}
//                                   </Typography>
//                                 </Box>
//                                 <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//                                   <Chip 
//                                     label={history.status} 
//                                     color="success"
//                                     size="small"
//                                   />
//                                   <Button 
//                                     variant="outlined" 
//                                     size="small"
//                                     onClick={() => handleHistoryView(history)}
//                                   >
//                                     View Details
//                                   </Button>
//                                 </Box>
//                               </Box>
                              
//                               <Grid container spacing={2} sx={{ mt: 1 }}>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Resumes Processed
//                                   </Typography>
//                                   <Typography variant="h6" fontWeight="600" color="primary">
//                                     {history.resumesProcessed}
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Top Candidate
//                                   </Typography>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {history.topCandidate}
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Average Score
//                                   </Typography>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {history.avgScore}/100
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Processing Time
//                                   </Typography>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {history.processingTime}
//                                   </Typography>
//                                 </Grid>
//                               </Grid>
//                             </Box>
//                           </Box>
//                         </Card>
//                       </Grid>
//                     ))}
//                   </Grid>
//                 )}
//               </Box>
//             )}
//           </Card>
//         </>
//       ) : (
//         // Empty State
//         <Card sx={{ p: 6, textAlign: 'center', borderRadius: 3, boxShadow: 2 }}>
//           <Work sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//           <Typography variant="h5" color="text.secondary" gutterBottom fontWeight="600">
//             {selectedDepartment ? "Select a Job Position" : "Select a Department"}
//           </Typography>
//           <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
//             {selectedDepartment 
//               ? "Choose a job position to start analyzing resumes with AI" 
//               : "Choose a department first, then select a job position"
//             }
//           </Typography>
//           {!selectedDepartment && (
//             <Button 
//               variant="contained" 
//               onClick={() => setSelectedDepartment("DEPT-ENG")}
//               startIcon={<Business />}
//             >
//               Get Started
//             </Button>
//           )}
//         </Card>
//       )}

//       {/* Resume Preview Dialog */}
// <Dialog 
//   open={previewOpen} 
//   onClose={handleClosePreview} 
//   maxWidth="lg" 
//   fullWidth
//   scroll="paper"
//   PaperProps={{
//     sx: {
//       borderRadius: 2,
//       background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
//     }
//   }}
// >
//   <DialogTitle sx={{ 
//     display: 'flex', 
//     justifyContent: 'space-between', 
//     alignItems: 'center', 
//     pb: 2,
//     pt: 3,
//     px: 3,
//     background: 'white',
//     borderBottom: '1px solid',
//     borderColor: 'divider'
//   }}>
//     <Typography variant="h5" fontWeight="800" color="primary.main">
//       {currentTab === 2 ? "AI Analysis Report" : "Candidate Profile"}
//     </Typography>
//     <IconButton 
//       onClick={handleClosePreview} 
//       size="small"
//       sx={{
//         border: '1px solid',
//         borderColor: 'divider',
//         '&:hover': { backgroundColor: 'grey.50' }
//       }}
//     >
//       <Close />
//     </IconButton>
//   </DialogTitle>
  
//   <DialogContent sx={{ p: 0 }}>
//     {selectedResume && (
//       <Box sx={{ p: 3 }}>
//         <Grid container spacing={3}>
//           {/* Left Column: Candidate Profile Card */}
//           <Grid item xs={12} md={4}>
//             <Card sx={{ 
//               p: 3, 
//               height: 'fit-content',
//               position: 'sticky',
//               top: 20,
//               boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//               border: '1px solid',
//               borderColor: 'divider'
//             }}>
//               {/* Profile Header */}
//               <Box sx={{ textAlign: 'center', mb: 3 }}>
//                 <Avatar
//                   sx={{
//                     bgcolor: 'primary.main',
//                     width: 100,
//                     height: 100,
//                     fontSize: '2rem',
//                     fontWeight: '700',
//                     mx: 'auto',
//                     mb: 2,
//                     boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
//                   }}
//                 >
//                   {getInitials(selectedResume.name)}
//                 </Avatar>
//                 <Typography variant="h6" fontWeight="800" gutterBottom>
//                   {selectedResume.name}
//                 </Typography>
//                 <Chip 
//                   label={selectedResume.experience} 
//                   color="primary" 
//                   variant="outlined"
//                   size="small"
//                   sx={{ fontWeight: 600 }}
//                 />
//               </Box>

//               {/* Contact Information */}
//               <Box sx={{ mb: 3 }}>
//                 <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                   <Box component="span" sx={{ 
//                     width: 4, 
//                     height: 4, 
//                     bgcolor: 'primary.main', 
//                     borderRadius: '50%', 
//                     mr: 1 
//                   }} />
//                   Contact Information
//                 </Typography>
//                 <Stack spacing={1.5}>
//                   <Box sx={{ display: 'flex', alignItems: 'center', p: 1.5, borderRadius: 1, bgcolor: 'grey.50' }}>
//                     <Email sx={{ fontSize: 18, mr: 1.5, color: 'primary.main' }} />
//                     <Typography variant="body2" fontWeight="500">
//                       {selectedResume.email}
//                     </Typography>
//                   </Box>
//                   <Box sx={{ display: 'flex', alignItems: 'center', p: 1.5, borderRadius: 1, bgcolor: 'grey.50' }}>
//                     <Phone sx={{ fontSize: 18, mr: 1.5, color: 'primary.main' }} />
//                     <Typography variant="body2" fontWeight="500">
//                       {selectedResume.phone}
//                     </Typography>
//                   </Box>
//                   <Box sx={{ display: 'flex', alignItems: 'center', p: 1.5, borderRadius: 1, bgcolor: 'grey.50' }}>
//                     <LocationOn sx={{ fontSize: 18, mr: 1.5, color: 'primary.main' }} />
//                     <Typography variant="body2" fontWeight="500">
//                       {selectedResume.location}
//                     </Typography>
//                   </Box>
//                 </Stack>
//               </Box>

//               {/* Education */}
//               <Box sx={{ mb: 3 }}>
//                 <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                   <Box component="span" sx={{ 
//                     width: 4, 
//                     height: 4, 
//                     bgcolor: 'primary.main', 
//                     borderRadius: '50%', 
//                     mr: 1 
//                   }} />
//                   Education
//                 </Typography>
//                 <Card variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
//                   <Typography variant="body2" fontWeight="500">
//                     {selectedResume.education}
//                   </Typography>
//                 </Card>
//               </Box>

//               {/* Applied Position */}
//               <Box sx={{ mb: 3 }}>
//                 <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                   <Box component="span" sx={{ 
//                     width: 4, 
//                     height: 4, 
//                     bgcolor: 'primary.main', 
//                     borderRadius: '50%', 
//                     mr: 1 
//                   }} />
//                   Applied Position
//                 </Typography>
//                 <Card variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
//                   <Typography variant="body2" fontWeight="600" gutterBottom>
//                     {selectedResume.jobTitle}
//                   </Typography>
//                   <Typography variant="caption" color="text.secondary" fontWeight="500">
//                     {selectedResume.jobId} • {selectedResume.department}
//                   </Typography>
//                 </Card>
//               </Box>

//               {/* AI Score Card */}
//               {currentTab === 2 && selectedResume.score && (
//                 <Box sx={{ 
//                   p: 2.5, 
//                   background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//                   borderRadius: 2,
//                   color: 'white',
//                   textAlign: 'center'
//                 }}>
//                   <Typography variant="subtitle1" fontWeight="700" gutterBottom>
//                     AI Analysis Score
//                   </Typography>
//                   <Box sx={{ textAlign: 'center', mb: 2 }}>
//                     <Typography variant="h2" fontWeight="800" sx={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
//                       {selectedResume.score}
//                     </Typography>
//                     <Typography variant="body2" sx={{ opacity: 0.9 }}>
//                       Overall Score /100
//                     </Typography>
//                   </Box>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                     <Box>
//                       <Typography variant="body2" fontWeight="600">
//                         Match
//                       </Typography>
//                       <Typography variant="body1" fontWeight="700">
//                         {selectedResume.matchPercentage}%
//                       </Typography>
//                     </Box>
//                     <Box>
//                       <Typography variant="body2" fontWeight="600">
//                         Rank
//                       </Typography>
//                       <Chip
//                         label={`#${selectedResume.rank}`}
//                         color="primary"
//                         size="small"
//                         sx={{ 
//                           fontWeight: 800,
//                           bgcolor: 'white',
//                           color: 'primary.main'
//                         }}
//                       />
//                     </Box>
//                   </Box>
//                 </Box>
//               )}
//             </Card>
//           </Grid>

//           {/* Right Column: Professional Details */}
//           <Grid item xs={12} md={8}>
//             <Stack spacing={3}>
//               {/* Main Content Card */}
//               <Card sx={{ 
//                 p: 3,
//                 boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//                 border: '1px solid',
//                 borderColor: 'divider'
//               }}>
//                 <Stack spacing={3}>
//                   {/* Professional Summary */}
//                   {selectedResume.professionalSummary && (
//                     <Box>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ 
//                         display: 'flex', 
//                         alignItems: 'center',
//                         color: 'primary.main'
//                       }}>
//                         <Description sx={{ fontSize: 20, mr: 1 }} />
//                         Professional Summary
//                       </Typography>
//                       <Card variant="outlined" sx={{ p: 2.5, bgcolor: 'grey.50' }}>
//                         <Typography variant="body1" lineHeight={1.6}>
//                           {selectedResume.professionalSummary}
//                         </Typography>
//                       </Card>
//                     </Box>
//                   )}

//                   {/* Work Experience */}
//                   {selectedResume.workExperience && (
//                     <Box>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ 
//                         display: 'flex', 
//                         alignItems: 'center',
//                         color: 'primary.main'
//                       }}>
//                         <Work sx={{ fontSize: 20, mr: 1 }} />
//                         Work Experience
//                       </Typography>
//                       <Stack spacing={2.5}>
//                         {selectedResume.workExperience.map((exp, index) => (
//                           <Card key={index} variant="outlined" sx={{ p: 2.5 }}>
//                             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
//                               <Typography variant="body1" fontWeight="700">
//                                 {exp.role}
//                               </Typography>
//                               <Chip 
//                                 label={exp.duration} 
//                                 size="small" 
//                                 variant="outlined"
//                                 color="primary"
//                               />
//                             </Box>
//                             <Typography variant="body2" fontWeight="600" color="primary" gutterBottom>
//                               {exp.company}
//                             </Typography>
//                             <Typography variant="body2" sx={{ mt: 1, lineHeight: 1.6 }}>
//                               {exp.description}
//                             </Typography>
//                           </Card>
//                         ))}
//                       </Stack>
//                     </Box>
//                   )}

//                   {/* Key Achievements */}
//                   {selectedResume.keyAchievements && (
//                     <Box>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ 
//                         display: 'flex', 
//                         alignItems: 'center',
//                         color: 'primary.main'
//                       }}>
//                         <EmojiEvents sx={{ fontSize: 20, mr: 1 }} />
//                         Key Achievements
//                       </Typography>
//                       <Card variant="outlined" sx={{ p: 2.5, bgcolor: 'grey.50' }}>
//                         <Stack spacing={1.5}>
//                           {selectedResume.keyAchievements.map((achievement, index) => (
//                             <Box key={index} sx={{ display: 'flex', alignItems: 'flex-start' }}>
//                               <Box sx={{ 
//                                 width: 6, 
//                                 height: 6, 
//                                 bgcolor: 'primary.main', 
//                                 borderRadius: '50%', 
//                                 mt: 0.75, 
//                                 mr: 2,
//                                 flexShrink: 0
//                               }} />
//                               <Typography variant="body2" fontWeight="500">
//                                 {achievement}
//                               </Typography>
//                             </Box>
//                           ))}
//                         </Stack>
//                       </Card>
//                     </Box>
//                   )}

//                   {/* Skills & Technologies */}
//                   {selectedResume.skills && (
//                     <Box>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ 
//                         display: 'flex', 
//                         alignItems: 'center',
//                         color: 'primary.main'
//                       }}>
//                         <Code sx={{ fontSize: 20, mr: 1 }} />
//                         Skills & Technologies
//                       </Typography>
//                       <Card variant="outlined" sx={{ p: 2.5, bgcolor: 'grey.50' }}>
//                         <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                           {selectedResume.skills.map((skill, index) => (
//                             <Chip 
//                               key={index} 
//                               label={skill} 
//                               color="primary" 
//                               size="medium"
//                               sx={{ 
//                                 fontWeight: 600,
//                                 '&:hover': { transform: 'translateY(-1px)' }
//                               }}
//                             />
//                           ))}
//                         </Box>
//                       </Card>
//                     </Box>
//                   )}
//                 </Stack>
//               </Card>

//               {/* AI Analysis Section - Only for Ranked List */}
//               {currentTab === 2 && selectedResume.aiAnalysis && (
//                 <Card sx={{ 
//                   p: 3,
//                   boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//                   border: '1px solid',
//                   borderColor: 'divider'
//                 }}>
//                   <Typography variant="h6" fontWeight="800" gutterBottom color="primary.main">
//                     🤖 AI Analysis Report
//                   </Typography>
                  
//                   {/* AI Recommendation */}
//                   <Box sx={{ mb: 3 }}>
//                     <Card sx={{ 
//                       p: 2.5, 
//                       bgcolor: 'success.light', 
//                       border: 'none',
//                       boxShadow: '0 2px 8px rgba(76, 175, 80, 0.2)'
//                     }}>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom>
//                         🎯 AI Recommendation
//                       </Typography>
//                       <Typography variant="body1" fontWeight="600" sx={{ mb: 1 }}>
//                         {selectedResume.aiAnalysis.recommendation}
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedResume.aiAnalysis.notes}
//                       </Typography>
//                     </Card>
//                   </Box>

//                   <Grid container spacing={3}>
//                     {/* Strengths */}
//                     <Grid item xs={12} md={6}>
//                       <Box>
//                         <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                           <TrendingUp sx={{ fontSize: 20, mr: 1, color: 'success.main' }} />
//                           Key Strengths
//                         </Typography>
//                         <Card variant="outlined" sx={{ p: 2.5 }}>
//                           <Stack spacing={1}>
//                             {selectedResume.aiAnalysis.strengths.map((strength, index) => (
//                               <Box key={index} sx={{ display: 'flex', alignItems: 'center' }}>
//                                 <CheckCircle sx={{ fontSize: 18, mr: 1.5, color: 'success.main' }} />
//                                 <Typography variant="body2" fontWeight="500">
//                                   {strength}
//                                 </Typography>
//                               </Box>
//                             ))}
//                           </Stack>
//                         </Card>
//                       </Box>
//                     </Grid>

//                     {/* Areas for Improvement */}
//                     <Grid item xs={12} md={6}>
//                       <Box>
//                         <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                           <Build sx={{ fontSize: 20, mr: 1, color: 'warning.main' }} />
//                           Areas for Improvement
//                         </Typography>
//                         <Card variant="outlined" sx={{ p: 2.5 }}>
//                           <Stack spacing={1}>
//                             {selectedResume.aiAnalysis.improvements.map((improvement, index) => (
//                               <Box key={index} sx={{ display: 'flex', alignItems: 'center' }}>
//                                 <Warning sx={{ fontSize: 18, mr: 1.5, color: 'warning.main' }} />
//                                 <Typography variant="body2" fontWeight="500">
//                                   {improvement}
//                                 </Typography>
//                               </Box>
//                             ))}
//                           </Stack>
//                         </Card>
//                       </Box>
//                     </Grid>
//                   </Grid>
//                 </Card>
//               )}

//               {/* Resume Document */}
//               <Card sx={{ 
//                 p: 3,
//                 boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//                 border: '1px solid',
//                 borderColor: 'divider'
//               }}>
//                 <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                   <PictureAsPdf sx={{ fontSize: 20, mr: 1, color: 'error.main' }} />
//                   Resume Document
//                 </Typography>
//                 <Card variant="outlined" sx={{ p: 2.5 }}>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                     <Avatar sx={{ bgcolor: 'error.main', width: 48, height: 48 }}>
//                       <PictureAsPdf />
//                     </Avatar>
//                     <Box sx={{ flexGrow: 1 }}>
//                       <Typography variant="body1" fontWeight="700">
//                         {selectedResume.resume}
//                       </Typography>
//                       <Typography variant="caption" color="text.secondary" fontWeight="500">
//                         Applied on {new Date(selectedResume.appliedDate).toLocaleDateString('en-US', { 
//                           year: 'numeric', 
//                           month: 'long', 
//                           day: 'numeric' 
//                         })}
//                       </Typography>
//                     </Box>
//                     <Button 
//                       variant="contained" 
//                       size="medium"
//                       startIcon={<Download />}
//                       sx={{ 
//                         fontWeight: 600,
//                         px: 3
//                       }}
//                     >
//                       Download
//                     </Button>
//                   </Box>
//                 </Card>
//               </Card>
//             </Stack>
//           </Grid>
//         </Grid>
//       </Box>
//     )}
//   </DialogContent>
  
//   <DialogActions sx={{ 
//     p: 3, 
//     pt: 2, 
//     background: 'white',
//     borderTop: '1px solid',
//     borderColor: 'divider'
//   }}>
//     <Button 
//       onClick={handleClosePreview}
//       variant="outlined"
//       sx={{ 
//         fontWeight: 600,
//         px: 3
//       }}
//     >
//       Close
//     </Button>
//     <Button 
//       variant="contained"
//       onClick={() => {
//         handleStatusChange(selectedResume.applicantToken, "Selected");
//         handleClosePreview();
//       }}
//       sx={{ 
//         fontWeight: 600,
//         px: 4,
//         boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
//       }}
//     >
//       Select Candidate
//     </Button>
//   </DialogActions>
// </Dialog>
//       {/* History View Dialog */}
//       <Dialog 
//         open={historyViewOpen} 
//         onClose={handleCloseHistoryView} 
//         maxWidth="md" 
//         fullWidth
//       >
//         <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           <Typography variant="h6" fontWeight="700">
//             Analysis Session Details
//           </Typography>
//           <IconButton onClick={handleCloseHistoryView}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent>
//           {selectedHistory && (
//             <Box>
//               <Box sx={{ mb: 3 }}>
//                 <Typography variant="h5" fontWeight="700" gutterBottom>
//                   {selectedHistory.jobTitle}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   {selectedHistory.jobId} • {selectedHistory.department}
//                 </Typography>
//               </Box>

//               <Grid container spacing={3}>
//                 <Grid item xs={12} sm={6}>
//                   <Card sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
//                     <Typography variant="h3" fontWeight="700" color="primary">
//                       {selectedHistory.resumesProcessed}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Resumes Processed
//                     </Typography>
//                   </Card>
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                   <Card sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
//                     <Typography variant="h3" fontWeight="700" color="primary">
//                       {selectedHistory.avgScore}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Average Score
//                     </Typography>
//                   </Card>
//                 </Grid>
//               </Grid>

//               <Box sx={{ mt: 3 }}>
//                 <Typography variant="h6" fontWeight="700" gutterBottom>
//                   Session Information
//                 </Typography>
//                 <Card variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
//                   <Grid container spacing={2}>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Date Processed
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedHistory.date}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Processing Time
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedHistory.processingTime}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Top Candidate
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedHistory.topCandidate}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Status
//                       </Typography>
//                       <Chip 
//                         label={selectedHistory.status} 
//                         color="success"
//                         size="small"
//                         sx={{ fontWeight: 500 }}
//                       />
//                     </Grid>
//                   </Grid>
//                 </Card>
//               </Box>

//               <Box sx={{ mt: 3 }}>
//                 <Typography variant="h6" fontWeight="700" gutterBottom>
//                   Evaluation Criteria
//                 </Typography>
//                 <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                   {selectedHistory.criteria.map((criterion, index) => (
//                     <Chip 
//                       key={index}
//                       label={criterion}
//                       variant="outlined"
//                       color="primary"
//                       sx={{ fontWeight: 500 }}
//                     />
//                   ))}
//                 </Box>
//               </Box>
//             </Box>
//           )}
//         </DialogContent>
        
//         <DialogActions>
//           <Button onClick={handleCloseHistoryView}>
//             Close
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* AI Sort Modal */}
//       <Dialog
//         open={aiSortModalOpen}
//         onClose={() => setAiSortModalOpen(false)}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle>
//           <Typography variant="h6" fontWeight="700">
//             Confirm AI Analysis
//           </Typography>
//         </DialogTitle>
//         <DialogContent>
//           <Typography variant="body1" sx={{ mb: 2 }}>
//             Process {selectedResumes.length + uploadedFiles.length} items with AI?
//           </Typography>
//           <Typography variant="body2" color="text.secondary">
//             This will analyze resumes and generate ranked candidate list based on job requirements.
//           </Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setAiSortModalOpen(false)}>
//             Cancel
//           </Button>
//           <Button 
//             variant="contained" 
//             onClick={processAISort}
//           >
//             Start Analysis
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar */}
//       <Snackbar 
//         open={snackbar.open} 
//         autoHideDuration={4000} 
//         onClose={handleCloseSnackbar}
//       >
//         <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>

//       {/* Loading Overlay */}
//       {loading && (
//         <Box sx={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0,0,0,0.5)',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           zIndex: 9999
//         }}>
//           <Card sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
//             <CircularProgress sx={{ mb: 2 }} />
//             <Typography variant="h6">
//               Processing...
//             </Typography>
//           </Card>
//         </Box>
//       )}
//     </Container>
//   );
// };

// export default ResumeParser;


// without api


// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   Container,
//   Card,
//   Grid,
//   Typography,
//   Avatar,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   TextField,
//   InputAdornment,
//   Chip,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   TablePagination,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   Checkbox,
//   alpha,
//   useTheme,
//   Tabs,
//   Tab,
//   Divider,
//   LinearProgress,
//   Stack
// } from "@mui/material";
// import { Build, Warning, Description, EmojiEvents } from '@mui/icons-material';

// import {
//   Work,
//   History,
//   AutoAwesome,
//   Email,
//   Phone,
//   Visibility,
//   CheckCircle,
//   Cancel,
//   Download,
//   Search,
//   Person,
//   LocationOn,
//   CloudUpload,
//   PictureAsPdf,
//   Close,
//   FormatListNumbered,
//   Star,
//   Business,
//   CalendarToday,
//   FilterList,
//   Code,
//   Psychology,
//   School,
//   Groups,
//   FolderOpen,
//   TrendingUp,
//   ExpandMore
// } from "@mui/icons-material";

// // Import the API service function
// import { uploadResumes } from '../../services/job'; // Update the path to your service file

// const ResumeParser = () => {
//   const theme = useTheme();
  
//   const [currentTab, setCurrentTab] = useState(0);
//   const [selectedDepartment, setSelectedDepartment] = useState("");
//   const [selectedJob, setSelectedJob] = useState("");
//   const [selectedResumes, setSelectedResumes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [selectedResume, setSelectedResume] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [scoreFilter, setScoreFilter] = useState("all");
//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
//   const [aiSortModalOpen, setAiSortModalOpen] = useState(false);
//   const [dragActive, setDragActive] = useState(false);
//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [historyViewOpen, setHistoryViewOpen] = useState(false);
//   const [selectedHistory, setSelectedHistory] = useState(null);
//   const [jobDescription, setJobDescription] = useState("");

//   // Departments Data
//   const [departments] = useState([
//     { id: "DEPT-ENG", name: "Engineering", icon: <Code />, color: "#4361ee" },
//     { id: "DEPT-DESIGN", name: "Design", icon: <Psychology />, color: "#7209b7" },
//     { id: "DEPT-MKT", name: "Marketing", icon: <Groups />, color: "#f72585" },
//     { id: "DEPT-SALES", name: "Sales", icon: <Business />, color: "#4cc9f0" },
//     { id: "DEPT-HR", name: "Human Resources", icon: <Person />, color: "#4895ef" }
//   ]);

//   // Jobs Data - Organized by department
//   const [jobs] = useState([
//     { 
//       id: "JOB-001", 
//       title: "Frontend Developer", 
//       department: "Engineering", 
//       departmentId: "DEPT-ENG",
//       applicantsCount: 24, 
//       status: "Active",
//       description: "React, JavaScript, TypeScript",
//       requirements: "5+ years experience with modern frontend frameworks",
//       location: "San Francisco, CA",
//       type: "Full-time",
//       postedDate: "2024-01-15"
//     },
//     { 
//       id: "JOB-002", 
//       title: "Backend Developer", 
//       department: "Engineering", 
//       departmentId: "DEPT-ENG",
//       applicantsCount: 18, 
//       status: "Active",
//       description: "Node.js, Python, MongoDB, AWS",
//       requirements: "4+ years experience with backend technologies",
//       location: "Remote",
//       type: "Full-time",
//       postedDate: "2024-01-10"
//     },
//     { 
//       id: "JOB-003", 
//       title: "UX Designer", 
//       department: "Design", 
//       departmentId: "DEPT-DESIGN",
//       applicantsCount: 12, 
//       status: "Active",
//       description: "Figma, User Research, Prototyping",
//       requirements: "3+ years experience in UX design",
//       location: "New York, NY",
//       type: "Full-time",
//       postedDate: "2024-01-12"
//     },
//     { 
//       id: "JOB-004", 
//       title: "Digital Marketing Specialist", 
//       department: "Marketing", 
//       departmentId: "DEPT-MKT",
//       applicantsCount: 8, 
//       status: "Active",
//       description: "SEO, Social Media, Content Marketing",
//       requirements: "2+ years experience in digital marketing",
//       location: "Chicago, IL",
//       type: "Full-time",
//       postedDate: "2024-01-08"
//     }
//   ]);

//   // Resumes Data - Sorted by score in descending order
//   const [resumes] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Davis", 
//       email: "john.davis@example.com", 
//       phone: "+1 (555) 123-4567",
//       resume: "john_davis_resume.pdf", 
//       appliedDate: "2024-01-20", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux"],
//       score: 92,
//       matchPercentage: 95,
//       rank: 1,
//       education: "BS Computer Science - MIT",
//       summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications. Strong expertise in React ecosystem and modern JavaScript.",
//       experienceDetails: [
//         "Senior Frontend Engineer at TechCorp (2020-Present)",
//         "Frontend Developer at StartupInc (2018-2020)"
//       ],
//       achievements: [
//         "Led team that improved application performance by 40%",
//         "Implemented design system used by 50+ developers"
//       ]
//     },
//     { 
//       id: 2, 
//       applicantToken: "APP002", 
//       name: "Sarah Chen", 
//       email: "sarah.chen@example.com", 
//       phone: "+1 (555) 987-6543",
//       resume: "sarah_chen_resume.docx", 
//       appliedDate: "2024-01-19", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "3 years", 
//       location: "San Francisco, CA", 
//       skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX", "Jest"],
//       score: 85,
//       matchPercentage: 88,
//       rank: 2,
//       education: "BS Design & Computer Science - Stanford University",
//       summary: "Creative frontend developer passionate about user experience and modern web technologies. Strong design background with technical implementation skills.",
//       experienceDetails: [
//         "Frontend Developer at DesignTech (2021-Present)",
//         "UI Developer at CreativeLab (2019-2021)"
//       ],
//       achievements: [
//         "Redesigned user interface increasing user engagement by 25%",
//         "Developed component library adopted across multiple projects"
//       ]
//     },
//     { 
//       id: 3, 
//       applicantToken: "APP003", 
//       name: "Mike Rodriguez", 
//       email: "mike.rodriguez@example.com", 
//       phone: "+1 (555) 456-7890",
//       resume: "mike_rodriguez_resume.pdf", 
//       appliedDate: "2024-01-18", 
//       status: "Selected", 
//       jobId: "JOB-002", 
//       jobTitle: "Backend Developer", 
//       department: "Engineering",
//       experience: "4 years", 
//       location: "Austin, TX", 
//       skills: ["Node.js", "Python", "MongoDB", "AWS", "Docker", "Redis"],
//       score: 78,
//       matchPercentage: 82,
//       rank: 1,
//       education: "MS Computer Science - University of Texas at Austin",
//       summary: "Backend engineer specializing in distributed systems and cloud infrastructure. Experience building scalable APIs and microservices architecture.",
//       experienceDetails: [
//         "Backend Engineer at CloudSystems (2020-Present)",
//         "Software Developer at DataTech (2018-2020)"
//       ],
//       achievements: [
//         "Designed system handling 1M+ daily requests",
//         "Reduced API response time by 60% through optimization"
//       ]
//     }
//   ]);

//   // Ranking List Data - Sorted by score in descending order with detailed AI analysis
//   const [rankingList] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Davis", 
//       email: "john.davis@example.com", 
//       phone: "+1 (555) 123-4567",
//       resume: "john_davis_resume.pdf", 
//       appliedDate: "2024-01-20", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux"],
//       score: 92,
//       matchPercentage: 95,
//       rank: 1,
//       education: "BS Computer Science - MIT",
//       summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications. Strong expertise in React ecosystem and modern JavaScript.",
//       experienceDetails: [
//         "Senior Frontend Engineer at TechCorp (2020-Present)",
//         "Frontend Developer at StartupInc (2018-2020)"
//       ],
//       achievements: [
//         "Led team that improved application performance by 40%",
//         "Implemented design system used by 50+ developers"
//       ],
//       aiAnalysis: {
//         technicalSkills: 90,
//         experience: 95,
//         education: 88,
//         culturalFit: 82,
//         communication: 85,
//         problemSolving: 92,
//         leadership: 88,
//         strengths: ["React Expertise", "Performance Optimization", "Team Leadership", "Architecture Design"],
//         improvements: ["Limited testing experience", "Could improve documentation skills"],
//         notes: "Strong candidate with excellent React skills and leadership experience. Well-suited for senior positions. Shows great potential for technical leadership roles.",
//         recommendation: "Highly Recommended for Interview"
//       }
//     },
//     { 
//       id: 2, 
//       applicantToken: "APP002", 
//       name: "Sarah Chen", 
//       email: "sarah.chen@example.com", 
//       phone: "+1 (555) 987-6543",
//       resume: "sarah_chen_resume.docx", 
//       appliedDate: "2024-01-19", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "3 years", 
//       location: "San Francisco, CA", 
//       skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX", "Jest"],
//       score: 85,
//       matchPercentage: 88,
//       rank: 2,
//       education: "BS Design & Computer Science - Stanford University",
//       summary: "Creative frontend developer passionate about user experience and modern web technologies. Strong design background with technical implementation skills.",
//       experienceDetails: [
//         "Frontend Developer at DesignTech (2021-Present)",
//         "UI Developer at CreativeLab (2019-2021)"
//       ],
//       achievements: [
//         "Redesigned user interface increasing user engagement by 25%",
//         "Developed component library adopted across multiple projects"
//       ],
//       aiAnalysis: {
//         technicalSkills: 85,
//         experience: 75,
//         education: 92,
//         culturalFit: 88,
//         communication: 90,
//         problemSolving: 82,
//         leadership: 78,
//         strengths: ["UI/UX Focus", "Clean Code", "Collaboration Skills", "Design Thinking"],
//         improvements: ["Limited TypeScript experience", "Less enterprise experience", "Needs more leadership exposure"],
//         notes: "Great design sense and collaboration skills. Excellent communicator with strong user empathy. Would benefit from TypeScript training.",
//         recommendation: "Recommended for Interview"
//       }
//     },
//     { 
//       id: 4, 
//       applicantToken: "APP004", 
//       name: "Emily Watson", 
//       email: "emily.watson@example.com", 
//       phone: "+1 (555) 234-5678",
//       resume: "emily_watson_resume.pdf", 
//       appliedDate: "2024-01-21", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "2 years", 
//       location: "Chicago, IL", 
//       skills: ["React", "JavaScript", "CSS3", "Bootstrap", "REST APIs"],
//       score: 72,
//       matchPercentage: 75,
//       rank: 3,
//       education: "BS Software Engineering - UIUC",
//       summary: "Junior frontend developer eager to learn and contribute to innovative projects. Strong foundation in modern web technologies.",
//       experienceDetails: [
//         "Frontend Developer at WebSolutions (2022-Present)"
//       ],
//       achievements: [
//         "Implemented responsive designs for mobile applications",
//         "Collaborated on agile team delivering features on schedule"
//       ],
//       aiAnalysis: {
//         technicalSkills: 78,
//         experience: 65,
//         education: 85,
//         culturalFit: 82,
//         communication: 80,
//         problemSolving: 75,
//         leadership: 68,
//         strengths: ["Quick Learner", "Team Player", "Attention to Detail", "Adaptability"],
//         improvements: ["Limited experience with state management", "Needs more complex project exposure", "Could improve testing skills"],
//         notes: "Promising junior candidate with good foundation. Shows strong learning ability and team collaboration skills.",
//         recommendation: "Consider for Junior Role"
//       }
//     }
//   ].sort((a, b) => b.score - a.score).map((resume, index) => ({
//     ...resume,
//     rank: index + 1
//   })));

//   // AI Sort History - All history
//   const [aiSortHistory] = useState([
//     { 
//       id: 1, 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       date: "2024-01-22", 
//       resumesProcessed: 8, 
//       status: "Completed",
//       topCandidate: "Sarah Chen",
//       avgScore: 76,
//       processingTime: "2 minutes 34 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     },
//     { 
//       id: 2, 
//       jobId: "JOB-002", 
//       jobTitle: "Backend Developer", 
//       department: "Engineering",
//       date: "2024-01-21", 
//       resumesProcessed: 6, 
//       status: "Completed",
//       topCandidate: "Mike Rodriguez",
//       avgScore: 82,
//       processingTime: "1 minute 58 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     },
//     { 
//       id: 3, 
//       jobId: "JOB-003", 
//       jobTitle: "UX Designer", 
//       department: "Design",
//       date: "2024-01-20", 
//       resumesProcessed: 5, 
//       status: "Completed",
//       topCandidate: "Emily Watson",
//       avgScore: 79,
//       processingTime: "2 minutes 12 seconds",
//       criteria: ["Design Skills", "Experience", "Education", "Portfolio Quality"]
//     },
//     { 
//       id: 4, 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       date: "2024-01-18", 
//       resumesProcessed: 7, 
//       status: "Completed",
//       topCandidate: "John Davis",
//       avgScore: 81,
//       processingTime: "2 minutes 45 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     }
//   ]);

//   // Handlers
//   const handleTabChange = (event, newValue) => {
//     setCurrentTab(newValue);
//   };

//   const handleDepartmentSelect = (e) => {
//     setSelectedDepartment(e.target.value);
//     setSelectedJob("");
//     setSelectedResumes([]);
//     setPage(0);
//   };

//   const handleJobSelect = (e) => {
//     setSelectedJob(e.target.value);
//     setSelectedResumes([]);
//     setPage(0);
//   };

//   const handleResumeSelect = (token) => {
//     setSelectedResumes(prev => 
//       prev.includes(token) ? prev.filter(t => t !== token) : [...prev, token]
//     );
//   };

//   const handleSelectAll = () => {
//     const currentPageTokens = displayedResumes.map(r => r.applicantToken);
//     if (selectedResumes.length === currentPageTokens.length) {
//       setSelectedResumes([]);
//     } else {
//       setSelectedResumes(currentPageTokens);
//     }
//   };

//   const handleChangePage = (event, newPage) => setPage(newPage);
  
//   const handleChangeRowsPerPage = (event) => { 
//     setRowsPerPage(parseInt(event.target.value, 10)); 
//     setPage(0); 
//   };

//   const showSnackbar = (msg, sev) => setSnackbar({ open: true, message: msg, severity: sev });
//   const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

//   const getFilteredResumes = () => {
//     if (!selectedJob) return [];
//     let filtered = resumes.filter(r => r.jobId === selectedJob);
    
//     if (searchTerm) {
//       filtered = filtered.filter(r => 
//         r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//         r.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         r.applicantToken.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
    
//     if (statusFilter !== "all") {
//       filtered = filtered.filter(r => r.status === statusFilter);
//     }
    
//     return filtered.sort((a, b) => b.score - a.score);
//   };

//   const getFilteredRankingList = () => {
//     let filtered = [...rankingList];
    
//     if (scoreFilter !== "all") {
//       switch(scoreFilter) {
//         case "excellent":
//           filtered = filtered.filter(r => r.score >= 90);
//           break;
//         case "good":
//           filtered = filtered.filter(r => r.score >= 80 && r.score < 90);
//           break;
//         case "average":
//           filtered = filtered.filter(r => r.score >= 70 && r.score < 80);
//           break;
//         case "poor":
//           filtered = filtered.filter(r => r.score < 70);
//           break;
//         default:
//           break;
//       }
//     }
    
//     return filtered;
//   };

//   const displayedResumes = getFilteredResumes().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );

//   const displayedRankingList = getFilteredRankingList().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );
  
//   const selectedJobData = jobs.find(job => job.id === selectedJob);
//   const selectedDepartmentData = departments.find(dept => dept.id === selectedDepartment);
  
//   const statusCounts = {
//     all: resumes.filter(r => r.jobId === selectedJob).length,
//     Pending: resumes.filter(r => r.jobId === selectedJob && r.status === "Pending").length,
//     Selected: resumes.filter(r => r.jobId === selectedJob && r.status === "Selected").length,
//     Rejected: resumes.filter(r => r.jobId === selectedJob && r.status === "Rejected").length
//   };

//   const handlePreview = (resume) => { 
//     setSelectedResume(resume); 
//     setPreviewOpen(true); 
//   };
  
//   const handleClosePreview = () => { 
//     setPreviewOpen(false); 
//     setSelectedResume(null); 
//   };

//   const handleHistoryView = (history) => {
//     setSelectedHistory(history);
//     setHistoryViewOpen(true);
//   };

//   const handleCloseHistoryView = () => {
//     setHistoryViewOpen(false);
//     setSelectedHistory(null);
//   };
  
//   const getStatusColor = (status) => ({ 
//     Selected: "success", 
//     Rejected: "error", 
//     Pending: "warning" 
//   }[status] || "default");

//   const getInitials = (name) => {
//     return name.split(' ').map(n => n[0]).join('').toUpperCase();
//   };

//   const handleStatusChange = (applicantToken, newStatus) => {
//     showSnackbar(`Status updated to ${newStatus}`, "success");
//   };

//   const handleDownloadResumes = () => {
//     if (selectedResumes.length === 0) {
//       showSnackbar("Please select resumes first", "warning");
//       return;
//     }
    
//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       showSnackbar(`Downloaded ${selectedResumes.length} resumes`, "success");
//       setCurrentTab(1);
//     }, 1500);
//   };

//   const handleSortWithAI = () => {
//     if (selectedResumes.length === 0 && uploadedFiles.length === 0) {
//       showSnackbar("Please select resumes or upload files", "warning");
//       return;
//     }
//     if (!jobDescription.trim()) {
//       showSnackbar("Please enter a job description", "warning");
//       return;
//     }
//     setAiSortModalOpen(true);
//   };

//   const handleDrag = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true);
//     } else if (e.type === "dragleave") {
//       setDragActive(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);

//     if (e.dataTransfer.files && e.dataTransfer.files[0]) {
//       const files = Array.from(e.dataTransfer.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size,
//         file: file // Store the actual file object for API call
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const handleFileUpload = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       const files = Array.from(e.target.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size,
//         file: file // Store the actual file object for API call
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const removeFile = (id) => {
//     setUploadedFiles(prev => prev.filter(file => file.id !== id));
//   };

//   // Updated processAISort function with API integration
//   const processAISort = async () => {
//     setLoading(true);
//     setAiSortModalOpen(false);
    
//     try {
//       // Prepare files for API call
//       const filesToUpload = [];
      
//       // Add uploaded files
//       uploadedFiles.forEach(uploadedFile => {
//         if (uploadedFile.file) {
//           filesToUpload.push(uploadedFile.file);
//         }
//       });
      
//       // Add selected resumes from library (you might need to convert these to File objects)
//       // For now, we'll only use uploaded files for the API call
      
//       if (filesToUpload.length === 0) {
//         showSnackbar("No valid files to process", "error");
//         setLoading(false);
//         return;
//       }

//       // Call the API
//       const result = await uploadResumes({
//         files: filesToUpload,
//         job_description: jobDescription
//       });

//       if (result) {
//         showSnackbar("AI analysis completed successfully", "success");
//         setUploadedFiles([]);
//         setSelectedResumes([]);
//         setJobDescription("");
//         setCurrentTab(2);
        
//         // Here you would typically update the rankingList state with the API response
//         // For now, we'll just use the mock data
//         console.log("API Response:", result);
//       } else {
//         showSnackbar("AI analysis failed", "error");
//       }
//     } catch (error) {
//       console.error("API Error:", error);
//       showSnackbar("Failed to process resumes: " + (error.message || "Unknown error"), "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Get jobs filtered by selected department
//   const filteredJobs = selectedDepartment 
//     ? jobs.filter(job => job.departmentId === selectedDepartment)
//     : [];

//   // Tabs configuration
//   const tabs = [
//     { label: "Resume Library", icon: <Download /> },
//     { label: "AI Processing", icon: <AutoAwesome /> },
//     { label: "Ranked List", icon: <FormatListNumbered /> },
//     { label: "History", icon: <History /> }
//   ];

//   return (
//     <Container maxWidth="xl" sx={{ py: 4 }}>
//       {/* Header */}
//       {/* <Box sx={{ mb: 4 }}>
//         <Typography variant="h4" fontWeight="700" gutterBottom color="primary">
//           AI Resume Parser
//         </Typography>
//         <Typography variant="body1" color="text.secondary">
//           Intelligent resume analysis and candidate ranking system
//         </Typography>
//       </Box> */}

//       {/* Department and Job Selection */}
//       <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2 }}>
//         <Typography variant="h6" fontWeight="600" gutterBottom color="primary" sx={{ mb: 3 }}>
//           Select Position
//         </Typography>
//         <Grid container spacing={3}>
//           <Grid item xs={12} md={6}>
//             <FormControl fullWidth size="medium">
//               <InputLabel 
//                 sx={{ 
//                   fontSize: '1rem',
//                   fontWeight: 500,
//                   color: 'text.secondary'
//                 }}
//               >
//                 Select Department
//               </InputLabel>
//               <Select 
//                 value={selectedDepartment} 
//                 label="Select Department" 
//                 onChange={handleDepartmentSelect}
//                 sx={{ 
//                   borderRadius: 2,
//                   height: '56px',
//                   '& .MuiSelect-select': {
//                     padding: '12px 14px',
//                     display: 'flex',
//                     alignItems: 'center'
//                   },
//                   '& .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'grey.300',
//                     borderWidth: '1px'
//                   },
//                   '&:hover .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'primary.main',
//                     borderWidth: '1px'
//                   },
//                   '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'primary.main',
//                     borderWidth: '2px',
//                   }
//                 }}
//                 MenuProps={{
//                   PaperProps: {
//                     sx: {
//                       borderRadius: 2,
//                       marginTop: 1,
//                       boxShadow: 3
//                     }
//                   }
//                 }}
//               >
//                 {departments.map(dept => (
//                   <MenuItem key={dept.id} value={dept.id} sx={{ py: 2 }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                       <Avatar sx={{ bgcolor: dept.color, width: 40, height: 40 }}>
//                         {dept.icon}
//                       </Avatar>
//                       <Box>
//                         <Typography fontWeight="600" fontSize="1rem">
//                           {dept.name}
//                         </Typography>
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
//               <InputLabel 
//                 sx={{ 
//                   fontSize: '1rem',
//                   fontWeight: 500,
//                   color: 'text.secondary'
//                 }}
//               >
//                 Select Job Position
//               </InputLabel>
//               <Select 
//                 value={selectedJob} 
//                 label="Select Job Position" 
//                 onChange={handleJobSelect}
//                 sx={{ 
//                   borderRadius: 2,
//                   height: '56px',
//                   '& .MuiSelect-select': {
//                     padding: '12px 14px',
//                     display: 'flex',
//                     alignItems: 'center'
//                   },
//                   '& .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'grey.300',
//                     borderWidth: '1px'
//                   },
//                   '&:hover .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'primary.main',
//                     borderWidth: '1px'
//                   },
//                   '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'primary.main',
//                     borderWidth: '2px',
//                   }
//                 }}
//                 MenuProps={{
//                   PaperProps: {
//                     sx: {
//                       borderRadius: 2,
//                       marginTop: 1,
//                       boxShadow: 3
//                     }
//                   }
//                 }}
//               >
//                 {filteredJobs.map(job => (
//                   <MenuItem key={job.id} value={job.id} sx={{ py: 2 }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
//                       <Avatar sx={{ bgcolor: 'secondary.main', width: 44, height: 44 }}>
//                         <Work />
//                       </Avatar>
//                       <Box sx={{ flexGrow: 1 }}>
//                         <Typography fontWeight="600" fontSize="1rem">
//                           {job.title}
//                         </Typography>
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
//       </Card>

//       {selectedJob ? (
//         <>
//           {/* Selected Job Info */}
//           <Card sx={{ p: 3, mb: 3, borderRadius: 3, bgcolor: 'primary.light', boxShadow: 1 }}>
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//               <Box>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
//                   <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
//                     <Work />
//                   </Avatar>
//                   <Box>
//                     <Typography variant="h5" fontWeight="700">
//                       {selectedJobData?.title}
//                     </Typography>
//                     <Typography variant="body1" color="text.secondary">
//                       {selectedJobData?.department} • {selectedJobData?.location}
//                     </Typography>
//                   </Box>
//                 </Box>
//                 <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
//                   <Chip 
//                     label={`${selectedJobData?.applicantsCount} Applicants`} 
//                     color="primary" 
//                     variant="outlined"
//                     size="small"
//                   />
//                   <Chip 
//                     label={selectedJobData?.type} 
//                     color="secondary" 
//                     variant="outlined"
//                     size="small"
//                   />
//                   <Chip 
//                     label={selectedJobData?.status} 
//                     color="success" 
//                     variant="filled"
//                     size="small"
//                   />
//                 </Box>
//               </Box>
//               <Box sx={{ textAlign: 'right' }}>
//                 <Typography variant="caption" color="text.secondary" display="block">
//                   Job ID
//                 </Typography>
//                 <Typography variant="body1" fontWeight="600">
//                   {selectedJobData?.id}
//                 </Typography>
//               </Box>
//             </Box>
//           </Card>

//           {/* Tabs */}
//           <Card sx={{ mb: 3, borderRadius: 3, boxShadow: 2 }}>
//             <Tabs 
//               value={currentTab} 
//               onChange={handleTabChange}
//               variant="fullWidth"
//               sx={{
//                 '& .MuiTab-root': {
//                   py: 2,
//                   fontSize: '0.9rem',
//                   fontWeight: 600,
//                   minHeight: '60px'
//                 }
//               }}
//             >
//               {tabs.map((tab, index) => (
//                 <Tab 
//                   key={index}
//                   icon={tab.icon}
//                   label={tab.label}
//                 />
//               ))}
//             </Tabs>
//           </Card>

//           {/* Tab Content */}
//           <Card sx={{ borderRadius: 3, boxShadow: 2, overflow: 'hidden' }}>
//             {/* Tab 1: Resume Library */}
//             {currentTab === 0 && (
//               <Box sx={{ p: 0 }}>
//                 {/* Header Section */}
//                 <Box sx={{ p: 3, pb: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                     <Box>
//                       <Typography variant="h6" fontWeight="700" gutterBottom>
//                         Resume Library
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         Manage and select resumes for AI processing
//                       </Typography>
//                     </Box>
                    
//                     <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//                       {selectedResumes.length > 0 && (
//                         <Chip 
//                           label={`${selectedResumes.length} selected`} 
//                           color="primary" 
//                           variant="outlined"
//                           size="small"
//                         />
//                       )}
//                       <Button 
//                         variant="contained"
//                         startIcon={<Download />}
//                         onClick={handleDownloadResumes}
//                         disabled={selectedResumes.length === 0}
//                         size="medium"
//                       >
//                         Download Selected
//                       </Button>
//                     </Box>
//                   </Box>

//                   {/* Filters and Search */}
//                   <Grid container spacing={2} alignItems="center">
//                     <Grid item xs={12} md={6}>
//                       <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                         <Chip 
//                           label={`All (${statusCounts.all})`}
//                           onClick={() => setStatusFilter("all")}
//                           variant={statusFilter === "all" ? "filled" : "outlined"}
//                           color="primary"
//                           size="small"
//                         />
//                         <Chip 
//                           label={`Pending (${statusCounts.Pending})`}
//                           onClick={() => setStatusFilter("Pending")}
//                           variant={statusFilter === "Pending" ? "filled" : "outlined"}
//                           color="warning"
//                           size="small"
//                         />
//                         <Chip 
//                           label={`Selected (${statusCounts.Selected})`}
//                           onClick={() => setStatusFilter("Selected")}
//                           variant={statusFilter === "Selected" ? "filled" : "outlined"}
//                           color="success"
//                           size="small"
//                         />
//                       </Box>
//                     </Grid>
                    
//                     <Grid item xs={12} md={6}>
//                       <TextField
//                         fullWidth
//                         size="small"
//                         placeholder="Search candidates..."
//                         value={searchTerm}
//                         onChange={e => setSearchTerm(e.target.value)}
//                         InputProps={{ 
//                           startAdornment: (
//                             <InputAdornment position="start">
//                               <Search fontSize="small" />
//                             </InputAdornment>
//                           ),
//                           sx: { borderRadius: 2 }
//                         }}
//                       />
//                     </Grid>
//                   </Grid>
//                 </Box>

//                 {/* Resumes Table */}
//                 <TableContainer>
//                   <Table>
//                     <TableHead>
//                       <TableRow sx={{ backgroundColor: 'grey.50' }}>
//                         <TableCell padding="checkbox" sx={{ pl: 3 }}>
//                           <Checkbox 
//                             checked={selectedResumes.length === displayedResumes.length && displayedResumes.length > 0}
//                             onChange={handleSelectAll}
//                             indeterminate={selectedResumes.length > 0 && selectedResumes.length < displayedResumes.length}
//                           />
//                         </TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Candidate</TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Applicant ID</TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Contact</TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Applied Date</TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Status</TableCell>
//                         <TableCell align="center" sx={{ fontWeight: 600, fontSize: '0.9rem', pr: 3 }}>Actions</TableCell>
//                       </TableRow>
//                     </TableHead>
                    
//                     <TableBody>
//                       {displayedResumes.map((resume, index) => (
//                         <TableRow 
//                           key={resume.applicantToken} 
//                           hover
//                           sx={{ 
//                             bgcolor: selectedResumes.includes(resume.applicantToken) ? 
//                               alpha(theme.palette.primary.main, 0.04) : 'inherit',
//                             '&:last-child td': { borderBottom: 0 }
//                           }}
//                         >
//                           <TableCell padding="checkbox" sx={{ pl: 3 }}>
//                             <Checkbox 
//                               checked={selectedResumes.includes(resume.applicantToken)}
//                               onChange={() => handleResumeSelect(resume.applicantToken)}
//                             />
//                           </TableCell>
                          
//                           <TableCell>
//                             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                               <Avatar 
//                                 sx={{ 
//                                   bgcolor: 'primary.main',
//                                   width: 40,
//                                   height: 40,
//                                   fontSize: '0.9rem',
//                                   fontWeight: 600
//                                 }}
//                               >
//                                 {getInitials(resume.name)}
//                               </Avatar>
//                               <Box>
//                                 <Typography fontWeight="600" fontSize="0.9rem">
//                                   {resume.name}
//                                 </Typography>
//                                 <Typography variant="body2" color="text.secondary" fontSize="0.8rem">
//                                   {resume.experience} • {resume.location}
//                                 </Typography>
//                                 <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5, flexWrap: 'wrap' }}>
//                                   {resume.skills.slice(0, 2).map((skill, idx) => (
//                                     <Chip
//                                       key={idx}
//                                       label={skill}
//                                       size="small"
//                                       variant="outlined"
//                                       sx={{ height: 20, fontSize: '0.7rem' }}
//                                     />
//                                   ))}
//                                   {resume.skills.length > 2 && (
//                                     <Chip
//                                       label={`+${resume.skills.length - 2}`}
//                                       size="small"
//                                       variant="outlined"
//                                       sx={{ height: 20, fontSize: '0.7rem' }}
//                                     />
//                                   )}
//                                 </Box>
//                               </Box>
//                             </Box>
//                           </TableCell>

//                           <TableCell>
//                             <Chip 
//                               label={resume.applicantToken}
//                               size="small"
//                               variant="outlined"
//                               color="primary"
//                               sx={{ fontWeight: 500 }}
//                             />
//                           </TableCell>

//                           <TableCell>
//                             <Box>
//                               <Typography variant="body2" fontSize="0.9rem" noWrap>
//                                 {resume.email}
//                               </Typography>
//                               <Typography variant="caption" color="text.secondary" noWrap>
//                                 {resume.phone}
//                               </Typography>
//                             </Box>
//                           </TableCell>
                          
//                           <TableCell>
//                             <Box>
//                               <Typography variant="body2" fontSize="0.9rem" noWrap>
//                                 {new Date(resume.appliedDate).toLocaleDateString()}
//                               </Typography>
//                               <Typography variant="caption" color="text.secondary">
//                                 {new Date(resume.appliedDate).toLocaleDateString('en-US', { weekday: 'short' })}
//                               </Typography>
//                             </Box>
//                           </TableCell>
                          
//                           <TableCell>
//                             <Chip 
//                               label={resume.status} 
//                               color={getStatusColor(resume.status)} 
//                               size="small"
//                               sx={{ fontWeight: 500, minWidth: 80 }}
//                             />
//                           </TableCell>
                          
//                           <TableCell align="center" sx={{ pr: 3 }}>
//                             <IconButton 
//                               onClick={() => handlePreview(resume)}
//                               color="primary"
//                               size="small"
//                               sx={{ 
//                                 bgcolor: 'primary.light',
//                                 '&:hover': { bgcolor: 'primary.main', color: 'white' }
//                               }}
//                             >
//                               <Visibility fontSize="small" />
//                             </IconButton>
//                           </TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>
//                 </TableContainer>
                
//                 {displayedResumes.length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <FolderOpen sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//                     <Typography variant="h6" color="text.secondary" gutterBottom>
//                       No resumes found
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {searchTerm || statusFilter !== "all" 
//                         ? "Try adjusting your search or filters" 
//                         : "No resumes available for the selected job position"
//                       }
//                     </Typography>
//                   </Box>
//                 ) : (
//                   <TablePagination
//                     rowsPerPageOptions={[5, 10, 25]}
//                     component="div"
//                     count={getFilteredResumes().length}
//                     rowsPerPage={rowsPerPage}
//                     page={page}
//                     onPageChange={handleChangePage}
//                     onRowsPerPageChange={handleChangeRowsPerPage}
//                     sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
//                   />
//                 )}
//               </Box>
//             )}

//             {/* Tab 2: AI Processing */}
//             {currentTab === 1 && (
//               <Box sx={{ p: 3 }}>
//                 <Typography variant="h6" fontWeight="700" gutterBottom>
//                   AI Resume Processing
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
//                   Upload resumes or process selected candidates with AI analysis
//                 </Typography>

//                 <Grid container spacing={3}>
//                   {/* Upload Section */}
//                   <Grid item xs={12} md={6}>
//                     <Card sx={{ p: 3, height: '100%', borderRadius: 2 }}>
//                       <Typography variant="h6" gutterBottom fontWeight="600">
//                         Upload New Resumes
//                       </Typography>
                      
//                       <Box
//                         onDragEnter={handleDrag}
//                         onDragLeave={handleDrag}
//                         onDragOver={handleDrag}
//                         onDrop={handleDrop}
//                         sx={{
//                           border: `2px dashed ${dragActive ? theme.palette.primary.main : theme.palette.grey[300]}`,
//                           borderRadius: 2,
//                           p: 4,
//                           textAlign: 'center',
//                           bgcolor: dragActive ? alpha(theme.palette.primary.main, 0.05) : 'grey.50',
//                           cursor: 'pointer',
//                           mb: 2,
//                           transition: 'all 0.2s ease-in-out',
//                           '&:hover': {
//                             borderColor: theme.palette.primary.main,
//                             bgcolor: alpha(theme.palette.primary.main, 0.02)
//                           }
//                         }}
//                         onClick={() => document.getElementById('file-upload').click()}
//                       >
//                         <CloudUpload sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
//                         <Typography variant="body1" gutterBottom fontWeight="600">
//                           Drop resumes here
//                         </Typography>
//                         <Typography variant="body2" color="text.secondary">
//                           Supports PDF, DOC, DOCX files
//                         </Typography>
//                         <input
//                           id="file-upload"
//                           type="file"
//                           multiple
//                           accept=".pdf,.doc,.docx"
//                           style={{ display: 'none' }}
//                           onChange={handleFileUpload}
//                         />
//                       </Box>

//                       {uploadedFiles.length > 0 && (
//                         <Box>
//                           <Typography variant="subtitle1" gutterBottom fontWeight="600">
//                             Files to Process ({uploadedFiles.length})
//                           </Typography>
//                           {uploadedFiles.map((file) => (
//                             <Box key={file.id} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
//                               <PictureAsPdf color="error" />
//                               <Typography variant="body2" sx={{ flexGrow: 1 }}>
//                                 {file.name}
//                               </Typography>
//                               <IconButton size="small" onClick={() => removeFile(file.id)}>
//                                 <Close />
//                               </IconButton>
//                             </Box>
//                           ))}
//                         </Box>
//                       )}
//                     </Card>
//                   </Grid>

//                   {/* Selected Resumes and Job Description */}
//                   <Grid item xs={12} md={6}>
//                     <Card sx={{ p: 3, height: '100%', borderRadius: 2 }}>
//                       <Typography variant="h6" gutterBottom fontWeight="600">
//                         Job Description & Selection
//                       </Typography>

//                       {/* Job Description Input */}
//                       <Box sx={{ mb: 3 }}>
//                         <Typography variant="subtitle2" fontWeight="600" gutterBottom>
//                           Job Description *
//                         </Typography>
//                         <TextField
//                           fullWidth
//                           multiline
//                           rows={4}
//                           placeholder="Enter the job description for AI analysis..."
//                           value={jobDescription}
//                           onChange={(e) => setJobDescription(e.target.value)}
//                           sx={{ mb: 2 }}
//                         />
//                         <Typography variant="caption" color="text.secondary">
//                           Provide a detailed job description for accurate AI matching
//                         </Typography>
//                       </Box>

//                       {/* Selected Resumes */}
//                       <Box>
//                         <Typography variant="subtitle2" fontWeight="600" gutterBottom>
//                           Selected from Library ({selectedResumes.length})
//                         </Typography>

//                         {selectedResumes.length > 0 ? (
//                           <Box>
//                             {resumes
//                               .filter(r => selectedResumes.includes(r.applicantToken))
//                               .map(resume => (
//                                 <Box key={resume.applicantToken} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
//                                   <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
//                                     {getInitials(resume.name)}
//                                   </Avatar>
//                                   <Box sx={{ flexGrow: 1 }}>
//                                     <Typography variant="body2" fontWeight="600">
//                                       {resume.name}
//                                     </Typography>
//                                     <Typography variant="caption" color="text.secondary">
//                                       {resume.applicantToken} • {resume.department}
//                                     </Typography>
//                                   </Box>
//                                 </Box>
//                               ))}
//                           </Box>
//                         ) : (
//                           <Box sx={{ textAlign: 'center', py: 2 }}>
//                             <Person sx={{ fontSize: 32, color: 'text.secondary', mb: 1, opacity: 0.5 }} />
//                             <Typography variant="body2" color="text.secondary">
//                               No candidates selected from library
//                             </Typography>
//                           </Box>
//                         )}
//                       </Box>
//                     </Card>
//                   </Grid>
//                 </Grid>

//                 <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, gap: 2 }}>
//                   <Button 
//                     variant="outlined"
//                     onClick={() => setCurrentTab(0)}
//                   >
//                     Back to Library
//                   </Button>
//                   <Button 
//                     variant="contained"
//                     size="large"
//                     startIcon={<AutoAwesome />}
//                     onClick={handleSortWithAI}
//                     disabled={(selectedResumes.length === 0 && uploadedFiles.length === 0) || !jobDescription.trim()}
//                   >
//                     Start AI Analysis
//                   </Button>
//                 </Box>
//               </Box>
//             )}

//             {/* Tab 3: Ranked List */}
//             {currentTab === 2 && (
//               <Box sx={{ p: 0 }}>
//                 {/* Header Section */}
//                 <Box sx={{ p: 3, pb: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                     <Box>
//                       <Typography variant="h6" fontWeight="700" gutterBottom>
//                         AI Ranked Candidates
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         Candidates ranked by AI score (Highest to Lowest)
//                       </Typography>
//                     </Box>
//                     <Chip 
//                       label={`${rankingList.length} candidates ranked`}
//                       color="primary"
//                       variant="outlined"
//                     />
//                   </Box>

//                   {/* Score Filters */}
//                   <Box>
//                     <Typography variant="subtitle2" fontWeight="600" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                       <FilterList fontSize="small" />
//                       Filter by Score
//                     </Typography>
//                     <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                       <Chip 
//                         label="All Scores"
//                         onClick={() => setScoreFilter("all")}
//                         variant={scoreFilter === "all" ? "filled" : "outlined"}
//                         color="primary"
//                         size="small"
//                       />
//                       <Chip 
//                         label="Excellent (90-100)"
//                         onClick={() => setScoreFilter("excellent")}
//                         variant={scoreFilter === "excellent" ? "filled" : "outlined"}
//                         color="success"
//                         size="small"
//                       />
//                       <Chip 
//                         label="Good (80-89)"
//                         onClick={() => setScoreFilter("good")}
//                         variant={scoreFilter === "good" ? "filled" : "outlined"}
//                         color="info"
//                         size="small"
//                       />
//                       <Chip 
//                         label="Average (70-79)"
//                         onClick={() => setScoreFilter("average")}
//                         variant={scoreFilter === "average" ? "filled" : "outlined"}
//                         color="warning"
//                         size="small"
//                       />
//                       <Chip 
//                         label="Poor (<70)"
//                         onClick={() => setScoreFilter("poor")}
//                         variant={scoreFilter === "poor" ? "filled" : "outlined"}
//                         color="error"
//                         size="small"
//                       />
//                     </Box>
//                   </Box>
//                 </Box>

//                 {displayedRankingList.length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <FormatListNumbered sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//                     <Typography variant="h6" color="text.secondary" gutterBottom>
//                       No rankings available
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                       {scoreFilter !== "all" ? "No candidates match the selected score filter" : "Process resumes with AI to generate rankings"}
//                     </Typography>
//                     {scoreFilter !== "all" && (
//                       <Button 
//                         variant="outlined" 
//                         onClick={() => setScoreFilter("all")}
//                       >
//                         Clear Filter
//                       </Button>
//                     )}
//                   </Box>
//                 ) : (
//                   <>
//                     <TableContainer>
//                       <Table>
//                         <TableHead>
//                           <TableRow sx={{ backgroundColor: 'grey.50' }}>
//                             <TableCell sx={{ pl: 3, fontWeight: 600, fontSize: '0.9rem' }}>Rank</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Candidate</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>AI Score</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Match %</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Experience</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Status</TableCell>
//                             <TableCell align="center" sx={{ pr: 3, fontWeight: 600, fontSize: '0.9rem' }}>Actions</TableCell>
//                           </TableRow>
//                         </TableHead>
                        
//                         <TableBody>
//                           {displayedRankingList.map(resume => (
//                             <TableRow key={resume.applicantToken} hover>
//                               <TableCell sx={{ pl: 3 }}>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                   <Chip 
//                                     label={`#${resume.rank}`}
//                                     color={
//                                       resume.rank === 1 ? "primary" :
//                                       resume.rank === 2 ? "secondary" : "default"
//                                     }
//                                     variant="filled"
//                                     size="small"
//                                     sx={{ fontWeight: 600, minWidth: 50 }}
//                                   />
//                                   {resume.rank <= 3 && (
//                                     <Star sx={{ color: '#FFD700', fontSize: 18 }} />
//                                   )}
//                                 </Box>
//                               </TableCell>
                              
//                               <TableCell>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                                   <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
//                                     {getInitials(resume.name)}
//                                   </Avatar>
//                                   <Box>
//                                     <Typography fontWeight="600" fontSize="0.9rem">
//                                       {resume.name}
//                                     </Typography>
//                                     <Typography variant="body2" color="text.secondary" fontSize="0.8rem">
//                                       {resume.email}
//                                     </Typography>
//                                     <Typography variant="caption" color="text.secondary" fontSize="0.7rem">
//                                       {resume.applicantToken}
//                                     </Typography>
//                                   </Box>
//                                 </Box>
//                               </TableCell>
                              
//                               <TableCell>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                   <Typography fontWeight="600" color="primary" fontSize="0.9rem">
//                                     {resume.score}
//                                   </Typography>
//                                   <LinearProgress 
//                                     variant="determinate" 
//                                     value={resume.score} 
//                                     sx={{ 
//                                       width: 60,
//                                       height: 6,
//                                       borderRadius: 3,
//                                       bgcolor: 'grey.200',
//                                       '& .MuiLinearProgress-bar': {
//                                         bgcolor: resume.score >= 90 ? 'success.main' : 
//                                                 resume.score >= 80 ? 'info.main' :
//                                                 resume.score >= 70 ? 'warning.main' : 'error.main'
//                                       }
//                                     }}
//                                   />
//                                 </Box>
//                               </TableCell>
                              
//                               <TableCell>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                   <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
//                                   <Typography fontWeight="600" color="primary" fontSize="0.9rem">
//                                     {resume.matchPercentage}%
//                                   </Typography>
//                                 </Box>
//                               </TableCell>

//                               <TableCell>
//                                 <Typography variant="body2" fontSize="0.9rem">
//                                   {resume.experience}
//                                 </Typography>
//                               </TableCell>
                              
//                               <TableCell>
//                                 <Chip 
//                                   label={resume.status} 
//                                   color={getStatusColor(resume.status)} 
//                                   size="small"
//                                   sx={{ fontWeight: 500, minWidth: 80 }}
//                                 />
//                               </TableCell>
                              
//                               <TableCell align="center" sx={{ pr: 3 }}>
//                                 <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
//                                   <IconButton 
//                                     onClick={() => handlePreview(resume)}
//                                     color="primary"
//                                     size="small"
//                                     sx={{ 
//                                       bgcolor: 'primary.light',
//                                       '&:hover': { bgcolor: 'primary.main', color: 'white' }
//                                     }}
//                                   >
//                                     <Visibility fontSize="small" />
//                                   </IconButton>
//                                   <IconButton 
//                                     onClick={() => handleStatusChange(resume.applicantToken, "Selected")}
//                                     color="success"
//                                     size="small"
//                                     sx={{ 
//                                       bgcolor: 'success.light',
//                                       '&:hover': { bgcolor: 'success.main', color: 'white' }
//                                     }}
//                                   >
//                                     <CheckCircle fontSize="small" />
//                                   </IconButton>
//                                   <IconButton 
//                                     onClick={() => handleStatusChange(resume.applicantToken, "Rejected")}
//                                     color="error"
//                                     size="small"
//                                     sx={{ 
//                                       bgcolor: 'error.light',
//                                       '&:hover': { bgcolor: 'error.main', color: 'white' }
//                                     }}
//                                   >
//                                     <Cancel fontSize="small" />
//                                   </IconButton>
//                                 </Box>
//                               </TableCell>
//                             </TableRow>
//                           ))}
//                         </TableBody>
//                       </Table>
//                     </TableContainer>

//                     <TablePagination
//                       rowsPerPageOptions={[5, 10, 25]}
//                       component="div"
//                       count={getFilteredRankingList().length}
//                       rowsPerPage={rowsPerPage}
//                       page={page}
//                       onPageChange={handleChangePage}
//                       onRowsPerPageChange={handleChangeRowsPerPage}
//                       sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
//                     />
//                   </>
//                 )}
//               </Box>
//             )}

//             {/* Tab 4: History */}
//             {currentTab === 3 && (
//               <Box sx={{ p: 3 }}>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//                   <Box>
//                     <Typography variant="h6" fontWeight="700" gutterBottom>
//                       Analysis History
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Complete history of all AI processing sessions
//                     </Typography>
//                   </Box>
//                   <Chip 
//                     label={`${aiSortHistory.length} total sessions`}
//                     color="primary"
//                     variant="outlined"
//                   />
//                 </Box>

//                 {aiSortHistory.length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <History sx={{ fontSize: 48, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//                     <Typography variant="body2" color="text.secondary">
//                       No analysis history found
//                     </Typography>
//                   </Box>
//                 ) : (
//                   <Grid container spacing={2}>
//                     {aiSortHistory.map((history) => (
//                       <Grid item xs={12} key={history.id}>
//                         <Card sx={{ p: 2, borderRadius: 2 }}>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             <Avatar sx={{ bgcolor: 'primary.main' }}>
//                               <AutoAwesome />
//                             </Avatar>
//                             <Box sx={{ flexGrow: 1 }}>
//                               <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//                                 <Box>
//                                   <Typography variant="h6" fontWeight="600">
//                                     {history.jobTitle}
//                                   </Typography>
//                                   <Typography variant="body2" color="text.secondary">
//                                     {history.jobId} • {history.department} • {history.date}
//                                   </Typography>
//                                 </Box>
//                                 <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//                                   <Chip 
//                                     label={history.status} 
//                                     color="success"
//                                     size="small"
//                                   />
//                                   <Button 
//                                     variant="outlined" 
//                                     size="small"
//                                     onClick={() => handleHistoryView(history)}
//                                   >
//                                     View Details
//                                   </Button>
//                                 </Box>
//                               </Box>
                              
//                               <Grid container spacing={2} sx={{ mt: 1 }}>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Resumes Processed
//                                   </Typography>
//                                   <Typography variant="h6" fontWeight="600" color="primary">
//                                     {history.resumesProcessed}
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Top Candidate
//                                   </Typography>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {history.topCandidate}
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Average Score
//                                   </Typography>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {history.avgScore}/100
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Processing Time
//                                   </Typography>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {history.processingTime}
//                                   </Typography>
//                                 </Grid>
//                               </Grid>
//                             </Box>
//                           </Box>
//                         </Card>
//                       </Grid>
//                     ))}
//                   </Grid>
//                 )}
//               </Box>
//             )}
//           </Card>
//         </>
//       ) : (
//         // Empty State
//         <Card sx={{ p: 6, textAlign: 'center', borderRadius: 3, boxShadow: 2 }}>
//           <Work sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//           <Typography variant="h5" color="text.secondary" gutterBottom fontWeight="600">
//             {selectedDepartment ? "Select a Job Position" : "Select a Department"}
//           </Typography>
//           <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
//             {selectedDepartment 
//               ? "Choose a job position to start analyzing resumes with AI" 
//               : "Choose a department first, then select a job position"
//             }
//           </Typography>
//           {!selectedDepartment && (
//             <Button 
//               variant="contained" 
//               onClick={() => setSelectedDepartment("DEPT-ENG")}
//               startIcon={<Business />}
//             >
//               Get Started
//             </Button>
//           )}
//         </Card>
//       )}

//       {/* Resume Preview Dialog */}
//       <Dialog 
//         open={previewOpen} 
//         onClose={handleClosePreview} 
//         maxWidth="lg" 
//         fullWidth
//         scroll="paper"
//         PaperProps={{
//           sx: {
//             borderRadius: 2,
//             background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
//           }
//         }}
//       >
//         <DialogTitle sx={{ 
//           display: 'flex', 
//           justifyContent: 'space-between', 
//           alignItems: 'center', 
//           pb: 2,
//           pt: 3,
//           px: 3,
//           background: 'white',
//           borderBottom: '1px solid',
//           borderColor: 'divider'
//         }}>
//           <Typography variant="h5" fontWeight="800" color="primary.main">
//             {currentTab === 2 ? "AI Analysis Report" : "Candidate Profile"}
//           </Typography>
//           <IconButton 
//             onClick={handleClosePreview} 
//             size="small"
//             sx={{
//               border: '1px solid',
//               borderColor: 'divider',
//               '&:hover': { backgroundColor: 'grey.50' }
//             }}
//           >
//             <Close />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent sx={{ p: 0 }}>
//           {selectedResume && (
//             <Box sx={{ p: 3 }}>
//               <Grid container spacing={3}>
//                 {/* Left Column: Candidate Profile Card */}
//                 <Grid item xs={12} md={4}>
//                   <Card sx={{ 
//                     p: 3, 
//                     height: 'fit-content',
//                     position: 'sticky',
//                     top: 20,
//                     boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//                     border: '1px solid',
//                     borderColor: 'divider'
//                   }}>
//                     {/* Profile Header */}
//                     <Box sx={{ textAlign: 'center', mb: 3 }}>
//                       <Avatar
//                         sx={{
//                           bgcolor: 'primary.main',
//                           width: 100,
//                           height: 100,
//                           fontSize: '2rem',
//                           fontWeight: '700',
//                           mx: 'auto',
//                           mb: 2,
//                           boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
//                         }}
//                       >
//                         {getInitials(selectedResume.name)}
//                       </Avatar>
//                       <Typography variant="h6" fontWeight="800" gutterBottom>
//                         {selectedResume.name}
//                       </Typography>
//                       <Chip 
//                         label={selectedResume.experience} 
//                         color="primary" 
//                         variant="outlined"
//                         size="small"
//                         sx={{ fontWeight: 600 }}
//                       />
//                     </Box>

//                     {/* Contact Information */}
//                     <Box sx={{ mb: 3 }}>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                         <Box component="span" sx={{ 
//                           width: 4, 
//                           height: 4, 
//                           bgcolor: 'primary.main', 
//                           borderRadius: '50%', 
//                           mr: 1 
//                         }} />
//                         Contact Information
//                       </Typography>
//                       <Stack spacing={1.5}>
//                         <Box sx={{ display: 'flex', alignItems: 'center', p: 1.5, borderRadius: 1, bgcolor: 'grey.50' }}>
//                           <Email sx={{ fontSize: 18, mr: 1.5, color: 'primary.main' }} />
//                           <Typography variant="body2" fontWeight="500">
//                             {selectedResume.email}
//                           </Typography>
//                         </Box>
//                         <Box sx={{ display: 'flex', alignItems: 'center', p: 1.5, borderRadius: 1, bgcolor: 'grey.50' }}>
//                           <Phone sx={{ fontSize: 18, mr: 1.5, color: 'primary.main' }} />
//                           <Typography variant="body2" fontWeight="500">
//                             {selectedResume.phone}
//                           </Typography>
//                         </Box>
//                         <Box sx={{ display: 'flex', alignItems: 'center', p: 1.5, borderRadius: 1, bgcolor: 'grey.50' }}>
//                           <LocationOn sx={{ fontSize: 18, mr: 1.5, color: 'primary.main' }} />
//                           <Typography variant="body2" fontWeight="500">
//                             {selectedResume.location}
//                           </Typography>
//                         </Box>
//                       </Stack>
//                     </Box>

//                     {/* Education */}
//                     <Box sx={{ mb: 3 }}>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                         <Box component="span" sx={{ 
//                           width: 4, 
//                           height: 4, 
//                           bgcolor: 'primary.main', 
//                           borderRadius: '50%', 
//                           mr: 1 
//                         }} />
//                         Education
//                       </Typography>
//                       <Card variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
//                         <Typography variant="body2" fontWeight="500">
//                           {selectedResume.education}
//                         </Typography>
//                       </Card>
//                     </Box>

//                     {/* Applied Position */}
//                     <Box sx={{ mb: 3 }}>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                         <Box component="span" sx={{ 
//                           width: 4, 
//                           height: 4, 
//                           bgcolor: 'primary.main', 
//                           borderRadius: '50%', 
//                           mr: 1 
//                         }} />
//                         Applied Position
//                       </Typography>
//                       <Card variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
//                         <Typography variant="body2" fontWeight="600" gutterBottom>
//                           {selectedResume.jobTitle}
//                         </Typography>
//                         <Typography variant="caption" color="text.secondary" fontWeight="500">
//                           {selectedResume.jobId} • {selectedResume.department}
//                         </Typography>
//                       </Card>
//                     </Box>

//                     {/* AI Score Card */}
//                     {currentTab === 2 && selectedResume.score && (
//                       <Box sx={{ 
//                         p: 2.5, 
//                         background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//                         borderRadius: 2,
//                         color: 'white',
//                         textAlign: 'center'
//                       }}>
//                         <Typography variant="subtitle1" fontWeight="700" gutterBottom>
//                           AI Analysis Score
//                         </Typography>
//                         <Box sx={{ textAlign: 'center', mb: 2 }}>
//                           <Typography variant="h2" fontWeight="800" sx={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
//                             {selectedResume.score}
//                           </Typography>
//                           <Typography variant="body2" sx={{ opacity: 0.9 }}>
//                             Overall Score /100
//                           </Typography>
//                         </Box>
//                         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                           <Box>
//                             <Typography variant="body2" fontWeight="600">
//                               Match
//                             </Typography>
//                             <Typography variant="body1" fontWeight="700">
//                               {selectedResume.matchPercentage}%
//                             </Typography>
//                           </Box>
//                           <Box>
//                             <Typography variant="body2" fontWeight="600">
//                               Rank
//                             </Typography>
//                             <Chip
//                               label={`#${selectedResume.rank}`}
//                               color="primary"
//                               size="small"
//                               sx={{ 
//                                 fontWeight: 800,
//                                 bgcolor: 'white',
//                                 color: 'primary.main'
//                               }}
//                             />
//                           </Box>
//                         </Box>
//                       </Box>
//                     )}
//                   </Card>
//                 </Grid>

//                 {/* Right Column: Professional Details */}
//                 <Grid item xs={12} md={8}>
//                   <Stack spacing={3}>
//                     {/* Main Content Card */}
//                     <Card sx={{ 
//                       p: 3,
//                       boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//                       border: '1px solid',
//                       borderColor: 'divider'
//                     }}>
//                       <Stack spacing={3}>
//                         {/* Professional Summary */}
//                         {selectedResume.summary && (
//                           <Box>
//                             <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ 
//                               display: 'flex', 
//                               alignItems: 'center',
//                               color: 'primary.main'
//                             }}>
//                               <Description sx={{ fontSize: 20, mr: 1 }} />
//                               Professional Summary
//                             </Typography>
//                             <Card variant="outlined" sx={{ p: 2.5, bgcolor: 'grey.50' }}>
//                               <Typography variant="body1" lineHeight={1.6}>
//                                 {selectedResume.summary}
//                               </Typography>
//                             </Card>
//                           </Box>
//                         )}

//                         {/* Work Experience */}
//                         {selectedResume.experienceDetails && (
//                           <Box>
//                             <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ 
//                               display: 'flex', 
//                               alignItems: 'center',
//                               color: 'primary.main'
//                             }}>
//                               <Work sx={{ fontSize: 20, mr: 1 }} />
//                               Work Experience
//                             </Typography>
//                             <Stack spacing={2.5}>
//                               {selectedResume.experienceDetails.map((exp, index) => (
//                                 <Card key={index} variant="outlined" sx={{ p: 2.5 }}>
//                                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
//                                     <Typography variant="body1" fontWeight="700">
//                                       {exp}
//                                     </Typography>
//                                   </Box>
//                                 </Card>
//                               ))}
//                             </Stack>
//                           </Box>
//                         )}

//                         {/* Key Achievements */}
//                         {selectedResume.achievements && (
//                           <Box>
//                             <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ 
//                               display: 'flex', 
//                               alignItems: 'center',
//                               color: 'primary.main'
//                             }}>
//                               <EmojiEvents sx={{ fontSize: 20, mr: 1 }} />
//                               Key Achievements
//                             </Typography>
//                             <Card variant="outlined" sx={{ p: 2.5, bgcolor: 'grey.50' }}>
//                               <Stack spacing={1.5}>
//                                 {selectedResume.achievements.map((achievement, index) => (
//                                   <Box key={index} sx={{ display: 'flex', alignItems: 'flex-start' }}>
//                                     <Box sx={{ 
//                                       width: 6, 
//                                       height: 6, 
//                                       bgcolor: 'primary.main', 
//                                       borderRadius: '50%', 
//                                       mt: 0.75, 
//                                       mr: 2,
//                                       flexShrink: 0
//                                     }} />
//                                     <Typography variant="body2" fontWeight="500">
//                                       {achievement}
//                                     </Typography>
//                                   </Box>
//                                 ))}
//                               </Stack>
//                             </Card>
//                           </Box>
//                         )}

//                         {/* Skills & Technologies */}
//                         {selectedResume.skills && (
//                           <Box>
//                             <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ 
//                               display: 'flex', 
//                               alignItems: 'center',
//                               color: 'primary.main'
//                             }}>
//                               <Code sx={{ fontSize: 20, mr: 1 }} />
//                               Skills & Technologies
//                             </Typography>
//                             <Card variant="outlined" sx={{ p: 2.5, bgcolor: 'grey.50' }}>
//                               <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                                 {selectedResume.skills.map((skill, index) => (
//                                   <Chip 
//                                     key={index} 
//                                     label={skill} 
//                                     color="primary" 
//                                     size="medium"
//                                     sx={{ 
//                                       fontWeight: 600,
//                                       '&:hover': { transform: 'translateY(-1px)' }
//                                     }}
//                                   />
//                                 ))}
//                               </Box>
//                             </Card>
//                           </Box>
//                         )}
//                       </Stack>
//                     </Card>

//                     {/* AI Analysis Section - Only for Ranked List */}
//                     {currentTab === 2 && selectedResume.aiAnalysis && (
//                       <Card sx={{ 
//                         p: 3,
//                         boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//                         border: '1px solid',
//                         borderColor: 'divider'
//                       }}>
//                         <Typography variant="h6" fontWeight="800" gutterBottom color="primary.main">
//                           🤖 AI Analysis Report
//                         </Typography>
                        
//                         {/* AI Recommendation */}
//                         <Box sx={{ mb: 3 }}>
//                           <Card sx={{ 
//                             p: 2.5, 
//                             bgcolor: 'success.light', 
//                             border: 'none',
//                             boxShadow: '0 2px 8px rgba(76, 175, 80, 0.2)'
//                           }}>
//                             <Typography variant="subtitle1" fontWeight="700" gutterBottom>
//                               🎯 AI Recommendation
//                             </Typography>
//                             <Typography variant="body1" fontWeight="600" sx={{ mb: 1 }}>
//                               {selectedResume.aiAnalysis.recommendation}
//                             </Typography>
//                             <Typography variant="body2">
//                               {selectedResume.aiAnalysis.notes}
//                             </Typography>
//                           </Card>
//                         </Box>

//                         <Grid container spacing={3}>
//                           {/* Strengths */}
//                           <Grid item xs={12} md={6}>
//                             <Box>
//                               <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                                 <TrendingUp sx={{ fontSize: 20, mr: 1, color: 'success.main' }} />
//                                 Key Strengths
//                               </Typography>
//                               <Card variant="outlined" sx={{ p: 2.5 }}>
//                                 <Stack spacing={1}>
//                                   {selectedResume.aiAnalysis.strengths.map((strength, index) => (
//                                     <Box key={index} sx={{ display: 'flex', alignItems: 'center' }}>
//                                       <CheckCircle sx={{ fontSize: 18, mr: 1.5, color: 'success.main' }} />
//                                       <Typography variant="body2" fontWeight="500">
//                                         {strength}
//                                       </Typography>
//                                     </Box>
//                                   ))}
//                                 </Stack>
//                               </Card>
//                             </Box>
//                           </Grid>

//                           {/* Areas for Improvement */}
//                           <Grid item xs={12} md={6}>
//                             <Box>
//                               <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                                 <Build sx={{ fontSize: 20, mr: 1, color: 'warning.main' }} />
//                                 Areas for Improvement
//                               </Typography>
//                               <Card variant="outlined" sx={{ p: 2.5 }}>
//                                 <Stack spacing={1}>
//                                   {selectedResume.aiAnalysis.improvements.map((improvement, index) => (
//                                     <Box key={index} sx={{ display: 'flex', alignItems: 'center' }}>
//                                       <Warning sx={{ fontSize: 18, mr: 1.5, color: 'warning.main' }} />
//                                       <Typography variant="body2" fontWeight="500">
//                                         {improvement}
//                                       </Typography>
//                                     </Box>
//                                   ))}
//                                 </Stack>
//                               </Card>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Card>
//                     )}

//                     {/* Resume Document */}
//                     <Card sx={{ 
//                       p: 3,
//                       boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//                       border: '1px solid',
//                       borderColor: 'divider'
//                     }}>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                         <PictureAsPdf sx={{ fontSize: 20, mr: 1, color: 'error.main' }} />
//                         Resume Document
//                       </Typography>
//                       <Card variant="outlined" sx={{ p: 2.5 }}>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                           <Avatar sx={{ bgcolor: 'error.main', width: 48, height: 48 }}>
//                             <PictureAsPdf />
//                           </Avatar>
//                           <Box sx={{ flexGrow: 1 }}>
//                             <Typography variant="body1" fontWeight="700">
//                               {selectedResume.resume}
//                             </Typography>
//                             <Typography variant="caption" color="text.secondary" fontWeight="500">
//                               Applied on {new Date(selectedResume.appliedDate).toLocaleDateString('en-US', { 
//                                 year: 'numeric', 
//                                 month: 'long', 
//                                 day: 'numeric' 
//                               })}
//                             </Typography>
//                           </Box>
//                           <Button 
//                             variant="contained" 
//                             size="medium"
//                             startIcon={<Download />}
//                             sx={{ 
//                               fontWeight: 600,
//                               px: 3
//                             }}
//                           >
//                             Download
//                           </Button>
//                         </Box>
//                       </Card>
//                     </Card>
//                   </Stack>
//                 </Grid>
//               </Grid>
//             </Box>
//           )}
//         </DialogContent>
        
//         <DialogActions sx={{ 
//           p: 3, 
//           pt: 2, 
//           background: 'white',
//           borderTop: '1px solid',
//           borderColor: 'divider'
//         }}>
//           <Button 
//             onClick={handleClosePreview}
//             variant="outlined"
//             sx={{ 
//               fontWeight: 600,
//               px: 3
//             }}
//           >
//             Close
//           </Button>
//           <Button 
//             variant="contained"
//             onClick={() => {
//               handleStatusChange(selectedResume.applicantToken, "Selected");
//               handleClosePreview();
//             }}
//             sx={{ 
//               fontWeight: 600,
//               px: 4,
//               boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
//             }}
//           >
//             Select Candidate
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* History View Dialog */}
//       <Dialog 
//         open={historyViewOpen} 
//         onClose={handleCloseHistoryView} 
//         maxWidth="md" 
//         fullWidth
//       >
//         <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           <Typography variant="h6" fontWeight="700">
//             Analysis Session Details
//           </Typography>
//           <IconButton onClick={handleCloseHistoryView}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent>
//           {selectedHistory && (
//             <Box>
//               <Box sx={{ mb: 3 }}>
//                 <Typography variant="h5" fontWeight="700" gutterBottom>
//                   {selectedHistory.jobTitle}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   {selectedHistory.jobId} • {selectedHistory.department}
//                 </Typography>
//               </Box>

//               <Grid container spacing={3}>
//                 <Grid item xs={12} sm={6}>
//                   <Card sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
//                     <Typography variant="h3" fontWeight="700" color="primary">
//                       {selectedHistory.resumesProcessed}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Resumes Processed
//                     </Typography>
//                   </Card>
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                   <Card sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
//                     <Typography variant="h3" fontWeight="700" color="primary">
//                       {selectedHistory.avgScore}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Average Score
//                     </Typography>
//                   </Card>
//                 </Grid>
//               </Grid>

//               <Box sx={{ mt: 3 }}>
//                 <Typography variant="h6" fontWeight="700" gutterBottom>
//                   Session Information
//                 </Typography>
//                 <Card variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
//                   <Grid container spacing={2}>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Date Processed
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedHistory.date}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Processing Time
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedHistory.processingTime}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Top Candidate
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedHistory.topCandidate}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Status
//                       </Typography>
//                       <Chip 
//                         label={selectedHistory.status} 
//                         color="success"
//                         size="small"
//                         sx={{ fontWeight: 500 }}
//                       />
//                     </Grid>
//                   </Grid>
//                 </Card>
//               </Box>

//               <Box sx={{ mt: 3 }}>
//                 <Typography variant="h6" fontWeight="700" gutterBottom>
//                   Evaluation Criteria
//                 </Typography>
//                 <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                   {selectedHistory.criteria.map((criterion, index) => (
//                     <Chip 
//                       key={index}
//                       label={criterion}
//                       variant="outlined"
//                       color="primary"
//                       sx={{ fontWeight: 500 }}
//                     />
//                   ))}
//                 </Box>
//               </Box>
//             </Box>
//           )}
//         </DialogContent>
        
//         <DialogActions>
//           <Button onClick={handleCloseHistoryView}>
//             Close
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* AI Sort Modal */}
//       <Dialog
//         open={aiSortModalOpen}
//         onClose={() => setAiSortModalOpen(false)}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle>
//           <Typography variant="h6" fontWeight="700">
//             Confirm AI Analysis
//           </Typography>
//         </DialogTitle>
//         <DialogContent>
//           <Typography variant="body1" sx={{ mb: 2 }}>
//             Process {selectedResumes.length + uploadedFiles.length} items with AI?
//           </Typography>
//           <Typography variant="body2" color="text.secondary">
//             This will analyze resumes and generate ranked candidate list based on job requirements.
//           </Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setAiSortModalOpen(false)}>
//             Cancel
//           </Button>
//           <Button 
//             variant="contained" 
//             onClick={processAISort}
//           >
//             Start Analysis
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar */}
//       <Snackbar 
//         open={snackbar.open} 
//         autoHideDuration={4000} 
//         onClose={handleCloseSnackbar}
//       >
//         <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>

//       {/* Loading Overlay */}
//       {loading && (
//         <Box sx={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0,0,0,0.5)',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           zIndex: 9999
//         }}>
//           <Card sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
//             <CircularProgress sx={{ mb: 2 }} />
//             <Typography variant="h6">
//               Processing...
//             </Typography>
//           </Card>
//         </Box>
//       )}
//     </Container>
//   );
// };

// export default ResumeParser;


// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   Container,
//   Card,
//   Grid,
//   Typography,
//   Avatar,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   TextField,
//   InputAdornment,
//   Chip,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   TablePagination,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   Checkbox,
//   alpha,
//   useTheme,
//   Tabs,
//   Tab,
//   Divider,
//   LinearProgress,
//   Stack
// } from "@mui/material";
// import { Build, Warning, Description, EmojiEvents } from '@mui/icons-material';

// import {
//   Work,
//   History,
//   AutoAwesome,
//   Email,
//   Phone,
//   Visibility,
//   CheckCircle,
//   Cancel,
//   Download,
//   Search,
//   Person,
//   LocationOn,
//   CloudUpload,
//   PictureAsPdf,
//   Close,
//   FormatListNumbered,
//   Star,
//   Business,
//   CalendarToday,
//   FilterList,
//   Code,
//   Psychology,
//   School,
//   Groups,
//   FolderOpen,
//   TrendingUp,
//   ExpandMore
// } from "@mui/icons-material";

// // Import the API service function
// import { uploadResumes } from '../../services/job'; // Update the path to your service file

// const ResumeParser = () => {
//   const theme = useTheme();
  
//   const [currentTab, setCurrentTab] = useState(0);
//   const [selectedDepartment, setSelectedDepartment] = useState("");
//   const [selectedJob, setSelectedJob] = useState("");
//   const [selectedResumes, setSelectedResumes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [selectedResume, setSelectedResume] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [scoreFilter, setScoreFilter] = useState("all");
//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
//   const [aiSortModalOpen, setAiSortModalOpen] = useState(false);
//   const [dragActive, setDragActive] = useState(false);
//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [historyViewOpen, setHistoryViewOpen] = useState(false);
//   const [selectedHistory, setSelectedHistory] = useState(null);
//   const [jobDescription, setJobDescription] = useState("");
//   const [apiResults, setApiResults] = useState([]);

//   // Departments Data
//   const [departments] = useState([
//     { id: "DEPT-ENG", name: "Engineering", icon: <Code />, color: "#4361ee" },
//     { id: "DEPT-DESIGN", name: "Design", icon: <Psychology />, color: "#7209b7" },
//     { id: "DEPT-MKT", name: "Marketing", icon: <Groups />, color: "#f72585" },
//     { id: "DEPT-SALES", name: "Sales", icon: <Business />, color: "#4cc9f0" },
//     { id: "DEPT-HR", name: "Human Resources", icon: <Person />, color: "#4895ef" }
//   ]);

//   // Jobs Data - Organized by department
//   const [jobs] = useState([
//     { 
//       id: "JOB-001", 
//       title: "Frontend Developer", 
//       department: "Engineering", 
//       departmentId: "DEPT-ENG",
//       applicantsCount: 24, 
//       status: "Active",
//       description: "React, JavaScript, TypeScript",
//       requirements: "5+ years experience with modern frontend frameworks",
//       location: "San Francisco, CA",
//       type: "Full-time",
//       postedDate: "2024-01-15"
//     },
//     { 
//       id: "JOB-002", 
//       title: "Backend Developer", 
//       department: "Engineering", 
//       departmentId: "DEPT-ENG",
//       applicantsCount: 18, 
//       status: "Active",
//       description: "Node.js, Python, MongoDB, AWS",
//       requirements: "4+ years experience with backend technologies",
//       location: "Remote",
//       type: "Full-time",
//       postedDate: "2024-01-10"
//     },
//     { 
//       id: "JOB-003", 
//       title: "UX Designer", 
//       department: "Design", 
//       departmentId: "DEPT-DESIGN",
//       applicantsCount: 12, 
//       status: "Active",
//       description: "Figma, User Research, Prototyping",
//       requirements: "3+ years experience in UX design",
//       location: "New York, NY",
//       type: "Full-time",
//       postedDate: "2024-01-12"
//     },
//     { 
//       id: "JOB-004", 
//       title: "Digital Marketing Specialist", 
//       department: "Marketing", 
//       departmentId: "DEPT-MKT",
//       applicantsCount: 8, 
//       status: "Active",
//       description: "SEO, Social Media, Content Marketing",
//       requirements: "2+ years experience in digital marketing",
//       location: "Chicago, IL",
//       type: "Full-time",
//       postedDate: "2024-01-08"
//     }
//   ]);

//   // Resumes Data - Sorted by score in descending order
//   const [resumes] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Davis", 
//       email: "john.davis@example.com", 
//       phone: "+1 (555) 123-4567",
//       resume: "john_davis_resume.pdf", 
//       appliedDate: "2024-01-20", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux"],
//       score: 92,
//       matchPercentage: 95,
//       rank: 1,
//       education: "BS Computer Science - MIT",
//       summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications. Strong expertise in React ecosystem and modern JavaScript.",
//       experienceDetails: [
//         "Senior Frontend Engineer at TechCorp (2020-Present)",
//         "Frontend Developer at StartupInc (2018-2020)"
//       ],
//       achievements: [
//         "Led team that improved application performance by 40%",
//         "Implemented design system used by 50+ developers"
//       ]
//     },
//     { 
//       id: 2, 
//       applicantToken: "APP002", 
//       name: "Sarah Chen", 
//       email: "sarah.chen@example.com", 
//       phone: "+1 (555) 987-6543",
//       resume: "sarah_chen_resume.docx", 
//       appliedDate: "2024-01-19", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "3 years", 
//       location: "San Francisco, CA", 
//       skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX", "Jest"],
//       score: 85,
//       matchPercentage: 88,
//       rank: 2,
//       education: "BS Design & Computer Science - Stanford University",
//       summary: "Creative frontend developer passionate about user experience and modern web technologies. Strong design background with technical implementation skills.",
//       experienceDetails: [
//         "Frontend Developer at DesignTech (2021-Present)",
//         "UI Developer at CreativeLab (2019-2021)"
//       ],
//       achievements: [
//         "Redesigned user interface increasing user engagement by 25%",
//         "Developed component library adopted across multiple projects"
//       ]
//     },
//     { 
//       id: 3, 
//       applicantToken: "APP003", 
//       name: "Mike Rodriguez", 
//       email: "mike.rodriguez@example.com", 
//       phone: "+1 (555) 456-7890",
//       resume: "mike_rodriguez_resume.pdf", 
//       appliedDate: "2024-01-18", 
//       status: "Selected", 
//       jobId: "JOB-002", 
//       jobTitle: "Backend Developer", 
//       department: "Engineering",
//       experience: "4 years", 
//       location: "Austin, TX", 
//       skills: ["Node.js", "Python", "MongoDB", "AWS", "Docker", "Redis"],
//       score: 78,
//       matchPercentage: 82,
//       rank: 1,
//       education: "MS Computer Science - University of Texas at Austin",
//       summary: "Backend engineer specializing in distributed systems and cloud infrastructure. Experience building scalable APIs and microservices architecture.",
//       experienceDetails: [
//         "Backend Engineer at CloudSystems (2020-Present)",
//         "Software Developer at DataTech (2018-2020)"
//       ],
//       achievements: [
//         "Designed system handling 1M+ daily requests",
//         "Reduced API response time by 60% through optimization"
//       ]
//     }
//   ]);

//   // Ranking List Data - Sorted by score in descending order with detailed AI analysis
//   const [rankingList, setRankingList] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Davis", 
//       email: "john.davis@example.com", 
//       phone: "+1 (555) 123-4567",
//       resume: "john_davis_resume.pdf", 
//       appliedDate: "2024-01-20", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux"],
//       score: 92,
//       matchPercentage: 95,
//       rank: 1,
//       education: "BS Computer Science - MIT",
//       summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications. Strong expertise in React ecosystem and modern JavaScript.",
//       experienceDetails: [
//         "Senior Frontend Engineer at TechCorp (2020-Present)",
//         "Frontend Developer at StartupInc (2018-2020)"
//       ],
//       achievements: [
//         "Led team that improved application performance by 40%",
//         "Implemented design system used by 50+ developers"
//       ],
//       aiAnalysis: {
//         technicalSkills: 90,
//         experience: 95,
//         education: 88,
//         culturalFit: 82,
//         communication: 85,
//         problemSolving: 92,
//         leadership: 88,
//         strengths: ["React Expertise", "Performance Optimization", "Team Leadership", "Architecture Design"],
//         improvements: ["Limited testing experience", "Could improve documentation skills"],
//         notes: "Strong candidate with excellent React skills and leadership experience. Well-suited for senior positions. Shows great potential for technical leadership roles.",
//         recommendation: "Highly Recommended for Interview"
//       }
//     },
//     { 
//       id: 2, 
//       applicantToken: "APP002", 
//       name: "Sarah Chen", 
//       email: "sarah.chen@example.com", 
//       phone: "+1 (555) 987-6543",
//       resume: "sarah_chen_resume.docx", 
//       appliedDate: "2024-01-19", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "3 years", 
//       location: "San Francisco, CA", 
//       skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX", "Jest"],
//       score: 85,
//       matchPercentage: 88,
//       rank: 2,
//       education: "BS Design & Computer Science - Stanford University",
//       summary: "Creative frontend developer passionate about user experience and modern web technologies. Strong design background with technical implementation skills.",
//       experienceDetails: [
//         "Frontend Developer at DesignTech (2021-Present)",
//         "UI Developer at CreativeLab (2019-2021)"
//       ],
//       achievements: [
//         "Redesigned user interface increasing user engagement by 25%",
//         "Developed component library adopted across multiple projects"
//       ],
//       aiAnalysis: {
//         technicalSkills: 85,
//         experience: 75,
//         education: 92,
//         culturalFit: 88,
//         communication: 90,
//         problemSolving: 82,
//         leadership: 78,
//         strengths: ["UI/UX Focus", "Clean Code", "Collaboration Skills", "Design Thinking"],
//         improvements: ["Limited TypeScript experience", "Less enterprise experience", "Needs more leadership exposure"],
//         notes: "Great design sense and collaboration skills. Excellent communicator with strong user empathy. Would benefit from TypeScript training.",
//         recommendation: "Recommended for Interview"
//       }
//     },
//     { 
//       id: 4, 
//       applicantToken: "APP004", 
//       name: "Emily Watson", 
//       email: "emily.watson@example.com", 
//       phone: "+1 (555) 234-5678",
//       resume: "emily_watson_resume.pdf", 
//       appliedDate: "2024-01-21", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "2 years", 
//       location: "Chicago, IL", 
//       skills: ["React", "JavaScript", "CSS3", "Bootstrap", "REST APIs"],
//       score: 72,
//       matchPercentage: 75,
//       rank: 3,
//       education: "BS Software Engineering - UIUC",
//       summary: "Junior frontend developer eager to learn and contribute to innovative projects. Strong foundation in modern web technologies.",
//       experienceDetails: [
//         "Frontend Developer at WebSolutions (2022-Present)"
//       ],
//       achievements: [
//         "Implemented responsive designs for mobile applications",
//         "Collaborated on agile team delivering features on schedule"
//       ],
//       aiAnalysis: {
//         technicalSkills: 78,
//         experience: 65,
//         education: 85,
//         culturalFit: 82,
//         communication: 80,
//         problemSolving: 75,
//         leadership: 68,
//         strengths: ["Quick Learner", "Team Player", "Attention to Detail", "Adaptability"],
//         improvements: ["Limited experience with state management", "Needs more complex project exposure", "Could improve testing skills"],
//         notes: "Promising junior candidate with good foundation. Shows strong learning ability and team collaboration skills.",
//         recommendation: "Consider for Junior Role"
//       }
//     }
//   ].sort((a, b) => b.score - a.score).map((resume, index) => ({
//     ...resume,
//     rank: index + 1
//   })));

//   // AI Sort History - All history
//   const [aiSortHistory] = useState([
//     { 
//       id: 1, 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       date: "2024-01-22", 
//       resumesProcessed: 8, 
//       status: "Completed",
//       topCandidate: "Sarah Chen",
//       avgScore: 76,
//       processingTime: "2 minutes 34 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     },
//     { 
//       id: 2, 
//       jobId: "JOB-002", 
//       jobTitle: "Backend Developer", 
//       department: "Engineering",
//       date: "2024-01-21", 
//       resumesProcessed: 6, 
//       status: "Completed",
//       topCandidate: "Mike Rodriguez",
//       avgScore: 82,
//       processingTime: "1 minute 58 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     },
//     { 
//       id: 3, 
//       jobId: "JOB-003", 
//       jobTitle: "UX Designer", 
//       department: "Design",
//       date: "2024-01-20", 
//       resumesProcessed: 5, 
//       status: "Completed",
//       topCandidate: "Emily Watson",
//       avgScore: 79,
//       processingTime: "2 minutes 12 seconds",
//       criteria: ["Design Skills", "Experience", "Education", "Portfolio Quality"]
//     },
//     { 
//       id: 4, 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       date: "2024-01-18", 
//       resumesProcessed: 7, 
//       status: "Completed",
//       topCandidate: "John Davis",
//       avgScore: 81,
//       processingTime: "2 minutes 45 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     }
//   ]);

//   // Helper function to map API response to UI format
//   const mapApiResponseToResume = (apiResult) => {
//     const parsedData = apiResult.data;
//     const scoring = apiResult.scoring;
    
//     return {
//       id: Math.random().toString(36).substr(2, 9),
//       applicantToken: `APP-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
//       name: parsedData.name || "Unknown Candidate",
//       email: parsedData.email || "No email provided",
//       phone: parsedData.phone || "No phone provided",
//       resume: apiResult.file_name || "resume.pdf",
//       appliedDate: new Date().toISOString().split('T')[0],
//       status: "Pending",
//       jobId: selectedJob,
//       jobTitle: selectedJobData?.title || "Unknown Position",
//       department: selectedDepartmentData?.name || "Unknown Department",
//       experience: `${parsedData.experience_years || 0} years`,
//       location: "Unknown Location",
//       skills: parsedData.skills || [],
//       score: scoring.score || 0,
//       matchPercentage: Math.round((scoring.score || 0) * 100 / 100),
//       rank: scoring.rank || 1,
//       education: parsedData.education && parsedData.education.length > 0 
//         ? `${parsedData.education[0].degree} in ${parsedData.education[0].field} - ${parsedData.education[0].institution}`
//         : "No education information",
//       summary: parsedData.summary || "No summary available",
//       experienceDetails: [],
//       achievements: [],
//       aiAnalysis: {
//         technicalSkills: scoring.score || 0,
//         experience: parsedData.experience_years ? Math.min(100, parsedData.experience_years * 20) : 0,
//         education: parsedData.education && parsedData.education.length > 0 ? 85 : 0,
//         culturalFit: 75,
//         communication: 80,
//         problemSolving: 70,
//         leadership: 65,
//         strengths: scoring.strengths || [],
//         improvements: scoring.improvement_areas || [],
//         notes: "AI analysis based on resume parsing",
//         recommendation: scoring.score >= 80 ? "Recommended for Interview" : 
//                        scoring.score >= 60 ? "Consider for Role" : "Not Recommended"
//       },
//       rawApiData: apiResult // Store raw API data for reference
//     };
//   };

//   // Handlers
//   const handleTabChange = (event, newValue) => {
//     setCurrentTab(newValue);
//   };

//   const handleDepartmentSelect = (e) => {
//     setSelectedDepartment(e.target.value);
//     setSelectedJob("");
//     setSelectedResumes([]);
//     setPage(0);
//   };

//   const handleJobSelect = (e) => {
//     setSelectedJob(e.target.value);
//     setSelectedResumes([]);
//     setPage(0);
//   };

//   const handleResumeSelect = (token) => {
//     setSelectedResumes(prev => 
//       prev.includes(token) ? prev.filter(t => t !== token) : [...prev, token]
//     );
//   };

//   const handleSelectAll = () => {
//     const currentPageTokens = displayedResumes.map(r => r.applicantToken);
//     if (selectedResumes.length === currentPageTokens.length) {
//       setSelectedResumes([]);
//     } else {
//       setSelectedResumes(currentPageTokens);
//     }
//   };

//   const handleChangePage = (event, newPage) => setPage(newPage);
  
//   const handleChangeRowsPerPage = (event) => { 
//     setRowsPerPage(parseInt(event.target.value, 10)); 
//     setPage(0); 
//   };

//   const showSnackbar = (msg, sev) => setSnackbar({ open: true, message: msg, severity: sev });
//   const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

//   const getFilteredResumes = () => {
//     if (!selectedJob) return [];
//     let filtered = resumes.filter(r => r.jobId === selectedJob);
    
//     if (searchTerm) {
//       filtered = filtered.filter(r => 
//         r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//         r.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         r.applicantToken.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
    
//     if (statusFilter !== "all") {
//       filtered = filtered.filter(r => r.status === statusFilter);
//     }
    
//     return filtered.sort((a, b) => b.score - a.score);
//   };

//   const getFilteredRankingList = () => {
//     // Combine both mock data and API results for ranking list
//     const allRankings = [...rankingList, ...apiResults];
//     let filtered = [...allRankings];
    
//     if (scoreFilter !== "all") {
//       switch(scoreFilter) {
//         case "excellent":
//           filtered = filtered.filter(r => r.score >= 90);
//           break;
//         case "good":
//           filtered = filtered.filter(r => r.score >= 80 && r.score < 90);
//           break;
//         case "average":
//           filtered = filtered.filter(r => r.score >= 70 && r.score < 80);
//           break;
//         case "poor":
//           filtered = filtered.filter(r => r.score < 70);
//           break;
//         default:
//           break;
//       }
//     }
    
//     return filtered.sort((a, b) => b.score - a.score).map((resume, index) => ({
//       ...resume,
//       rank: index + 1
//     }));
//   };

//   const displayedResumes = getFilteredResumes().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );

//   const displayedRankingList = getFilteredRankingList().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );
  
//   const selectedJobData = jobs.find(job => job.id === selectedJob);
//   const selectedDepartmentData = departments.find(dept => dept.id === selectedDepartment);
  
//   const statusCounts = {
//     all: resumes.filter(r => r.jobId === selectedJob).length,
//     Pending: resumes.filter(r => r.jobId === selectedJob && r.status === "Pending").length,
//     Selected: resumes.filter(r => r.jobId === selectedJob && r.status === "Selected").length,
//     Rejected: resumes.filter(r => r.jobId === selectedJob && r.status === "Rejected").length
//   };

//   const handlePreview = (resume) => { 
//     setSelectedResume(resume); 
//     setPreviewOpen(true); 
//   };
  
//   const handleClosePreview = () => { 
//     setPreviewOpen(false); 
//     setSelectedResume(null); 
//   };

//   const handleHistoryView = (history) => {
//     setSelectedHistory(history);
//     setHistoryViewOpen(true);
//   };

//   const handleCloseHistoryView = () => {
//     setHistoryViewOpen(false);
//     setSelectedHistory(null);
//   };
  
//   const getStatusColor = (status) => ({ 
//     Selected: "success", 
//     Rejected: "error", 
//     Pending: "warning" 
//   }[status] || "default");

//   const getInitials = (name) => {
//     return name.split(' ').map(n => n[0]).join('').toUpperCase();
//   };

//   const handleStatusChange = (applicantToken, newStatus) => {
//     showSnackbar(`Status updated to ${newStatus}`, "success");
//   };

//   const handleDownloadResumes = () => {
//     if (selectedResumes.length === 0) {
//       showSnackbar("Please select resumes first", "warning");
//       return;
//     }
    
//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       showSnackbar(`Downloaded ${selectedResumes.length} resumes`, "success");
//       setCurrentTab(1);
//     }, 1500);
//   };

//   const handleSortWithAI = () => {
//     if (selectedResumes.length === 0 && uploadedFiles.length === 0) {
//       showSnackbar("Please select resumes or upload files", "warning");
//       return;
//     }
//     if (!jobDescription.trim()) {
//       showSnackbar("Please enter a job description", "warning");
//       return;
//     }
//     setAiSortModalOpen(true);
//   };

//   const handleDrag = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true);
//     } else if (e.type === "dragleave") {
//       setDragActive(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);

//     if (e.dataTransfer.files && e.dataTransfer.files[0]) {
//       const files = Array.from(e.dataTransfer.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size,
//         file: file // Store the actual file object for API call
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const handleFileUpload = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       const files = Array.from(e.target.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size,
//         file: file // Store the actual file object for API call
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const removeFile = (id) => {
//     setUploadedFiles(prev => prev.filter(file => file.id !== id));
//   };

//   // Updated processAISort function with API integration
//   const processAISort = async () => {
//     setLoading(true);
//     setAiSortModalOpen(false);
    
//     try {
//       // Prepare files for API call
//       const filesToUpload = [];
      
//       // Add uploaded files
//       uploadedFiles.forEach(uploadedFile => {
//         if (uploadedFile.file) {
//           filesToUpload.push(uploadedFile.file);
//         }
//       });
      
//       // Add selected resumes from library (you might need to convert these to File objects)
//       // For now, we'll only use uploaded files for the API call
      
//       if (filesToUpload.length === 0) {
//         showSnackbar("No valid files to process", "error");
//         setLoading(false);
//         return;
//       }

//       // Call the API
//       const result = await uploadResumes({
//         files: filesToUpload,
//         job_description: jobDescription
//       });

//       if (result && result.data && result.data.results) {
//         // Map API results to UI format
//         const mappedResults = result.data.results.map(apiResult => mapApiResponseToResume(apiResult));
        
//         // Update the ranking list with API results
//         setApiResults(mappedResults);
        
//         showSnackbar(`AI analysis completed for ${mappedResults.length} resume(s)`, "success");
//         setUploadedFiles([]);
//         setSelectedResumes([]);
//         setJobDescription("");
//         setCurrentTab(2);
        
//         console.log("API Response mapped successfully:", mappedResults);
//       } else {
//         showSnackbar("AI analysis completed but no results returned", "warning");
//       }
//     } catch (error) {
//       console.error("API Error:", error);
//       showSnackbar("Failed to process resumes: " + (error.message || "Unknown error"), "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Get jobs filtered by selected department
//   const filteredJobs = selectedDepartment 
//     ? jobs.filter(job => job.departmentId === selectedDepartment)
//     : [];

//   // Tabs configuration
//   const tabs = [
//     { label: "Resume Library", icon: <Download /> },
//     { label: "AI Processing", icon: <AutoAwesome /> },
//     { label: "Ranked List", icon: <FormatListNumbered /> },
//     { label: "History", icon: <History /> }
//   ];

//   return (
//     <Container maxWidth="xl" sx={{ py: 4 }}>
//       {/* Header */}
//       {/* <Box sx={{ mb: 4 }}>
//         <Typography variant="h4" fontWeight="700" gutterBottom color="primary">
//           AI Resume Parser
//         </Typography>
//         <Typography variant="body1" color="text.secondary">
//           Intelligent resume analysis and candidate ranking system
//         </Typography>
//       </Box> */}

//       {/* Department and Job Selection */}
//       <Card sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 2 }}>
//         <Typography variant="h6" fontWeight="600" gutterBottom color="primary" sx={{ mb: 3 }}>
//           Select Position
//         </Typography>
//         <Grid container spacing={3}>
//           <Grid item xs={12} md={6}>
//             <FormControl fullWidth size="medium">
//               <InputLabel 
//                 sx={{ 
//                   fontSize: '1rem',
//                   fontWeight: 500,
//                   color: 'text.secondary'
//                 }}
//               >
//                 Select Department
//               </InputLabel>
//               <Select 
//                 value={selectedDepartment} 
//                 label="Select Department" 
//                 onChange={handleDepartmentSelect}
//                 sx={{ 
//                   borderRadius: 2,
//                   height: '56px',
//                   '& .MuiSelect-select': {
//                     padding: '12px 14px',
//                     display: 'flex',
//                     alignItems: 'center'
//                   },
//                   '& .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'grey.300',
//                     borderWidth: '1px'
//                   },
//                   '&:hover .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'primary.main',
//                     borderWidth: '1px'
//                   },
//                   '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'primary.main',
//                     borderWidth: '2px',
//                   }
//                 }}
//                 MenuProps={{
//                   PaperProps: {
//                     sx: {
//                       borderRadius: 2,
//                       marginTop: 1,
//                       boxShadow: 3
//                     }
//                   }
//                 }}
//               >
//                 {departments.map(dept => (
//                   <MenuItem key={dept.id} value={dept.id} sx={{ py: 2 }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                       <Avatar sx={{ bgcolor: dept.color, width: 40, height: 40 }}>
//                         {dept.icon}
//                       </Avatar>
//                       <Box>
//                         <Typography fontWeight="600" fontSize="1rem">
//                           {dept.name}
//                         </Typography>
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
//               <InputLabel 
//                 sx={{ 
//                   fontSize: '1rem',
//                   fontWeight: 500,
//                   color: 'text.secondary'
//                 }}
//               >
//                 Select Job Position
//               </InputLabel>
//               <Select 
//                 value={selectedJob} 
//                 label="Select Job Position" 
//                 onChange={handleJobSelect}
//                 sx={{ 
//                   borderRadius: 2,
//                   height: '56px',
//                   '& .MuiSelect-select': {
//                     padding: '12px 14px',
//                     display: 'flex',
//                     alignItems: 'center'
//                   },
//                   '& .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'grey.300',
//                     borderWidth: '1px'
//                   },
//                   '&:hover .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'primary.main',
//                     borderWidth: '1px'
//                   },
//                   '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
//                     borderColor: 'primary.main',
//                     borderWidth: '2px',
//                   }
//                 }}
//                 MenuProps={{
//                   PaperProps: {
//                     sx: {
//                       borderRadius: 2,
//                       marginTop: 1,
//                       boxShadow: 3
//                     }
//                   }
//                 }}
//               >
//                 {filteredJobs.map(job => (
//                   <MenuItem key={job.id} value={job.id} sx={{ py: 2 }}>
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
//                       <Avatar sx={{ bgcolor: 'secondary.main', width: 44, height: 44 }}>
//                         <Work />
//                       </Avatar>
//                       <Box sx={{ flexGrow: 1 }}>
//                         <Typography fontWeight="600" fontSize="1rem">
//                           {job.title}
//                         </Typography>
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
//       </Card>

//       {selectedJob ? (
//         <>
//           {/* Selected Job Info */}
//           <Card sx={{ p: 3, mb: 3, borderRadius: 3, bgcolor: 'primary.light', boxShadow: 1 }}>
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//               <Box>
//                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
//                   <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
//                     <Work />
//                   </Avatar>
//                   <Box>
//                     <Typography variant="h5" fontWeight="700">
//                       {selectedJobData?.title}
//                     </Typography>
//                     <Typography variant="body1" color="text.secondary">
//                       {selectedJobData?.department} • {selectedJobData?.location}
//                     </Typography>
//                   </Box>
//                 </Box>
//                 <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
//                   <Chip 
//                     label={`${selectedJobData?.applicantsCount} Applicants`} 
//                     color="primary" 
//                     variant="outlined"
//                     size="small"
//                   />
//                   <Chip 
//                     label={selectedJobData?.type} 
//                     color="secondary" 
//                     variant="outlined"
//                     size="small"
//                   />
//                   <Chip 
//                     label={selectedJobData?.status} 
//                     color="success" 
//                     variant="filled"
//                     size="small"
//                   />
//                 </Box>
//               </Box>
//               <Box sx={{ textAlign: 'right' }}>
//                 <Typography variant="caption" color="text.secondary" display="block">
//                   Job ID
//                 </Typography>
//                 <Typography variant="body1" fontWeight="600">
//                   {selectedJobData?.id}
//                 </Typography>
//               </Box>
//             </Box>
//           </Card>

//           {/* Tabs */}
//           <Card sx={{ mb: 3, borderRadius: 3, boxShadow: 2 }}>
//             <Tabs 
//               value={currentTab} 
//               onChange={handleTabChange}
//               variant="fullWidth"
//               sx={{
//                 '& .MuiTab-root': {
//                   py: 2,
//                   fontSize: '0.9rem',
//                   fontWeight: 600,
//                   minHeight: '60px'
//                 }
//               }}
//             >
//               {tabs.map((tab, index) => (
//                 <Tab 
//                   key={index}
//                   icon={tab.icon}
//                   label={tab.label}
//                 />
//               ))}
//             </Tabs>
//           </Card>

//           {/* Tab Content */}
//           <Card sx={{ borderRadius: 3, boxShadow: 2, overflow: 'hidden' }}>
//             {/* Tab 1: Resume Library */}
//             {currentTab === 0 && (
//               <Box sx={{ p: 0 }}>
//                 {/* Header Section */}
//                 <Box sx={{ p: 3, pb: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                     <Box>
//                       <Typography variant="h6" fontWeight="700" gutterBottom>
//                         Resume Library
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         Manage and select resumes for AI processing
//                       </Typography>
//                     </Box>
                    
//                     <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//                       {selectedResumes.length > 0 && (
//                         <Chip 
//                           label={`${selectedResumes.length} selected`} 
//                           color="primary" 
//                           variant="outlined"
//                           size="small"
//                         />
//                       )}
//                       <Button 
//                         variant="contained"
//                         startIcon={<Download />}
//                         onClick={handleDownloadResumes}
//                         disabled={selectedResumes.length === 0}
//                         size="medium"
//                       >
//                         Download Selected
//                       </Button>
//                     </Box>
//                   </Box>

//                   {/* Filters and Search */}
//                   <Grid container spacing={2} alignItems="center">
//                     <Grid item xs={12} md={6}>
//                       <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                         <Chip 
//                           label={`All (${statusCounts.all})`}
//                           onClick={() => setStatusFilter("all")}
//                           variant={statusFilter === "all" ? "filled" : "outlined"}
//                           color="primary"
//                           size="small"
//                         />
//                         <Chip 
//                           label={`Pending (${statusCounts.Pending})`}
//                           onClick={() => setStatusFilter("Pending")}
//                           variant={statusFilter === "Pending" ? "filled" : "outlined"}
//                           color="warning"
//                           size="small"
//                         />
//                         <Chip 
//                           label={`Selected (${statusCounts.Selected})`}
//                           onClick={() => setStatusFilter("Selected")}
//                           variant={statusFilter === "Selected" ? "filled" : "outlined"}
//                           color="success"
//                           size="small"
//                         />
//                       </Box>
//                     </Grid>
                    
//                     <Grid item xs={12} md={6}>
//                       <TextField
//                         fullWidth
//                         size="small"
//                         placeholder="Search candidates..."
//                         value={searchTerm}
//                         onChange={e => setSearchTerm(e.target.value)}
//                         InputProps={{ 
//                           startAdornment: (
//                             <InputAdornment position="start">
//                               <Search fontSize="small" />
//                             </InputAdornment>
//                           ),
//                           sx: { borderRadius: 2 }
//                         }}
//                       />
//                     </Grid>
//                   </Grid>
//                 </Box>

//                 {/* Resumes Table */}
//                 <TableContainer>
//                   <Table>
//                     <TableHead>
//                       <TableRow sx={{ backgroundColor: 'grey.50' }}>
//                         <TableCell padding="checkbox" sx={{ pl: 3 }}>
//                           <Checkbox 
//                             checked={selectedResumes.length === displayedResumes.length && displayedResumes.length > 0}
//                             onChange={handleSelectAll}
//                             indeterminate={selectedResumes.length > 0 && selectedResumes.length < displayedResumes.length}
//                           />
//                         </TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Candidate</TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Applicant ID</TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Contact</TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Applied Date</TableCell>
//                         <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Status</TableCell>
//                         <TableCell align="center" sx={{ fontWeight: 600, fontSize: '0.9rem', pr: 3 }}>Actions</TableCell>
//                       </TableRow>
//                     </TableHead>
                    
//                     <TableBody>
//                       {displayedResumes.map((resume, index) => (
//                         <TableRow 
//                           key={resume.applicantToken} 
//                           hover
//                           sx={{ 
//                             bgcolor: selectedResumes.includes(resume.applicantToken) ? 
//                               alpha(theme.palette.primary.main, 0.04) : 'inherit',
//                             '&:last-child td': { borderBottom: 0 }
//                           }}
//                         >
//                           <TableCell padding="checkbox" sx={{ pl: 3 }}>
//                             <Checkbox 
//                               checked={selectedResumes.includes(resume.applicantToken)}
//                               onChange={() => handleResumeSelect(resume.applicantToken)}
//                             />
//                           </TableCell>
                          
//                           <TableCell>
//                             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                               <Avatar 
//                                 sx={{ 
//                                   bgcolor: 'primary.main',
//                                   width: 40,
//                                   height: 40,
//                                   fontSize: '0.9rem',
//                                   fontWeight: 600
//                                 }}
//                               >
//                                 {getInitials(resume.name)}
//                               </Avatar>
//                               <Box>
//                                 <Typography fontWeight="600" fontSize="0.9rem">
//                                   {resume.name}
//                                 </Typography>
//                                 <Typography variant="body2" color="text.secondary" fontSize="0.8rem">
//                                   {resume.experience} • {resume.location}
//                                 </Typography>
//                                 <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5, flexWrap: 'wrap' }}>
//                                   {resume.skills.slice(0, 2).map((skill, idx) => (
//                                     <Chip
//                                       key={idx}
//                                       label={skill}
//                                       size="small"
//                                       variant="outlined"
//                                       sx={{ height: 20, fontSize: '0.7rem' }}
//                                     />
//                                   ))}
//                                   {resume.skills.length > 2 && (
//                                     <Chip
//                                       label={`+${resume.skills.length - 2}`}
//                                       size="small"
//                                       variant="outlined"
//                                       sx={{ height: 20, fontSize: '0.7rem' }}
//                                     />
//                                   )}
//                                 </Box>
//                               </Box>
//                             </Box>
//                           </TableCell>

//                           <TableCell>
//                             <Chip 
//                               label={resume.applicantToken}
//                               size="small"
//                               variant="outlined"
//                               color="primary"
//                               sx={{ fontWeight: 500 }}
//                             />
//                           </TableCell>

//                           <TableCell>
//                             <Box>
//                               <Typography variant="body2" fontSize="0.9rem" noWrap>
//                                 {resume.email}
//                               </Typography>
//                               <Typography variant="caption" color="text.secondary" noWrap>
//                                 {resume.phone}
//                               </Typography>
//                             </Box>
//                           </TableCell>
                          
//                           <TableCell>
//                             <Box>
//                               <Typography variant="body2" fontSize="0.9rem" noWrap>
//                                 {new Date(resume.appliedDate).toLocaleDateString()}
//                               </Typography>
//                               <Typography variant="caption" color="text.secondary">
//                                 {new Date(resume.appliedDate).toLocaleDateString('en-US', { weekday: 'short' })}
//                               </Typography>
//                             </Box>
//                           </TableCell>
                          
//                           <TableCell>
//                             <Chip 
//                               label={resume.status} 
//                               color={getStatusColor(resume.status)} 
//                               size="small"
//                               sx={{ fontWeight: 500, minWidth: 80 }}
//                             />
//                           </TableCell>
                          
//                           <TableCell align="center" sx={{ pr: 3 }}>
//                             <IconButton 
//                               onClick={() => handlePreview(resume)}
//                               color="primary"
//                               size="small"
//                               sx={{ 
//                                 bgcolor: 'primary.light',
//                                 '&:hover': { bgcolor: 'primary.main', color: 'white' }
//                               }}
//                             >
//                               <Visibility fontSize="small" />
//                             </IconButton>
//                           </TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>
//                 </TableContainer>
                
//                 {displayedResumes.length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <FolderOpen sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//                     <Typography variant="h6" color="text.secondary" gutterBottom>
//                       No resumes found
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {searchTerm || statusFilter !== "all" 
//                         ? "Try adjusting your search or filters" 
//                         : "No resumes available for the selected job position"
//                       }
//                     </Typography>
//                   </Box>
//                 ) : (
//                   <TablePagination
//                     rowsPerPageOptions={[5, 10, 25]}
//                     component="div"
//                     count={getFilteredResumes().length}
//                     rowsPerPage={rowsPerPage}
//                     page={page}
//                     onPageChange={handleChangePage}
//                     onRowsPerPageChange={handleChangeRowsPerPage}
//                     sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
//                   />
//                 )}
//               </Box>
//             )}

//             {/* Tab 2: AI Processing */}
//             {currentTab === 1 && (
//               <Box sx={{ p: 3 }}>
//                 <Typography variant="h6" fontWeight="700" gutterBottom>
//                   AI Resume Processing
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
//                   Upload resumes or process selected candidates with AI analysis
//                 </Typography>

//                 <Grid container spacing={3}>
//                   {/* Upload Section */}
//                   <Grid item xs={12} md={6}>
//                     <Card sx={{ p: 3, height: '100%', borderRadius: 2 }}>
//                       <Typography variant="h6" gutterBottom fontWeight="600">
//                         Upload New Resumes
//                       </Typography>
                      
//                       <Box
//                         onDragEnter={handleDrag}
//                         onDragLeave={handleDrag}
//                         onDragOver={handleDrag}
//                         onDrop={handleDrop}
//                         sx={{
//                           border: `2px dashed ${dragActive ? theme.palette.primary.main : theme.palette.grey[300]}`,
//                           borderRadius: 2,
//                           p: 4,
//                           textAlign: 'center',
//                           bgcolor: dragActive ? alpha(theme.palette.primary.main, 0.05) : 'grey.50',
//                           cursor: 'pointer',
//                           mb: 2,
//                           transition: 'all 0.2s ease-in-out',
//                           '&:hover': {
//                             borderColor: theme.palette.primary.main,
//                             bgcolor: alpha(theme.palette.primary.main, 0.02)
//                           }
//                         }}
//                         onClick={() => document.getElementById('file-upload').click()}
//                       >
//                         <CloudUpload sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
//                         <Typography variant="body1" gutterBottom fontWeight="600">
//                           Drop resumes here
//                         </Typography>
//                         <Typography variant="body2" color="text.secondary">
//                           Supports PDF, DOC, DOCX files
//                         </Typography>
//                         <input
//                           id="file-upload"
//                           type="file"
//                           multiple
//                           accept=".pdf,.doc,.docx"
//                           style={{ display: 'none' }}
//                           onChange={handleFileUpload}
//                         />
//                       </Box>

//                       {uploadedFiles.length > 0 && (
//                         <Box>
//                           <Typography variant="subtitle1" gutterBottom fontWeight="600">
//                             Files to Process ({uploadedFiles.length})
//                           </Typography>
//                           {uploadedFiles.map((file) => (
//                             <Box key={file.id} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
//                               <PictureAsPdf color="error" />
//                               <Typography variant="body2" sx={{ flexGrow: 1 }}>
//                                 {file.name}
//                               </Typography>
//                               <IconButton size="small" onClick={() => removeFile(file.id)}>
//                                 <Close />
//                               </IconButton>
//                             </Box>
//                           ))}
//                         </Box>
//                       )}
//                     </Card>
//                   </Grid>

//                   {/* Selected Resumes and Job Description */}
//                   <Grid item xs={12} md={6}>
//                     <Card sx={{ p: 3, height: '100%', borderRadius: 2 }}>
//                       <Typography variant="h6" gutterBottom fontWeight="600">
//                         Job Description & Selection
//                       </Typography>

//                       {/* Job Description Input */}
//                       <Box sx={{ mb: 3 }}>
//                         <Typography variant="subtitle2" fontWeight="600" gutterBottom>
//                           Job Description *
//                         </Typography>
//                         <TextField
//                           fullWidth
//                           multiline
//                           rows={4}
//                           placeholder="Enter the job description for AI analysis..."
//                           value={jobDescription}
//                           onChange={(e) => setJobDescription(e.target.value)}
//                           sx={{ mb: 2 }}
//                         />
//                         <Typography variant="caption" color="text.secondary">
//                           Provide a detailed job description for accurate AI matching
//                         </Typography>
//                       </Box>

//                       {/* Selected Resumes */}
//                       <Box>
//                         <Typography variant="subtitle2" fontWeight="600" gutterBottom>
//                           Selected from Library ({selectedResumes.length})
//                         </Typography>

//                         {selectedResumes.length > 0 ? (
//                           <Box>
//                             {resumes
//                               .filter(r => selectedResumes.includes(r.applicantToken))
//                               .map(resume => (
//                                 <Box key={resume.applicantToken} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
//                                   <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
//                                     {getInitials(resume.name)}
//                                   </Avatar>
//                                   <Box sx={{ flexGrow: 1 }}>
//                                     <Typography variant="body2" fontWeight="600">
//                                       {resume.name}
//                                     </Typography>
//                                     <Typography variant="caption" color="text.secondary">
//                                       {resume.applicantToken} • {resume.department}
//                                     </Typography>
//                                   </Box>
//                                 </Box>
//                               ))}
//                           </Box>
//                         ) : (
//                           <Box sx={{ textAlign: 'center', py: 2 }}>
//                             <Person sx={{ fontSize: 32, color: 'text.secondary', mb: 1, opacity: 0.5 }} />
//                             <Typography variant="body2" color="text.secondary">
//                               No candidates selected from library
//                             </Typography>
//                           </Box>
//                         )}
//                       </Box>
//                     </Card>
//                   </Grid>
//                 </Grid>

//                 <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, gap: 2 }}>
//                   <Button 
//                     variant="outlined"
//                     onClick={() => setCurrentTab(0)}
//                   >
//                     Back to Library
//                   </Button>
//                   <Button 
//                     variant="contained"
//                     size="large"
//                     startIcon={<AutoAwesome />}
//                     onClick={handleSortWithAI}
//                     disabled={(selectedResumes.length === 0 && uploadedFiles.length === 0) || !jobDescription.trim()}
//                   >
//                     Start AI Analysis
//                   </Button>
//                 </Box>
//               </Box>
//             )}

//             {/* Tab 3: Ranked List */}
//             {currentTab === 2 && (
//               <Box sx={{ p: 0 }}>
//                 {/* Header Section */}
//                 <Box sx={{ p: 3, pb: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                     <Box>
//                       <Typography variant="h6" fontWeight="700" gutterBottom>
//                         AI Ranked Candidates
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         Candidates ranked by AI score (Highest to Lowest)
//                       </Typography>
//                     </Box>
//                     <Chip 
//                       label={`${getFilteredRankingList().length} candidates ranked`}
//                       color="primary"
//                       variant="outlined"
//                     />
//                   </Box>

//                   {/* Score Filters */}
//                   <Box>
//                     <Typography variant="subtitle2" fontWeight="600" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                       <FilterList fontSize="small" />
//                       Filter by Score
//                     </Typography>
//                     <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                       <Chip 
//                         label="All Scores"
//                         onClick={() => setScoreFilter("all")}
//                         variant={scoreFilter === "all" ? "filled" : "outlined"}
//                         color="primary"
//                         size="small"
//                       />
//                       <Chip 
//                         label="Excellent (90-100)"
//                         onClick={() => setScoreFilter("excellent")}
//                         variant={scoreFilter === "excellent" ? "filled" : "outlined"}
//                         color="success"
//                         size="small"
//                       />
//                       <Chip 
//                         label="Good (80-89)"
//                         onClick={() => setScoreFilter("good")}
//                         variant={scoreFilter === "good" ? "filled" : "outlined"}
//                         color="info"
//                         size="small"
//                       />
//                       <Chip 
//                         label="Average (70-79)"
//                         onClick={() => setScoreFilter("average")}
//                         variant={scoreFilter === "average" ? "filled" : "outlined"}
//                         color="warning"
//                         size="small"
//                       />
//                       <Chip 
//                         label="Poor (<70)"
//                         onClick={() => setScoreFilter("poor")}
//                         variant={scoreFilter === "poor" ? "filled" : "outlined"}
//                         color="error"
//                         size="small"
//                       />
//                     </Box>
//                   </Box>
//                 </Box>

//                 {displayedRankingList.length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <FormatListNumbered sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//                     <Typography variant="h6" color="text.secondary" gutterBottom>
//                       No rankings available
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                       {scoreFilter !== "all" ? "No candidates match the selected score filter" : "Process resumes with AI to generate rankings"}
//                     </Typography>
//                     {scoreFilter !== "all" && (
//                       <Button 
//                         variant="outlined" 
//                         onClick={() => setScoreFilter("all")}
//                       >
//                         Clear Filter
//                       </Button>
//                     )}
//                   </Box>
//                 ) : (
//                   <>
//                     <TableContainer>
//                       <Table>
//                         <TableHead>
//                           <TableRow sx={{ backgroundColor: 'grey.50' }}>
//                             <TableCell sx={{ pl: 3, fontWeight: 600, fontSize: '0.9rem' }}>Rank</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Candidate</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>AI Score</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Match %</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Experience</TableCell>
//                             <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Status</TableCell>
//                             <TableCell align="center" sx={{ pr: 3, fontWeight: 600, fontSize: '0.9rem' }}>Actions</TableCell>
//                           </TableRow>
//                         </TableHead>
                        
//                         <TableBody>
//                           {displayedRankingList.map(resume => (
//                             <TableRow key={resume.applicantToken} hover>
//                               <TableCell sx={{ pl: 3 }}>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                   <Chip 
//                                     label={`#${resume.rank}`}
//                                     color={
//                                       resume.rank === 1 ? "primary" :
//                                       resume.rank === 2 ? "secondary" : "default"
//                                     }
//                                     variant="filled"
//                                     size="small"
//                                     sx={{ fontWeight: 600, minWidth: 50 }}
//                                   />
//                                   {resume.rank <= 3 && (
//                                     <Star sx={{ color: '#FFD700', fontSize: 18 }} />
//                                   )}
//                                 </Box>
//                               </TableCell>
                              
//                               <TableCell>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                                   <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
//                                     {getInitials(resume.name)}
//                                   </Avatar>
//                                   <Box>
//                                     <Typography fontWeight="600" fontSize="0.9rem">
//                                       {resume.name}
//                                     </Typography>
//                                     <Typography variant="body2" color="text.secondary" fontSize="0.8rem">
//                                       {resume.email}
//                                     </Typography>
//                                     <Typography variant="caption" color="text.secondary" fontSize="0.7rem">
//                                       {resume.applicantToken}
//                                     </Typography>
//                                   </Box>
//                                 </Box>
//                               </TableCell>
                              
//                               <TableCell>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                   <Typography fontWeight="600" color="primary" fontSize="0.9rem">
//                                     {resume.score}
//                                   </Typography>
//                                   <LinearProgress 
//                                     variant="determinate" 
//                                     value={resume.score} 
//                                     sx={{ 
//                                       width: 60,
//                                       height: 6,
//                                       borderRadius: 3,
//                                       bgcolor: 'grey.200',
//                                       '& .MuiLinearProgress-bar': {
//                                         bgcolor: resume.score >= 90 ? 'success.main' : 
//                                                 resume.score >= 80 ? 'info.main' :
//                                                 resume.score >= 70 ? 'warning.main' : 'error.main'
//                                       }
//                                     }}
//                                   />
//                                 </Box>
//                               </TableCell>
                              
//                               <TableCell>
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                   <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
//                                   <Typography fontWeight="600" color="primary" fontSize="0.9rem">
//                                     {resume.matchPercentage}%
//                                   </Typography>
//                                 </Box>
//                               </TableCell>

//                               <TableCell>
//                                 <Typography variant="body2" fontSize="0.9rem">
//                                   {resume.experience}
//                                 </Typography>
//                               </TableCell>
                              
//                               <TableCell>
//                                 <Chip 
//                                   label={resume.status} 
//                                   color={getStatusColor(resume.status)} 
//                                   size="small"
//                                   sx={{ fontWeight: 500, minWidth: 80 }}
//                                 />
//                               </TableCell>
                              
//                               <TableCell align="center" sx={{ pr: 3 }}>
//                                 <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
//                                   <IconButton 
//                                     onClick={() => handlePreview(resume)}
//                                     color="primary"
//                                     size="small"
//                                     sx={{ 
//                                       bgcolor: 'primary.light',
//                                       '&:hover': { bgcolor: 'primary.main', color: 'white' }
//                                     }}
//                                   >
//                                     <Visibility fontSize="small" />
//                                   </IconButton>
//                                   <IconButton 
//                                     onClick={() => handleStatusChange(resume.applicantToken, "Selected")}
//                                     color="success"
//                                     size="small"
//                                     sx={{ 
//                                       bgcolor: 'success.light',
//                                       '&:hover': { bgcolor: 'success.main', color: 'white' }
//                                     }}
//                                   >
//                                     <CheckCircle fontSize="small" />
//                                   </IconButton>
//                                   <IconButton 
//                                     onClick={() => handleStatusChange(resume.applicantToken, "Rejected")}
//                                     color="error"
//                                     size="small"
//                                     sx={{ 
//                                       bgcolor: 'error.light',
//                                       '&:hover': { bgcolor: 'error.main', color: 'white' }
//                                     }}
//                                   >
//                                     <Cancel fontSize="small" />
//                                   </IconButton>
//                                 </Box>
//                               </TableCell>
//                             </TableRow>
//                           ))}
//                         </TableBody>
//                       </Table>
//                     </TableContainer>

//                     <TablePagination
//                       rowsPerPageOptions={[5, 10, 25]}
//                       component="div"
//                       count={getFilteredRankingList().length}
//                       rowsPerPage={rowsPerPage}
//                       page={page}
//                       onPageChange={handleChangePage}
//                       onRowsPerPageChange={handleChangeRowsPerPage}
//                       sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
//                     />
//                   </>
//                 )}
//               </Box>
//             )}

//             {/* Tab 4: History */}
//             {currentTab === 3 && (
//               <Box sx={{ p: 3 }}>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//                   <Box>
//                     <Typography variant="h6" fontWeight="700" gutterBottom>
//                       Analysis History
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Complete history of all AI processing sessions
//                     </Typography>
//                   </Box>
//                   <Chip 
//                     label={`${aiSortHistory.length} total sessions`}
//                     color="primary"
//                     variant="outlined"
//                   />
//                 </Box>

//                 {aiSortHistory.length === 0 ? (
//                   <Box sx={{ textAlign: 'center', py: 6 }}>
//                     <History sx={{ fontSize: 48, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//                     <Typography variant="body2" color="text.secondary">
//                       No analysis history found
//                     </Typography>
//                   </Box>
//                 ) : (
//                   <Grid container spacing={2}>
//                     {aiSortHistory.map((history) => (
//                       <Grid item xs={12} key={history.id}>
//                         <Card sx={{ p: 2, borderRadius: 2 }}>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             <Avatar sx={{ bgcolor: 'primary.main' }}>
//                               <AutoAwesome />
//                             </Avatar>
//                             <Box sx={{ flexGrow: 1 }}>
//                               <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//                                 <Box>
//                                   <Typography variant="h6" fontWeight="600">
//                                     {history.jobTitle}
//                                   </Typography>
//                                   <Typography variant="body2" color="text.secondary">
//                                     {history.jobId} • {history.department} • {history.date}
//                                   </Typography>
//                                 </Box>
//                                 <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//                                   <Chip 
//                                     label={history.status} 
//                                     color="success"
//                                     size="small"
//                                   />
//                                   <Button 
//                                     variant="outlined" 
//                                     size="small"
//                                     onClick={() => handleHistoryView(history)}
//                                   >
//                                     View Details
//                                   </Button>
//                                 </Box>
//                               </Box>
                              
//                               <Grid container spacing={2} sx={{ mt: 1 }}>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Resumes Processed
//                                   </Typography>
//                                   <Typography variant="h6" fontWeight="600" color="primary">
//                                     {history.resumesProcessed}
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Top Candidate
//                                   </Typography>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {history.topCandidate}
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Average Score
//                                   </Typography>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {history.avgScore}/100
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6} md={3}>
//                                   <Typography variant="body2" color="text.secondary">
//                                     Processing Time
//                                   </Typography>
//                                   <Typography variant="body2" fontWeight="600">
//                                     {history.processingTime}
//                                   </Typography>
//                                 </Grid>
//                               </Grid>
//                             </Box>
//                           </Box>
//                         </Card>
//                       </Grid>
//                     ))}
//                   </Grid>
//                 )}
//               </Box>
//             )}
//           </Card>
//         </>
//       ) : (
//         // Empty State
//         <Card sx={{ p: 6, textAlign: 'center', borderRadius: 3, boxShadow: 2 }}>
//           <Work sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//           <Typography variant="h5" color="text.secondary" gutterBottom fontWeight="600">
//             {selectedDepartment ? "Select a Job Position" : "Select a Department"}
//           </Typography>
//           <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
//             {selectedDepartment 
//               ? "Choose a job position to start analyzing resumes with AI" 
//               : "Choose a department first, then select a job position"
//             }
//           </Typography>
//           {!selectedDepartment && (
//             <Button 
//               variant="contained" 
//               onClick={() => setSelectedDepartment("DEPT-ENG")}
//               startIcon={<Business />}
//             >
//               Get Started
//             </Button>
//           )}
//         </Card>
//       )}

//       {/* Resume Preview Dialog */}
//       <Dialog 
//         open={previewOpen} 
//         onClose={handleClosePreview} 
//         maxWidth="lg" 
//         fullWidth
//         scroll="paper"
//         PaperProps={{
//           sx: {
//             borderRadius: 2,
//             background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
//           }
//         }}
//       >
//         <DialogTitle sx={{ 
//           display: 'flex', 
//           justifyContent: 'space-between', 
//           alignItems: 'center', 
//           pb: 2,
//           pt: 3,
//           px: 3,
//           background: 'white',
//           borderBottom: '1px solid',
//           borderColor: 'divider'
//         }}>
//           <Typography variant="h5" fontWeight="800" color="primary.main">
//             {currentTab === 2 ? "AI Analysis Report" : "Candidate Profile"}
//           </Typography>
//           <IconButton 
//             onClick={handleClosePreview} 
//             size="small"
//             sx={{
//               border: '1px solid',
//               borderColor: 'divider',
//               '&:hover': { backgroundColor: 'grey.50' }
//             }}
//           >
//             <Close />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent sx={{ p: 0 }}>
//           {selectedResume && (
//             <Box sx={{ p: 3 }}>
//               <Grid container spacing={3}>
//                 {/* Left Column: Candidate Profile Card */}
//                 <Grid item xs={12} md={4}>
//                   <Card sx={{ 
//                     p: 3, 
//                     height: 'fit-content',
//                     position: 'sticky',
//                     top: 20,
//                     boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//                     border: '1px solid',
//                     borderColor: 'divider'
//                   }}>
//                     {/* Profile Header */}
//                     <Box sx={{ textAlign: 'center', mb: 3 }}>
//                       <Avatar
//                         sx={{
//                           bgcolor: 'primary.main',
//                           width: 100,
//                           height: 100,
//                           fontSize: '2rem',
//                           fontWeight: '700',
//                           mx: 'auto',
//                           mb: 2,
//                           boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
//                         }}
//                       >
//                         {getInitials(selectedResume.name)}
//                       </Avatar>
//                       <Typography variant="h6" fontWeight="800" gutterBottom>
//                         {selectedResume.name}
//                       </Typography>
//                       <Chip 
//                         label={selectedResume.experience} 
//                         color="primary" 
//                         variant="outlined"
//                         size="small"
//                         sx={{ fontWeight: 600 }}
//                       />
//                     </Box>

//                     {/* Contact Information */}
//                     <Box sx={{ mb: 3 }}>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                         <Box component="span" sx={{ 
//                           width: 4, 
//                           height: 4, 
//                           bgcolor: 'primary.main', 
//                           borderRadius: '50%', 
//                           mr: 1 
//                         }} />
//                         Contact Information
//                       </Typography>
//                       <Stack spacing={1.5}>
//                         <Box sx={{ display: 'flex', alignItems: 'center', p: 1.5, borderRadius: 1, bgcolor: 'grey.50' }}>
//                           <Email sx={{ fontSize: 18, mr: 1.5, color: 'primary.main' }} />
//                           <Typography variant="body2" fontWeight="500">
//                             {selectedResume.email}
//                           </Typography>
//                         </Box>
//                         <Box sx={{ display: 'flex', alignItems: 'center', p: 1.5, borderRadius: 1, bgcolor: 'grey.50' }}>
//                           <Phone sx={{ fontSize: 18, mr: 1.5, color: 'primary.main' }} />
//                           <Typography variant="body2" fontWeight="500">
//                             {selectedResume.phone}
//                           </Typography>
//                         </Box>
//                         <Box sx={{ display: 'flex', alignItems: 'center', p: 1.5, borderRadius: 1, bgcolor: 'grey.50' }}>
//                           <LocationOn sx={{ fontSize: 18, mr: 1.5, color: 'primary.main' }} />
//                           <Typography variant="body2" fontWeight="500">
//                             {selectedResume.location}
//                           </Typography>
//                         </Box>
//                       </Stack>
//                     </Box>

//                     {/* Education */}
//                     <Box sx={{ mb: 3 }}>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                         <Box component="span" sx={{ 
//                           width: 4, 
//                           height: 4, 
//                           bgcolor: 'primary.main', 
//                           borderRadius: '50%', 
//                           mr: 1 
//                         }} />
//                         Education
//                       </Typography>
//                       <Card variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
//                         <Typography variant="body2" fontWeight="500">
//                           {selectedResume.education}
//                         </Typography>
//                       </Card>
//                     </Box>

//                     {/* Applied Position */}
//                     <Box sx={{ mb: 3 }}>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                         <Box component="span" sx={{ 
//                           width: 4, 
//                           height: 4, 
//                           bgcolor: 'primary.main', 
//                           borderRadius: '50%', 
//                           mr: 1 
//                         }} />
//                         Applied Position
//                       </Typography>
//                       <Card variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
//                         <Typography variant="body2" fontWeight="600" gutterBottom>
//                           {selectedResume.jobTitle}
//                         </Typography>
//                         <Typography variant="caption" color="text.secondary" fontWeight="500">
//                           {selectedResume.jobId} • {selectedResume.department}
//                         </Typography>
//                       </Card>
//                     </Box>

//                     {/* AI Score Card */}
//                     {currentTab === 2 && selectedResume.score && (
//                       <Box sx={{ 
//                         p: 2.5, 
//                         background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//                         borderRadius: 2,
//                         color: 'white',
//                         textAlign: 'center'
//                       }}>
//                         <Typography variant="subtitle1" fontWeight="700" gutterBottom>
//                           AI Analysis Score
//                         </Typography>
//                         <Box sx={{ textAlign: 'center', mb: 2 }}>
//                           <Typography variant="h2" fontWeight="800" sx={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
//                             {selectedResume.score}
//                           </Typography>
//                           <Typography variant="body2" sx={{ opacity: 0.9 }}>
//                             Overall Score /100
//                           </Typography>
//                         </Box>
//                         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                           <Box>
//                             <Typography variant="body2" fontWeight="600">
//                               Match
//                             </Typography>
//                             <Typography variant="body1" fontWeight="700">
//                               {selectedResume.matchPercentage}%
//                             </Typography>
//                           </Box>
//                           <Box>
//                             <Typography variant="body2" fontWeight="600">
//                               Rank
//                             </Typography>
//                             <Chip
//                               label={`#${selectedResume.rank}`}
//                               color="primary"
//                               size="small"
//                               sx={{ 
//                                 fontWeight: 800,
//                                 bgcolor: 'white',
//                                 color: 'primary.main'
//                               }}
//                             />
//                           </Box>
//                         </Box>
//                       </Box>
//                     )}
//                   </Card>
//                 </Grid>

//                 {/* Right Column: Professional Details */}
//                 <Grid item xs={12} md={8}>
//                   <Stack spacing={3}>
//                     {/* Main Content Card */}
//                     <Card sx={{ 
//                       p: 3,
//                       boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//                       border: '1px solid',
//                       borderColor: 'divider'
//                     }}>
//                       <Stack spacing={3}>
//                         {/* Professional Summary */}
//                         {selectedResume.summary && (
//                           <Box>
//                             <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ 
//                               display: 'flex', 
//                               alignItems: 'center',
//                               color: 'primary.main'
//                             }}>
//                               <Description sx={{ fontSize: 20, mr: 1 }} />
//                               Professional Summary
//                             </Typography>
//                             <Card variant="outlined" sx={{ p: 2.5, bgcolor: 'grey.50' }}>
//                               <Typography variant="body1" lineHeight={1.6}>
//                                 {selectedResume.summary}
//                               </Typography>
//                             </Card>
//                           </Box>
//                         )}

//                         {/* Skills & Technologies */}
//                         {selectedResume.skills && selectedResume.skills.length > 0 && (
//                           <Box>
//                             <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ 
//                               display: 'flex', 
//                               alignItems: 'center',
//                               color: 'primary.main'
//                             }}>
//                               <Code sx={{ fontSize: 20, mr: 1 }} />
//                               Skills & Technologies
//                             </Typography>
//                             <Card variant="outlined" sx={{ p: 2.5, bgcolor: 'grey.50' }}>
//                               <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                                 {selectedResume.skills.map((skill, index) => (
//                                   <Chip 
//                                     key={index} 
//                                     label={skill} 
//                                     color="primary" 
//                                     size="medium"
//                                     sx={{ 
//                                       fontWeight: 600,
//                                       '&:hover': { transform: 'translateY(-1px)' }
//                                     }}
//                                   />
//                                 ))}
//                               </Box>
//                             </Card>
//                           </Box>
//                         )}

//                         {/* API Raw Data - Show for API processed resumes */}
//                         {selectedResume.rawApiData && (
//                           <Box>
//                             <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ 
//                               display: 'flex', 
//                               alignItems: 'center',
//                               color: 'primary.main'
//                             }}>
//                               <Build sx={{ fontSize: 20, mr: 1 }} />
//                               Parsed Resume Data
//                             </Typography>
//                             <Card variant="outlined" sx={{ p: 2.5, bgcolor: 'grey.50' }}>
//                               <Typography variant="body2" fontWeight="600" gutterBottom>
//                                 Source: {selectedResume.rawApiData.source}
//                               </Typography>
//                               <Typography variant="body2" gutterBottom>
//                                 File: {selectedResume.rawApiData.file_name}
//                               </Typography>
//                               <Typography variant="caption" color="text.secondary">
//                                 Parsed on: {new Date(selectedResume.rawApiData.parsed_date).toLocaleString()}
//                               </Typography>
//                             </Card>
//                           </Box>
//                         )}
//                       </Stack>
//                     </Card>

//                     {/* AI Analysis Section - Only for Ranked List */}
//                     {currentTab === 2 && selectedResume.aiAnalysis && (
//                       <Card sx={{ 
//                         p: 3,
//                         boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//                         border: '1px solid',
//                         borderColor: 'divider'
//                       }}>
//                         <Typography variant="h6" fontWeight="800" gutterBottom color="primary.main">
//                           🤖 AI Analysis Report
//                         </Typography>
                        
//                         {/* AI Recommendation */}
//                         <Box sx={{ mb: 3 }}>
//                           <Card sx={{ 
//                             p: 2.5, 
//                             bgcolor: selectedResume.aiAnalysis.recommendation.includes('Recommended') ? 'success.light' : 
//                                     selectedResume.aiAnalysis.recommendation.includes('Consider') ? 'warning.light' : 'error.light',
//                             border: 'none',
//                             boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
//                           }}>
//                             <Typography variant="subtitle1" fontWeight="700" gutterBottom>
//                               🎯 AI Recommendation
//                             </Typography>
//                             <Typography variant="body1" fontWeight="600" sx={{ mb: 1 }}>
//                               {selectedResume.aiAnalysis.recommendation}
//                             </Typography>
//                             <Typography variant="body2">
//                               {selectedResume.aiAnalysis.notes}
//                             </Typography>
//                           </Card>
//                         </Box>

//                         <Grid container spacing={3}>
//                           {/* Strengths */}
//                           <Grid item xs={12} md={6}>
//                             <Box>
//                               <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                                 <TrendingUp sx={{ fontSize: 20, mr: 1, color: 'success.main' }} />
//                                 Key Strengths
//                               </Typography>
//                               <Card variant="outlined" sx={{ p: 2.5 }}>
//                                 <Stack spacing={1}>
//                                   {selectedResume.aiAnalysis.strengths && selectedResume.aiAnalysis.strengths.map((strength, index) => (
//                                     <Box key={index} sx={{ display: 'flex', alignItems: 'center' }}>
//                                       <CheckCircle sx={{ fontSize: 18, mr: 1.5, color: 'success.main' }} />
//                                       <Typography variant="body2" fontWeight="500">
//                                         {strength}
//                                       </Typography>
//                                     </Box>
//                                   ))}
//                                 </Stack>
//                               </Card>
//                             </Box>
//                           </Grid>

//                           {/* Areas for Improvement */}
//                           <Grid item xs={12} md={6}>
//                             <Box>
//                               <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                                 <Build sx={{ fontSize: 20, mr: 1, color: 'warning.main' }} />
//                                 Areas for Improvement
//                               </Typography>
//                               <Card variant="outlined" sx={{ p: 2.5 }}>
//                                 <Stack spacing={1}>
//                                   {selectedResume.aiAnalysis.improvements && selectedResume.aiAnalysis.improvements.map((improvement, index) => (
//                                     <Box key={index} sx={{ display: 'flex', alignItems: 'center' }}>
//                                       <Warning sx={{ fontSize: 18, mr: 1.5, color: 'warning.main' }} />
//                                       <Typography variant="body2" fontWeight="500">
//                                         {improvement}
//                                       </Typography>
//                                     </Box>
//                                   ))}
//                                 </Stack>
//                               </Card>
//                             </Box>
//                           </Grid>
//                         </Grid>
//                       </Card>
//                     )}

//                     {/* Resume Document */}
//                     <Card sx={{ 
//                       p: 3,
//                       boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//                       border: '1px solid',
//                       borderColor: 'divider'
//                     }}>
//                       <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
//                         <PictureAsPdf sx={{ fontSize: 20, mr: 1, color: 'error.main' }} />
//                         Resume Document
//                       </Typography>
//                       <Card variant="outlined" sx={{ p: 2.5 }}>
//                         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                           <Avatar sx={{ bgcolor: 'error.main', width: 48, height: 48 }}>
//                             <PictureAsPdf />
//                           </Avatar>
//                           <Box sx={{ flexGrow: 1 }}>
//                             <Typography variant="body1" fontWeight="700">
//                               {selectedResume.resume}
//                             </Typography>
//                             <Typography variant="caption" color="text.secondary" fontWeight="500">
//                               Applied on {new Date(selectedResume.appliedDate).toLocaleDateString('en-US', { 
//                                 year: 'numeric', 
//                                 month: 'long', 
//                                 day: 'numeric' 
//                               })}
//                             </Typography>
//                           </Box>
//                           <Button 
//                             variant="contained" 
//                             size="medium"
//                             startIcon={<Download />}
//                             sx={{ 
//                               fontWeight: 600,
//                               px: 3
//                             }}
//                           >
//                             Download
//                           </Button>
//                         </Box>
//                       </Card>
//                     </Card>
//                   </Stack>
//                 </Grid>
//               </Grid>
//             </Box>
//           )}
//         </DialogContent>
        
//         <DialogActions sx={{ 
//           p: 3, 
//           pt: 2, 
//           background: 'white',
//           borderTop: '1px solid',
//           borderColor: 'divider'
//         }}>
//           <Button 
//             onClick={handleClosePreview}
//             variant="outlined"
//             sx={{ 
//               fontWeight: 600,
//               px: 3
//             }}
//           >
//             Close
//           </Button>
//           <Button 
//             variant="contained"
//             onClick={() => {
//               handleStatusChange(selectedResume.applicantToken, "Selected");
//               handleClosePreview();
//             }}
//             sx={{ 
//               fontWeight: 600,
//               px: 4,
//               boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
//             }}
//           >
//             Select Candidate
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* History View Dialog */}
//       <Dialog 
//         open={historyViewOpen} 
//         onClose={handleCloseHistoryView} 
//         maxWidth="md" 
//         fullWidth
//       >
//         <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           <Typography variant="h6" fontWeight="700">
//             Analysis Session Details
//           </Typography>
//           <IconButton onClick={handleCloseHistoryView}>
//             <Close />
//           </IconButton>
//         </DialogTitle>
        
//         <DialogContent>
//           {selectedHistory && (
//             <Box>
//               <Box sx={{ mb: 3 }}>
//                 <Typography variant="h5" fontWeight="700" gutterBottom>
//                   {selectedHistory.jobTitle}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   {selectedHistory.jobId} • {selectedHistory.department}
//                 </Typography>
//               </Box>

//               <Grid container spacing={3}>
//                 <Grid item xs={12} sm={6}>
//                   <Card sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
//                     <Typography variant="h3" fontWeight="700" color="primary">
//                       {selectedHistory.resumesProcessed}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Resumes Processed
//                     </Typography>
//                   </Card>
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                   <Card sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
//                     <Typography variant="h3" fontWeight="700" color="primary">
//                       {selectedHistory.avgScore}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       Average Score
//                     </Typography>
//                   </Card>
//                 </Grid>
//               </Grid>

//               <Box sx={{ mt: 3 }}>
//                 <Typography variant="h6" fontWeight="700" gutterBottom>
//                   Session Information
//                 </Typography>
//                 <Card variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
//                   <Grid container spacing={2}>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Date Processed
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedHistory.date}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Processing Time
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedHistory.processingTime}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Top Candidate
//                       </Typography>
//                       <Typography variant="body2">
//                         {selectedHistory.topCandidate}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="body2" fontWeight="600">
//                         Status
//                       </Typography>
//                       <Chip 
//                         label={selectedHistory.status} 
//                         color="success"
//                         size="small"
//                         sx={{ fontWeight: 500 }}
//                       />
//                     </Grid>
//                   </Grid>
//                 </Card>
//               </Box>

//               <Box sx={{ mt: 3 }}>
//                 <Typography variant="h6" fontWeight="700" gutterBottom>
//                   Evaluation Criteria
//                 </Typography>
//                 <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                   {selectedHistory.criteria.map((criterion, index) => (
//                     <Chip 
//                       key={index}
//                       label={criterion}
//                       variant="outlined"
//                       color="primary"
//                       sx={{ fontWeight: 500 }}
//                     />
//                   ))}
//                 </Box>
//               </Box>
//             </Box>
//           )}
//         </DialogContent>
        
//         <DialogActions>
//           <Button onClick={handleCloseHistoryView}>
//             Close
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* AI Sort Modal */}
//       <Dialog
//         open={aiSortModalOpen}
//         onClose={() => setAiSortModalOpen(false)}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle>
//           <Typography variant="h6" fontWeight="700">
//             Confirm AI Analysis
//           </Typography>
//         </DialogTitle>
//         <DialogContent>
//           <Typography variant="body1" sx={{ mb: 2 }}>
//             Process {selectedResumes.length + uploadedFiles.length} items with AI?
//           </Typography>
//           <Typography variant="body2" color="text.secondary">
//             This will analyze resumes and generate ranked candidate list based on job requirements.
//           </Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setAiSortModalOpen(false)}>
//             Cancel
//           </Button>
//           <Button 
//             variant="contained" 
//             onClick={processAISort}
//           >
//             Start Analysis
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar */}
//       <Snackbar 
//         open={snackbar.open} 
//         autoHideDuration={4000} 
//         onClose={handleCloseSnackbar}
//       >
//         <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>

//       {/* Loading Overlay */}
//       {loading && (
//         <Box sx={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0,0,0,0.5)',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           zIndex: 9999
//         }}>
//           <Card sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
//             <CircularProgress sx={{ mb: 2 }} />
//             <Typography variant="h6">
//               Processing...
//             </Typography>
//           </Card>
//         </Box>
//       )}
//     </Container>
//   );
// };

// export default ResumeParser;

//ui with api resume 


// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   Container,
//   Card,
//   Typography,
//   Tabs,
//   Tab,
//   useTheme,
//   Snackbar,
//   Alert,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   CircularProgress,
//   Avatar
// } from "@mui/material";
// import { Download, AutoAwesome, FormatListNumbered, History, Work } from '@mui/icons-material';

// // Import components
// import DepartmentJobSelection from './DepartmentJobSelection';
// import ResumeLibraryTab from './ResumeLibraryTab';
// import AIProcessingTab from './AIProcessingTab';
// import RankedListTab from './RankedListTab';
// import HistoryTab from './HistoryTab';
// import ResumePreviewDialog from './ResumePreviewDialog';

// // Import the API service function
// import { uploadResumes } from '../../services/job';

// const ResumeParser = () => {
//   const theme = useTheme();
  
//   const [currentTab, setCurrentTab] = useState(0);
//   const [selectedDepartment, setSelectedDepartment] = useState("");
//   const [selectedJob, setSelectedJob] = useState("");
//   const [selectedResumes, setSelectedResumes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [selectedResume, setSelectedResume] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [scoreFilter, setScoreFilter] = useState("all");
//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
//   const [aiSortModalOpen, setAiSortModalOpen] = useState(false);
//   const [dragActive, setDragActive] = useState(false);
//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [historyViewOpen, setHistoryViewOpen] = useState(false);
//   const [selectedHistory, setSelectedHistory] = useState(null);
//   const [jobDescription, setJobDescription] = useState("");
//   const [apiResults, setApiResults] = useState([]);

//   // Mock data (you can replace with actual API data)
//   const [resumes] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Davis", 
//       email: "john.davis@example.com", 
//       phone: "+1 (555) 123-4567",
//       resume: "john_davis_resume.pdf", 
//       appliedDate: "2024-01-20", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux"],
//       score: 92,
//       matchPercentage: 95,
//       rank: 1,
//       education: "BS Computer Science - MIT",
//       summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications. Strong expertise in React ecosystem and modern JavaScript.",
//       experienceDetails: [
//         "Senior Frontend Engineer at TechCorp (2020-Present)",
//         "Frontend Developer at StartupInc (2018-2020)"
//       ],
//       achievements: [
//         "Led team that improved application performance by 40%",
//         "Implemented design system used by 50+ developers"
//       ]
//     },
//     { 
//       id: 2, 
//       applicantToken: "APP002", 
//       name: "Sarah Chen", 
//       email: "sarah.chen@example.com", 
//       phone: "+1 (555) 987-6543",
//       resume: "sarah_chen_resume.docx", 
//       appliedDate: "2024-01-19", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "3 years", 
//       location: "San Francisco, CA", 
//       skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX", "Jest"],
//       score: 85,
//       matchPercentage: 88,
//       rank: 2,
//       education: "BS Design & Computer Science - Stanford University",
//       summary: "Creative frontend developer passionate about user experience and modern web technologies. Strong design background with technical implementation skills.",
//       experienceDetails: [
//         "Frontend Developer at DesignTech (2021-Present)",
//         "UI Developer at CreativeLab (2019-2021)"
//       ],
//       achievements: [
//         "Redesigned user interface increasing user engagement by 25%",
//         "Developed component library adopted across multiple projects"
//       ]
//     }
//   ]);

//   const [rankingList, setRankingList] = useState([
//     { 
//       id: 1, 
//       applicantToken: "APP001", 
//       name: "John Davis", 
//       email: "john.davis@example.com", 
//       phone: "+1 (555) 123-4567",
//       resume: "john_davis_resume.pdf", 
//       appliedDate: "2024-01-20", 
//       status: "Pending", 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       experience: "5 years", 
//       location: "New York, NY", 
//       skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux"],
//       score: 92,
//       matchPercentage: 95,
//       rank: 1,
//       education: "BS Computer Science - MIT",
//       summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications. Strong expertise in React ecosystem and modern JavaScript.",
//       experienceDetails: [
//         "Senior Frontend Engineer at TechCorp (2020-Present)",
//         "Frontend Developer at StartupInc (2018-2020)"
//       ],
//       achievements: [
//         "Led team that improved application performance by 40%",
//         "Implemented design system used by 50+ developers"
//       ],
//       aiAnalysis: {
//         technicalSkills: 90,
//         experience: 95,
//         education: 88,
//         culturalFit: 82,
//         communication: 85,
//         problemSolving: 92,
//         leadership: 88,
//         strengths: ["React Expertise", "Performance Optimization", "Team Leadership", "Architecture Design"],
//         improvements: ["Limited testing experience", "Could improve documentation skills"],
//         notes: "Strong candidate with excellent React skills and leadership experience. Well-suited for senior positions. Shows great potential for technical leadership roles.",
//         recommendation: "Highly Recommended for Interview"
//       }
//     }
//   ].sort((a, b) => b.score - a.score).map((resume, index) => ({
//     ...resume,
//     rank: index + 1
//   })));

//   const [aiSortHistory] = useState([
//     { 
//       id: 1, 
//       jobId: "JOB-001", 
//       jobTitle: "Frontend Developer", 
//       department: "Engineering",
//       date: "2024-01-22", 
//       resumesProcessed: 8, 
//       status: "Completed",
//       topCandidate: "Sarah Chen",
//       avgScore: 76,
//       processingTime: "2 minutes 34 seconds",
//       criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
//     }
//   ]);

//   // Helper function to map API response to UI format
//   const mapApiResponseToResume = (apiResult) => {
//     const parsedData = apiResult.data;
//     const scoring = apiResult.scoring;
    
//     return {
//       id: Math.random().toString(36).substr(2, 9),
//       applicantToken: `APP-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
//       name: parsedData.name || "Unknown Candidate",
//       email: parsedData.email || "No email provided",
//       phone: parsedData.phone || "No phone provided",
//       resume: apiResult.file_name || "resume.pdf",
//       appliedDate: new Date().toISOString().split('T')[0],
//       status: "Pending",
//       jobId: selectedJob,
//       jobTitle: "Unknown Position",
//       department: "Unknown Department",
//       experience: `${parsedData.experience_years || 0} years`,
//       location: "Unknown Location",
//       skills: parsedData.skills || [],
//       score: scoring.score || 0,
//       matchPercentage: Math.round((scoring.score || 0) * 100 / 100),
//       rank: scoring.rank || 1,
//       education: parsedData.education && parsedData.education.length > 0 
//         ? `${parsedData.education[0].degree} in ${parsedData.education[0].field} - ${parsedData.education[0].institution}`
//         : "No education information",
//       summary: parsedData.summary || "No summary available",
//       experienceDetails: [],
//       achievements: [],
//       aiAnalysis: {
//         technicalSkills: scoring.score || 0,
//         experience: parsedData.experience_years ? Math.min(100, parsedData.experience_years * 20) : 0,
//         education: parsedData.education && parsedData.education.length > 0 ? 85 : 0,
//         culturalFit: 75,
//         communication: 80,
//         problemSolving: 70,
//         leadership: 65,
//         strengths: scoring.strengths || [],
//         improvements: scoring.improvement_areas || [],
//         notes: "AI analysis based on resume parsing",
//         recommendation: scoring.score >= 80 ? "Recommended for Interview" : 
//                        scoring.score >= 60 ? "Consider for Role" : "Not Recommended"
//       },
//       rawApiData: apiResult
//     };
//   };

//   // Handlers
//   const handleTabChange = (event, newValue) => {
//     setCurrentTab(newValue);
//   };

//   const handleDepartmentSelect = (departmentId) => {
//     setSelectedDepartment(departmentId);
//     setSelectedJob("");
//     setSelectedResumes([]);
//     setPage(0);
//   };

//   const handleJobSelect = (jobId) => {
//     setSelectedJob(jobId);
//     setSelectedResumes([]);
//     setPage(0);
//   };

//   const handleResumeSelect = (token) => {
//     setSelectedResumes(prev => 
//       prev.includes(token) ? prev.filter(t => t !== token) : [...prev, token]
//     );
//   };

//   const handleSelectAll = () => {
//     const currentPageTokens = displayedResumes.map(r => r.applicantToken);
//     if (selectedResumes.length === currentPageTokens.length) {
//       setSelectedResumes([]);
//     } else {
//       setSelectedResumes(currentPageTokens);
//     }
//   };

//   const handleChangePage = (event, newPage) => setPage(newPage);
  
//   const handleChangeRowsPerPage = (event) => { 
//     setRowsPerPage(parseInt(event.target.value, 10)); 
//     setPage(0); 
//   };

//   const showSnackbar = (msg, sev) => setSnackbar({ open: true, message: msg, severity: sev });
//   const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

//   const getFilteredResumes = () => {
//     if (!selectedJob) return [];
//     let filtered = resumes.filter(r => r.jobId === selectedJob);
    
//     if (searchTerm) {
//       filtered = filtered.filter(r => 
//         r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//         r.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         r.applicantToken.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }
    
//     if (statusFilter !== "all") {
//       filtered = filtered.filter(r => r.status === statusFilter);
//     }
    
//     return filtered.sort((a, b) => b.score - a.score);
//   };

//   const getFilteredRankingList = () => {
//     const allRankings = [...rankingList, ...apiResults];
//     let filtered = [...allRankings];
    
//     if (scoreFilter !== "all") {
//       switch(scoreFilter) {
//         case "excellent":
//           filtered = filtered.filter(r => r.score >= 90);
//           break;
//         case "good":
//           filtered = filtered.filter(r => r.score >= 80 && r.score < 90);
//           break;
//         case "average":
//           filtered = filtered.filter(r => r.score >= 70 && r.score < 80);
//           break;
//         case "poor":
//           filtered = filtered.filter(r => r.score < 70);
//           break;
//         default:
//           break;
//       }
//     }
    
//     return filtered.sort((a, b) => b.score - a.score).map((resume, index) => ({
//       ...resume,
//       rank: index + 1
//     }));
//   };

//   const displayedResumes = getFilteredResumes().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );

//   const displayedRankingList = getFilteredRankingList().slice(
//     page * rowsPerPage, 
//     page * rowsPerPage + rowsPerPage
//   );
  
//   const statusCounts = {
//     all: resumes.filter(r => r.jobId === selectedJob).length,
//     Pending: resumes.filter(r => r.jobId === selectedJob && r.status === "Pending").length,
//     Selected: resumes.filter(r => r.jobId === selectedJob && r.status === "Selected").length,
//     Rejected: resumes.filter(r => r.jobId === selectedJob && r.status === "Rejected").length
//   };

//   const handlePreview = (resume) => { 
//     setSelectedResume(resume); 
//     setPreviewOpen(true); 
//   };
  
//   const handleClosePreview = () => { 
//     setPreviewOpen(false); 
//     setSelectedResume(null); 
//   };

//   const handleHistoryView = (history) => {
//     setSelectedHistory(history);
//     setHistoryViewOpen(true);
//   };

//   const handleCloseHistoryView = () => {
//     setHistoryViewOpen(false);
//     setSelectedHistory(null);
//   };
  
//   const handleStatusChange = (applicantToken, newStatus) => {
//     showSnackbar(`Status updated to ${newStatus}`, "success");
//   };

//   const handleDownloadResumes = () => {
//     if (selectedResumes.length === 0) {
//       showSnackbar("Please select resumes first", "warning");
//       return;
//     }
    
//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       showSnackbar(`Downloaded ${selectedResumes.length} resumes`, "success");
//       setCurrentTab(1);
//     }, 1500);
//   };

//   const handleSortWithAI = () => {
//     if (selectedResumes.length === 0 && uploadedFiles.length === 0) {
//       showSnackbar("Please select resumes or upload files", "warning");
//       return;
//     }
//     if (!jobDescription.trim()) {
//       showSnackbar("Please enter a job description", "warning");
//       return;
//     }
//     setAiSortModalOpen(true);
//   };

//   const handleDrag = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true);
//     } else if (e.type === "dragleave") {
//       setDragActive(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);

//     if (e.dataTransfer.files && e.dataTransfer.files[0]) {
//       const files = Array.from(e.dataTransfer.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size,
//         file: file
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const handleFileUpload = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       const files = Array.from(e.target.files);
//       const newFiles = files.map(file => ({
//         id: Math.random().toString(36).substr(2, 9),
//         name: file.name,
//         type: file.type,
//         size: file.size,
//         file: file
//       }));
//       setUploadedFiles(prev => [...prev, ...newFiles]);
//       showSnackbar(`Added ${files.length} file(s)`, "success");
//     }
//   };

//   const removeFile = (id) => {
//     setUploadedFiles(prev => prev.filter(file => file.id !== id));
//   };

//   const processAISort = async () => {
//     setLoading(true);
//     setAiSortModalOpen(false);
    
//     try {
//       const filesToUpload = uploadedFiles.map(uploadedFile => uploadedFile.file).filter(Boolean);

//       if (filesToUpload.length === 0) {
//         showSnackbar("No valid files to process", "error");
//         setLoading(false);
//         return;
//       }

//       const result = await uploadResumes({
//         files: filesToUpload,
//         job_description: jobDescription
//       });

//       if (result && result.data && result.data.results) {
//         const mappedResults = result.data.results.map(apiResult => mapApiResponseToResume(apiResult));
//         setApiResults(mappedResults);
//         showSnackbar(`AI analysis completed for ${mappedResults.length} resume(s)`, "success");
//         setUploadedFiles([]);
//         setSelectedResumes([]);
//         setJobDescription("");
//         setCurrentTab(2);
//       } else {
//         showSnackbar("AI analysis completed but no results returned", "warning");
//       }
//     } catch (error) {
//       console.error("API Error:", error);
//       showSnackbar("Failed to process resumes: " + (error.message || "Unknown error"), "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBackToLibrary = () => {
//     setCurrentTab(0);
//   };

//   // Tabs configuration
//   const tabs = [
//     { label: "Resume Library", icon: <Download /> },
//     { label: "AI Processing", icon: <AutoAwesome /> },
//     { label: "Ranked List", icon: <FormatListNumbered /> },
//     { label: "History", icon: <History /> }
//   ];

//   return (
//     <Container maxWidth="xl" sx={{ py: 4 }}>
//       {/* Department and Job Selection */}
//       <DepartmentJobSelection
//         selectedDepartment={selectedDepartment}
//         selectedJob={selectedJob}
//         onDepartmentSelect={handleDepartmentSelect}
//         onJobSelect={handleJobSelect}
//       />

//       {selectedJob ? (
//         <>
//           {/* Selected Job Info */}
//           <Card sx={{ p: 3, mb: 3, borderRadius: 3, bgcolor: 'primary.light', boxShadow: 1 }}>
//             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                 <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
//                   <Work />
//                 </Avatar>
//                 <Box>
//                   <Typography variant="h5" fontWeight="700">Selected Position</Typography>
//                   <Typography variant="body1" color="text.secondary">
//                     Department: {selectedDepartment} • Job: {selectedJob}
//                   </Typography>
//                 </Box>
//               </Box>
//             </Box>
//           </Card>

//           {/* Tabs */}
//           <Card sx={{ mb: 3, borderRadius: 3, boxShadow: 2 }}>
//             <Tabs 
//               value={currentTab} 
//               onChange={handleTabChange}
//               variant="fullWidth"
//               sx={{
//                 '& .MuiTab-root': {
//                   py: 2,
//                   fontSize: '0.9rem',
//                   fontWeight: 600,
//                   minHeight: '60px'
//                 }
//               }}
//             >
//               {tabs.map((tab, index) => (
//                 <Tab 
//                   key={index}
//                   icon={tab.icon}
//                   label={tab.label}
//                 />
//               ))}
//             </Tabs>
//           </Card>

//           {/* Tab Content */}
//           <Card sx={{ borderRadius: 3, boxShadow: 2, overflow: 'hidden' }}>
//             {/* Tab 1: Resume Library */}
//             {currentTab === 0 && (
//               <ResumeLibraryTab
//                 jobCode={selectedJob}
//                 displayedResumes={displayedResumes}
//                 selectedResumes={selectedResumes}
//                 onResumeSelect={handleResumeSelect}
//                 onSelectAll={handleSelectAll}
//                 onPreview={handlePreview}
//                 onDownloadResumes={handleDownloadResumes}
//                 searchTerm={searchTerm}
//                 onSearchChange={setSearchTerm}
//                 statusFilter={statusFilter}
//                 onStatusFilterChange={setStatusFilter}
//                 statusCounts={statusCounts}
//                 page={page}
//                 rowsPerPage={rowsPerPage}
//                 onPageChange={handleChangePage}
//                 onRowsPerPageChange={handleChangeRowsPerPage}
//                 filteredResumesCount={getFilteredResumes().length}
//                 theme={theme}
//               />
//             )}

//             {/* Tab 2: AI Processing */}
//             {currentTab === 1 && (
//               <AIProcessingTab
//                 uploadedFiles={uploadedFiles}
//                 onFileUpload={handleFileUpload}
//                 onRemoveFile={removeFile}
//                 onDrag={handleDrag}
//                 onDrop={handleDrop}
//                 dragActive={dragActive}
//                 jobDescription={jobDescription}
//                 onJobDescriptionChange={setJobDescription}
//                 selectedResumes={selectedResumes}
//                 resumes={resumes}
//                 onBackToLibrary={handleBackToLibrary}
//                 onStartAIAnalysis={handleSortWithAI}
//                 theme={theme}
//               />
//             )}

//             {/* Tab 3: Ranked List */}
//             {currentTab === 2 && (
//               <RankedListTab
//                 displayedRankingList={displayedRankingList}
//                 onPreview={handlePreview}
//                 onStatusChange={handleStatusChange}
//                 scoreFilter={scoreFilter}
//                 onScoreFilterChange={setScoreFilter}
//                 page={page}
//                 rowsPerPage={rowsPerPage}
//                 onPageChange={handleChangePage}
//                 onRowsPerPageChange={handleChangeRowsPerPage}
//                 filteredRankingListCount={getFilteredRankingList().length}
//                 theme={theme}
//               />
//             )}

//             {/* Tab 4: History */}
//             {currentTab === 3 && (
//               <HistoryTab
//                 aiSortHistory={aiSortHistory}
//                 onHistoryView={handleHistoryView}
//               />
//             )}
//           </Card>
//         </>
//       ) : (
//         // Empty State
//         <Card sx={{ p: 6, textAlign: 'center', borderRadius: 3, boxShadow: 2 }}>
//           <Work sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//           <Typography variant="h5" color="text.secondary" gutterBottom fontWeight="600">
//             {selectedDepartment ? "Select a Job Position" : "Select a Department"}
//           </Typography>
//           <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
//             {selectedDepartment 
//               ? "Choose a job position to start analyzing resumes with AI" 
//               : "Choose a department first, then select a job position"
//             }
//           </Typography>
//         </Card>
//       )}

//       {/* Resume Preview Dialog */}
//       <ResumePreviewDialog
//         open={previewOpen}
//         onClose={handleClosePreview}
//         selectedResume={selectedResume}
//         currentTab={currentTab}
//         onStatusChange={handleStatusChange}
//       />

//       {/* History View Dialog */}
//       <Dialog open={historyViewOpen} onClose={handleCloseHistoryView} maxWidth="md" fullWidth>
//         <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           <Typography variant="h6" fontWeight="700">Analysis Session Details</Typography>
//         </DialogTitle>
//         <DialogContent>
//           {selectedHistory && (
//             <Box>
//               <Typography variant="h5" fontWeight="700" gutterBottom>{selectedHistory.jobTitle}</Typography>
//               <Typography variant="body2" color="text.secondary">
//                 {selectedHistory.jobId} • {selectedHistory.department}
//               </Typography>
//             </Box>
//           )}
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCloseHistoryView}>Close</Button>
//         </DialogActions>
//       </Dialog>

//       {/* AI Sort Modal */}
//       <Dialog open={aiSortModalOpen} onClose={() => setAiSortModalOpen(false)} maxWidth="sm" fullWidth>
//         <DialogTitle>
//           <Typography variant="h6" fontWeight="700">Confirm AI Analysis</Typography>
//         </DialogTitle>
//         <DialogContent>
//           <Typography variant="body1" sx={{ mb: 2 }}>
//             Process {selectedResumes.length + uploadedFiles.length} items with AI?
//           </Typography>
//           <Typography variant="body2" color="text.secondary">
//             This will analyze resumes and generate ranked candidate list based on job requirements.
//           </Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setAiSortModalOpen(false)}>Cancel</Button>
//           <Button variant="contained" onClick={processAISort}>Start Analysis</Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar */}
//       <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={handleCloseSnackbar}>
//         <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>{snackbar.message}</Alert>
//       </Snackbar>

//       {/* Loading Overlay */}
//       {loading && (
//         <Box sx={{
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           bottom: 0,
//           backgroundColor: 'rgba(0,0,0,0.5)',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           zIndex: 9999
//         }}>
//           <Card sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
//             <CircularProgress sx={{ mb: 2 }} />
//             <Typography variant="h6">Processing...</Typography>
//           </Card>
//         </Box>
//       )}
//     </Container>
//   );
// };

// export default ResumeParser;



import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Container,
  Card,
  Typography,
  Tabs,
  Tab,
  useTheme,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Avatar
} from "@mui/material";
import { Download, AutoAwesome, FormatListNumbered, History, Work } from '@mui/icons-material';

// Import components
import DepartmentJobSelection from './DepartmentJobSelection';
import ResumeLibraryTab from './ResumeLibraryTab';
import AIProcessingTab from './AIProcessingTab';
import RankedListTab from './RankedListTab';
import HistoryTab from './HistoryTab';
import ResumePreviewDialog from './ResumePreviewDialog';

// Import the API service functions
import { uploadResumes, getJobApplicationsByJobCode } from '../../services/job';

const ResumeParser = () => {
  const theme = useTheme();
  
  const [currentTab, setCurrentTab] = useState(0);
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedJob, setSelectedJob] = useState("");
  const [selectedResumes, setSelectedResumes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedResume, setSelectedResume] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [scoreFilter, setScoreFilter] = useState("all");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [aiSortModalOpen, setAiSortModalOpen] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [historyViewOpen, setHistoryViewOpen] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [apiResults, setApiResults] = useState([]);
  const [jobApplications, setJobApplications] = useState([]);
  const [applicationsLoading, setApplicationsLoading] = useState(false);

  // Mock data (you can replace with actual API data)
  const [resumes] = useState([
    { 
      id: 1, 
      applicantToken: "APP001", 
      name: "John Davis", 
      email: "john.davis@example.com", 
      phone: "+1 (555) 123-4567",
      resume: "john_davis_resume.pdf", 
      appliedDate: "2024-01-20", 
      status: "Pending", 
      jobId: "JOB-001", 
      jobTitle: "Frontend Developer", 
      department: "Engineering",
      experience: "5 years", 
      location: "New York, NY", 
      skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux"],
      score: 92,
      matchPercentage: 95,
      rank: 1,
      education: "BS Computer Science - MIT",
      summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications. Strong expertise in React ecosystem and modern JavaScript.",
      experienceDetails: [
        "Senior Frontend Engineer at TechCorp (2020-Present)",
        "Frontend Developer at StartupInc (2018-2020)"
      ],
      achievements: [
        "Led team that improved application performance by 40%",
        "Implemented design system used by 50+ developers"
      ]
    },
    { 
      id: 2, 
      applicantToken: "APP002", 
      name: "Sarah Chen", 
      email: "sarah.chen@example.com", 
      phone: "+1 (555) 987-6543",
      resume: "sarah_chen_resume.docx", 
      appliedDate: "2024-01-19", 
      status: "Pending", 
      jobId: "JOB-001", 
      jobTitle: "Frontend Developer", 
      department: "Engineering",
      experience: "3 years", 
      location: "San Francisco, CA", 
      skills: ["Vue.js", "JavaScript", "HTML5", "SASS", "UI/UX", "Jest"],
      score: 85,
      matchPercentage: 88,
      rank: 2,
      education: "BS Design & Computer Science - Stanford University",
      summary: "Creative frontend developer passionate about user experience and modern web technologies. Strong design background with technical implementation skills.",
      experienceDetails: [
        "Frontend Developer at DesignTech (2021-Present)",
        "UI Developer at CreativeLab (2019-2021)"
      ],
      achievements: [
        "Redesigned user interface increasing user engagement by 25%",
        "Developed component library adopted across multiple projects"
      ]
    }
  ]);

  const [rankingList, setRankingList] = useState([
    { 
      id: 1, 
      applicantToken: "APP001", 
      name: "John Davis", 
      email: "john.davis@example.com", 
      phone: "+1 (555) 123-4567",
      resume: "john_davis_resume.pdf", 
      appliedDate: "2024-01-20", 
      status: "Pending", 
      jobId: "JOB-001", 
      jobTitle: "Frontend Developer", 
      department: "Engineering",
      experience: "5 years", 
      location: "New York, NY", 
      skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML5", "Redux"],
      score: 92,
      matchPercentage: 95,
      rank: 1,
      education: "BS Computer Science - MIT",
      summary: "Senior Frontend Developer with 5+ years of experience building scalable web applications. Strong expertise in React ecosystem and modern JavaScript.",
      experienceDetails: [
        "Senior Frontend Engineer at TechCorp (2020-Present)",
        "Frontend Developer at StartupInc (2018-2020)"
      ],
      achievements: [
        "Led team that improved application performance by 40%",
        "Implemented design system used by 50+ developers"
      ],
      aiAnalysis: {
        technicalSkills: 90,
        experience: 95,
        education: 88,
        culturalFit: 82,
        communication: 85,
        problemSolving: 92,
        leadership: 88,
        strengths: ["React Expertise", "Performance Optimization", "Team Leadership", "Architecture Design"],
        improvements: ["Limited testing experience", "Could improve documentation skills"],
        notes: "Strong candidate with excellent React skills and leadership experience. Well-suited for senior positions. Shows great potential for technical leadership roles.",
        recommendation: "Highly Recommended for Interview"
      }
    }
  ].sort((a, b) => b.score - a.score).map((resume, index) => ({
    ...resume,
    rank: index + 1
  })));

  const [aiSortHistory] = useState([
    { 
      id: 1, 
      jobId: "JOB-001", 
      jobTitle: "Frontend Developer", 
      department: "Engineering",
      date: "2024-01-22", 
      resumesProcessed: 8, 
      status: "Completed",
      topCandidate: "Sarah Chen",
      avgScore: 76,
      processingTime: "2 minutes 34 seconds",
      criteria: ["Technical Skills", "Experience", "Education", "Cultural Fit"]
    }
  ]);

  // Fetch job applications when selectedJob changes
  useEffect(() => {
    if (selectedJob) {
      fetchJobApplications(selectedJob);
    } else {
      setJobApplications([]);
    }
  }, [selectedJob]);

  // Fetch job applications from API
// Updated fetchJobApplications function with better error handling
const fetchJobApplications = async (jobCode) => {
  try {
    setApplicationsLoading(true);
    console.log('Fetching applications for job:', jobCode);
    
    // Validate job code
    if (!jobCode || jobCode.trim() === '') {
      throw new Error('Invalid job code');
    }

    const response = await getJobApplicationsByJobCode(jobCode);
    
    if (response && response.success) {
      console.log('Applications API response:', response);
      
      // Transform API response to match our application format
      const transformedApplications = response.applications.map(app => ({
        id: app.applicantCode || Math.random().toString(36).substr(2, 9),
        applicantToken: app.applicantCode,
        name: app.name || 'Unknown Candidate',
        email: app.email || 'No email provided',
        phone: app.mobile || 'No phone provided',
        resume: app.resumeFile || 'resume.pdf',
        appliedDate: app.appliedDate || new Date().toISOString().split('T')[0],
        status: app.status || 'Pending',
        jobId: jobCode,
        jobTitle: app.jobTitle || 'Unknown Position',
        department: selectedDepartment,
        experience: app.experience || 'Not specified',
        location: app.location || 'Not specified',
        skills: app.skills || [],
        score: app.score || Math.floor(Math.random() * 30) + 70,
        matchPercentage: app.matchPercentage || Math.floor(Math.random() * 30) + 70,
        rank: app.rank || 0,
        education: app.education || 'No education information',
        summary: app.summary || 'No summary available',
        experienceDetails: app.experienceDetails || [],
        achievements: app.achievements || []
      }));
      
      setJobApplications(transformedApplications);
      showSnackbar(`Loaded ${transformedApplications.length} applications`, "success");
    } else {
      const errorMessage = response?.message || 'Failed to fetch applications';
      console.error('API Error:', errorMessage);
      showSnackbar(errorMessage, "error");
      setJobApplications([]);
    }
  } catch (error) {
    console.error('Error fetching job applications:', error);
    
    // More specific error messages based on error type
    let errorMessage = 'Failed to load applications';
    
    if (error.message.includes('Network Error') || error.message.includes('Failed to fetch')) {
      errorMessage = 'Network error. Please check your internet connection and try again.';
    } else if (error.message.includes('404')) {
      errorMessage = 'Job applications not found. The job code might be invalid.';
    } else if (error.message.includes('500')) {
      errorMessage = 'Server error. Please try again later.';
    } else if (error.message.includes('Invalid job code')) {
      errorMessage = 'Please select a valid job position.';
    } else {
      errorMessage = `Failed to load applications: ${error.message}`;
    }
    
    showSnackbar(errorMessage, "error");
    setJobApplications([]);
  } finally {
    setApplicationsLoading(false);
  }
};

  // Helper function to map API response to UI format
  const mapApiResponseToResume = (apiResult) => {
    const parsedData = apiResult.data;
    const scoring = apiResult.scoring;
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      applicantToken: `APP-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      name: parsedData.name || "Unknown Candidate",
      email: parsedData.email || "No email provided",
      phone: parsedData.phone || "No phone provided",
      resume: apiResult.file_name || "resume.pdf",
      appliedDate: new Date().toISOString().split('T')[0],
      status: "Pending",
      jobId: selectedJob,
      jobTitle: "Unknown Position",
      department: "Unknown Department",
      experience: `${parsedData.experience_years || 0} years`,
      location: "Unknown Location",
      skills: parsedData.skills || [],
      score: scoring.score || 0,
      matchPercentage: Math.round((scoring.score || 0) * 100 / 100),
      rank: scoring.rank || 1,
      education: parsedData.education && parsedData.education.length > 0 
        ? `${parsedData.education[0].degree} in ${parsedData.education[0].field} - ${parsedData.education[0].institution}`
        : "No education information",
      summary: parsedData.summary || "No summary available",
      experienceDetails: [],
      achievements: [],
      aiAnalysis: {
        technicalSkills: scoring.score || 0,
        experience: parsedData.experience_years ? Math.min(100, parsedData.experience_years * 20) : 0,
        education: parsedData.education && parsedData.education.length > 0 ? 85 : 0,
        culturalFit: 75,
        communication: 80,
        problemSolving: 70,
        leadership: 65,
        strengths: scoring.strengths || [],
        improvements: scoring.improvement_areas || [],
        notes: "AI analysis based on resume parsing",
        recommendation: scoring.score >= 80 ? "Recommended for Interview" : 
                       scoring.score >= 60 ? "Consider for Role" : "Not Recommended"
      },
      rawApiData: apiResult
    };
  };

  // Handlers
  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  const handleDepartmentSelect = (departmentId) => {
    setSelectedDepartment(departmentId);
    setSelectedJob("");
    setSelectedResumes([]);
    setJobApplications([]);
    setPage(0);
  };

  const handleJobSelect = (jobId) => {
    setSelectedJob(jobId);
    setSelectedResumes([]);
    setPage(0);
  };

  const handleResumeSelect = (token) => {
    setSelectedResumes(prev => 
      prev.includes(token) ? prev.filter(t => t !== token) : [...prev, token]
    );
  };

  const handleSelectAll = () => {
    const currentPageTokens = displayedResumes.map(r => r.applicantToken);
    if (selectedResumes.length === currentPageTokens.length) {
      setSelectedResumes([]);
    } else {
      setSelectedResumes(currentPageTokens);
    }
  };

  const handleChangePage = (event, newPage) => setPage(newPage);
  
  const handleChangeRowsPerPage = (event) => { 
    setRowsPerPage(parseInt(event.target.value, 10)); 
    setPage(0); 
  };

  const showSnackbar = (msg, sev) => setSnackbar({ open: true, message: msg, severity: sev });
  const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

  // Combine mock data with real API data for display
  const getFilteredResumes = () => {
    if (!selectedJob) return [];
    
    // Use real applications if available, otherwise use mock data
    const dataToUse = jobApplications.length > 0 ? jobApplications : resumes.filter(r => r.jobId === selectedJob);
    
    let filtered = dataToUse;
    
    if (searchTerm) {
      filtered = filtered.filter(r => 
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        r.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.applicantToken.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (statusFilter !== "all") {
      filtered = filtered.filter(r => r.status === statusFilter);
    }
    
    return filtered.sort((a, b) => b.score - a.score);
  };

  const getFilteredRankingList = () => {
    const allRankings = [...rankingList, ...apiResults];
    let filtered = [...allRankings];
    
    if (scoreFilter !== "all") {
      switch(scoreFilter) {
        case "excellent":
          filtered = filtered.filter(r => r.score >= 90);
          break;
        case "good":
          filtered = filtered.filter(r => r.score >= 80 && r.score < 90);
          break;
        case "average":
          filtered = filtered.filter(r => r.score >= 70 && r.score < 80);
          break;
        case "poor":
          filtered = filtered.filter(r => r.score < 70);
          break;
        default:
          break;
      }
    }
    
    return filtered.sort((a, b) => b.score - a.score).map((resume, index) => ({
      ...resume,
      rank: index + 1
    }));
  };

  const displayedResumes = getFilteredResumes().slice(
    page * rowsPerPage, 
    page * rowsPerPage + rowsPerPage
  );

  const displayedRankingList = getFilteredRankingList().slice(
    page * rowsPerPage, 
    page * rowsPerPage + rowsPerPage
  );
  
  const statusCounts = {
    all: getFilteredResumes().length,
    Pending: getFilteredResumes().filter(r => r.status === "Pending").length,
    Selected: getFilteredResumes().filter(r => r.status === "Selected").length,
    Rejected: getFilteredResumes().filter(r => r.status === "Rejected").length
  };

  const handlePreview = (resume) => { 
    setSelectedResume(resume); 
    setPreviewOpen(true); 
  };
  
  const handleClosePreview = () => { 
    setPreviewOpen(false); 
    setSelectedResume(null); 
  };

  const handleHistoryView = (history) => {
    setSelectedHistory(history);
    setHistoryViewOpen(true);
  };

  const handleCloseHistoryView = () => {
    setHistoryViewOpen(false);
    setSelectedHistory(null);
  };
  
  const handleStatusChange = (applicantToken, newStatus) => {
    // Update status in both jobApplications and resumes
    setJobApplications(prev => 
      prev.map(app => 
        app.applicantToken === applicantToken ? { ...app, status: newStatus } : app
      )
    );
    showSnackbar(`Status updated to ${newStatus}`, "success");
  };

  const handleDownloadResumes = () => {
    if (selectedResumes.length === 0) {
      showSnackbar("Please select resumes first", "warning");
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showSnackbar(`Downloaded ${selectedResumes.length} resumes`, "success");
      setCurrentTab(1);
    }, 1500);
  };

  const handleSortWithAI = () => {
    if (selectedResumes.length === 0 && uploadedFiles.length === 0) {
      showSnackbar("Please select resumes or upload files", "warning");
      return;
    }
    if (!jobDescription.trim()) {
      showSnackbar("Please enter a job description", "warning");
      return;
    }
    setAiSortModalOpen(true);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files);
      const newFiles = files.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type,
        size: file.size,
        file: file
      }));
      setUploadedFiles(prev => [...prev, ...newFiles]);
      showSnackbar(`Added ${files.length} file(s)`, "success");
    }
  };

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      const files = Array.from(e.target.files);
      const newFiles = files.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type,
        size: file.size,
        file: file
      }));
      setUploadedFiles(prev => [...prev, ...newFiles]);
      showSnackbar(`Added ${files.length} file(s)`, "success");
    }
  };

  const removeFile = (id) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== id));
  };

  const processAISort = async () => {
    setLoading(true);
    setAiSortModalOpen(false);
    
    try {
      const filesToUpload = uploadedFiles.map(uploadedFile => uploadedFile.file).filter(Boolean);

      if (filesToUpload.length === 0) {
        showSnackbar("No valid files to process", "error");
        setLoading(false);
        return;
      }

      const result = await uploadResumes({
        files: filesToUpload,
        job_description: jobDescription
      });

      if (result && result.data && result.data.results) {
        const mappedResults = result.data.results.map(apiResult => mapApiResponseToResume(apiResult));
        setApiResults(mappedResults);
        showSnackbar(`AI analysis completed for ${mappedResults.length} resume(s)`, "success");
        setUploadedFiles([]);
        setSelectedResumes([]);
        setJobDescription("");
        setCurrentTab(2);
      } else {
        showSnackbar("AI analysis completed but no results returned", "warning");
      }
    } catch (error) {
      console.error("API Error:", error);
      showSnackbar("Failed to process resumes: " + (error.message || "Unknown error"), "error");
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLibrary = () => {
    setCurrentTab(0);
  };

  // Tabs configuration
  const tabs = [
    { label: "Resume Library", icon: <Download /> },
    { label: "AI Processing", icon: <AutoAwesome /> },
    { label: "Ranked List", icon: <FormatListNumbered /> },
    { label: "History", icon: <History /> }
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Department and Job Selection */}
      <DepartmentJobSelection
        selectedDepartment={selectedDepartment}
        selectedJob={selectedJob}
        onDepartmentSelect={handleDepartmentSelect}
        onJobSelect={handleJobSelect}
      />

      {selectedJob ? (
        <>
          {/* Selected Job Info */}
          <Card sx={{ p: 3, mb: 3, borderRadius: 3, bgcolor: 'primary.light', boxShadow: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
                  <Work />
                </Avatar>
                <Box>
                  <Typography variant="h5" fontWeight="700">Selected Position</Typography>
                  <Typography variant="body1" color="text.secondary">
                    Department: {selectedDepartment} • Job: {selectedJob}
                  </Typography>
                  {jobApplications.length > 0 && (
                    <Typography variant="body2" color="primary.main" sx={{ mt: 0.5, fontWeight: 600 }}>
                      {jobApplications.length} applications loaded
                    </Typography>
                  )}
                </Box>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {applicationsLoading && (
                  <CircularProgress size={20} />
                )}
                <Button 
                  variant="outlined" 
                  size="small"
                  onClick={() => fetchJobApplications(selectedJob)}
                  disabled={applicationsLoading}
                >
                  Refresh
                </Button>
              </Box>
            </Box>
          </Card>

          {/* Tabs */}
          <Card sx={{ mb: 3, borderRadius: 3, boxShadow: 2 }}>
            <Tabs 
              value={currentTab} 
              onChange={handleTabChange}
              variant="fullWidth"
              sx={{
                '& .MuiTab-root': {
                  py: 2,
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  minHeight: '60px'
                }
              }}
            >
              {tabs.map((tab, index) => (
                <Tab 
                  key={index}
                  icon={tab.icon}
                  label={tab.label}
                />
              ))}
            </Tabs>
          </Card>

          {/* Tab Content */}
          <Card sx={{ borderRadius: 3, boxShadow: 2, overflow: 'hidden' }}>
            {/* Tab 1: Resume Library */}
            {currentTab === 0 && (
              <ResumeLibraryTab
                jobCode={selectedJob}
                displayedResumes={displayedResumes}
                selectedResumes={selectedResumes}
                onResumeSelect={handleResumeSelect}
                onSelectAll={handleSelectAll}
                onPreview={handlePreview}
                onDownloadResumes={handleDownloadResumes}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                statusCounts={statusCounts}
                page={page}
                rowsPerPage={rowsPerPage}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                filteredResumesCount={getFilteredResumes().length}
                theme={theme}
                loading={applicationsLoading}
              />
            )}

            {/* Tab 2: AI Processing */}
            {currentTab === 1 && (
              <AIProcessingTab
                uploadedFiles={uploadedFiles}
                onFileUpload={handleFileUpload}
                onRemoveFile={removeFile}
                onDrag={handleDrag}
                onDrop={handleDrop}
                dragActive={dragActive}
                jobDescription={jobDescription}
                onJobDescriptionChange={setJobDescription}
                selectedResumes={selectedResumes}
                resumes={resumes}
                onBackToLibrary={handleBackToLibrary}
                onStartAIAnalysis={handleSortWithAI}
                theme={theme}
              />
            )}

            {/* Tab 3: Ranked List */}
            {currentTab === 2 && (
              <RankedListTab
                displayedRankingList={displayedRankingList}
                onPreview={handlePreview}
                onStatusChange={handleStatusChange}
                scoreFilter={scoreFilter}
                onScoreFilterChange={setScoreFilter}
                page={page}
                rowsPerPage={rowsPerPage}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                filteredRankingListCount={getFilteredRankingList().length}
                theme={theme}
              />
            )}

            {/* Tab 4: History */}
            {currentTab === 3 && (
              <HistoryTab
                aiSortHistory={aiSortHistory}
                onHistoryView={handleHistoryView}
              />
            )}
          </Card>
        </>
      ) : (
        // Empty State
        <Card sx={{ p: 6, textAlign: 'center', borderRadius: 3, boxShadow: 2 }}>
          <Work sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
          <Typography variant="h5" color="text.secondary" gutterBottom fontWeight="600">
            {selectedDepartment ? "Select a Job Position" : "Select a Department"}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {selectedDepartment 
              ? "Choose a job position to start analyzing resumes with AI" 
              : "Choose a department first, then select a job position"
            }
          </Typography>
        </Card>
      )}

      {/* Resume Preview Dialog */}
      <ResumePreviewDialog
        open={previewOpen}
        onClose={handleClosePreview}
        selectedResume={selectedResume}
        currentTab={currentTab}
        onStatusChange={handleStatusChange}
      />

      {/* History View Dialog */}
      <Dialog open={historyViewOpen} onClose={handleCloseHistoryView} maxWidth="md" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight="700">Analysis Session Details</Typography>
        </DialogTitle>
        <DialogContent>
          {selectedHistory && (
            <Box>
              <Typography variant="h5" fontWeight="700" gutterBottom>{selectedHistory.jobTitle}</Typography>
              <Typography variant="body2" color="text.secondary">
                {selectedHistory.jobId} • {selectedHistory.department}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseHistoryView}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* AI Sort Modal */}
      <Dialog open={aiSortModalOpen} onClose={() => setAiSortModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h6" fontWeight="700">Confirm AI Analysis</Typography>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Process {selectedResumes.length + uploadedFiles.length} items with AI?
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This will analyze resumes and generate ranked candidate list based on job requirements.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAiSortModalOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={processAISort}>Start Analysis</Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={handleCloseSnackbar}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>

      {/* Loading Overlay */}
      {(loading || applicationsLoading) && (
        <Box sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999
        }}>
          <Card sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
            <CircularProgress sx={{ mb: 2 }} />
            <Typography variant="h6">
              {applicationsLoading ? "Loading Applications..." : "Processing..."}
            </Typography>
          </Card>
        </Box>
      )}
    </Container>
  );
};

export default ResumeParser;