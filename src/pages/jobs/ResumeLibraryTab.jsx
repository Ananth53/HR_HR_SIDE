// import React from 'react';
// import {
//   Box,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TablePagination,
//   Typography,
//   TextField,
//   InputAdornment,
//   Chip,
//   Checkbox,
//   IconButton,
//   Avatar,
//   Button,
//   useTheme,
//   alpha
// } from "@mui/material";
// import { Search, Visibility, Download, FolderOpen } from "@mui/icons-material";

// const ResumeLibraryTab = ({
//   displayedResumes,
//   selectedResumes,
//   onResumeSelect,
//   onSelectAll,
//   onPreview,
//   onDownloadResumes,
//   searchTerm,
//   onSearchChange,
//   statusFilter,
//   onStatusFilterChange,
//   statusCounts,
//   page,
//   rowsPerPage,
//   onPageChange,
//   onRowsPerPageChange,
//   filteredResumesCount,
//   theme
// }) => {
//   const getStatusColor = (status) => ({ 
//     Selected: "success", 
//     Rejected: "error", 
//     Pending: "warning" 
//   }[status] || "default");

//   const getInitials = (name) => {
//     return name.split(' ').map(n => n[0]).join('').toUpperCase();
//   };

//   return (
//     <Box sx={{ p: 0 }}>
//       {/* Header Section */}
//       <Box sx={{ p: 3, pb: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//           <Box>
//             <Typography variant="h6" fontWeight="700" gutterBottom>Resume Library</Typography>
//             <Typography variant="body2" color="text.secondary">Manage and select resumes for AI processing</Typography>
//           </Box>
          
//           <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
//             {selectedResumes.length > 0 && (
//               <Chip label={`${selectedResumes.length} selected`} color="primary" variant="outlined" size="small" />
//             )}
//             {/* <Button 
//               variant="contained"
//               startIcon={<Download />}
//               onClick={onDownloadResumes}
//               disabled={selectedResumes.length === 0}
//               size="medium"
//             >
//               Download Selected
//             </Button> */}
//           </Box>
//         </Box>

//         {/* Filters and Search */}
//         <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
//           <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', flexGrow: 1 }}>
//             <Chip 
//               label={`All (${statusCounts.all})`}
//               onClick={() => onStatusFilterChange("all")}
//               variant={statusFilter === "all" ? "filled" : "outlined"}
//               color="primary"
//               size="small"
//             />
//             <Chip 
//               label={`Pending (${statusCounts.Pending})`}
//               onClick={() => onStatusFilterChange("Pending")}
//               variant={statusFilter === "Pending" ? "filled" : "outlined"}
//               color="warning"
//               size="small"
//             />
//             <Chip 
//               label={`Selected (${statusCounts.Selected})`}
//               onClick={() => onStatusFilterChange("Selected")}
//               variant={statusFilter === "Selected" ? "filled" : "outlined"}
//               color="success"
//               size="small"
//             />
//           </Box>
          
//           <TextField
//             size="small"
//             placeholder="Search candidates..."
//             value={searchTerm}
//             onChange={e => onSearchChange(e.target.value)}
//             InputProps={{ 
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <Search fontSize="small" />
//                 </InputAdornment>
//               ),
//               sx: { borderRadius: 2, minWidth: 250 }
//             }}
//           />
//         </Box>
//       </Box>

//       {/* Resumes Table */}
//       <TableContainer>
//         <Table>
//           <TableHead>
//             <TableRow sx={{ backgroundColor: 'grey.50' }}>
//               <TableCell padding="checkbox" sx={{ pl: 3 }}>
//                 <Checkbox 
//                   checked={selectedResumes.length === displayedResumes.length && displayedResumes.length > 0}
//                   onChange={onSelectAll}
//                   indeterminate={selectedResumes.length > 0 && selectedResumes.length < displayedResumes.length}
//                 />
//               </TableCell>
//               <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Candidate</TableCell>
//               <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Applicant ID</TableCell>
//               <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Contact</TableCell>
//               <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Applied Date</TableCell>
//               <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Status</TableCell>
//               <TableCell align="center" sx={{ fontWeight: 600, fontSize: '0.9rem', pr: 3 }}>Actions</TableCell>
//             </TableRow>
//           </TableHead>
          
//           <TableBody>
//             {displayedResumes.map((resume) => (
//               <TableRow 
//                 key={resume.applicantToken} 
//                 hover
//                 sx={{ 
//                   bgcolor: selectedResumes.includes(resume.applicantToken) ? 
//                     alpha(theme.palette.primary.main, 0.04) : 'inherit',
//                   '&:last-child td': { borderBottom: 0 }
//                 }}
//               >
//                 <TableCell padding="checkbox" sx={{ pl: 3 }}>
//                   <Checkbox 
//                     checked={selectedResumes.includes(resume.applicantToken)}
//                     onChange={() => onResumeSelect(resume.applicantToken)}
//                   />
//                 </TableCell>
                
//                 <TableCell>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                     <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40, fontSize: '0.9rem', fontWeight: 600 }}>
//                       {getInitials(resume.name)}
//                     </Avatar>
//                     <Box>
//                       <Typography fontWeight="600" fontSize="0.9rem">{resume.name}</Typography>
//                       <Typography variant="body2" color="text.secondary" fontSize="0.8rem">
//                         {resume.experience} • {resume.location}
//                       </Typography>
//                       <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5, flexWrap: 'wrap' }}>
//                         {resume.skills.slice(0, 2).map((skill, idx) => (
//                           <Chip key={idx} label={skill} size="small" variant="outlined" sx={{ height: 20, fontSize: '0.7rem' }} />
//                         ))}
//                         {resume.skills.length > 2 && (
//                           <Chip label={`+${resume.skills.length - 2}`} size="small" variant="outlined" sx={{ height: 20, fontSize: '0.7rem' }} />
//                         )}
//                       </Box>
//                     </Box>
//                   </Box>
//                 </TableCell>

//                 <TableCell>
//                   <Chip label={resume.applicantToken} size="small" variant="outlined" color="primary" sx={{ fontWeight: 500 }} />
//                 </TableCell>

//                 <TableCell>
//                   <Box>
//                     <Typography variant="body2" fontSize="0.9rem" noWrap>{resume.email}</Typography>
//                     <Typography variant="caption" color="text.secondary" noWrap>{resume.phone}</Typography>
//                   </Box>
//                 </TableCell>
                
//                 <TableCell>
//                   <Box>
//                     <Typography variant="body2" fontSize="0.9rem" noWrap>
//                       {new Date(resume.appliedDate).toLocaleDateString()}
//                     </Typography>
//                     <Typography variant="caption" color="text.secondary">
//                       {new Date(resume.appliedDate).toLocaleDateString('en-US', { weekday: 'short' })}
//                     </Typography>
//                   </Box>
//                 </TableCell>
                
//                 <TableCell>
//                   <Chip 
//                     label={resume.status} 
//                     color={getStatusColor(resume.status)} 
//                     size="small"
//                     sx={{ fontWeight: 500, minWidth: 80 }}
//                   />
//                 </TableCell>
                
//                 <TableCell align="center" sx={{ pr: 3 }}>
//                   <IconButton 
//                     onClick={() => onPreview(resume)}
//                     color="primary"
//                     size="small"
//                     sx={{ 
//                       bgcolor: 'primary.light',
//                       '&:hover': { bgcolor: 'primary.main', color: 'white' }
//                     }}
//                   >
//                     <Visibility fontSize="small" />
//                   </IconButton>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>
      
//       {displayedResumes.length === 0 ? (
//         <Box sx={{ textAlign: 'center', py: 6 }}>
//           <FolderOpen sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
//           <Typography variant="h6" color="text.secondary" gutterBottom>No resumes found</Typography>
//           <Typography variant="body2" color="text.secondary">
//             {searchTerm || statusFilter !== "all" ? "Try adjusting your search or filters" : "No resumes available for the selected job position"}
//           </Typography>
//         </Box>
//       ) : (
//         <TablePagination
//           rowsPerPageOptions={[5, 10, 25]}
//           component="div"
//           count={filteredResumesCount}
//           rowsPerPage={rowsPerPage}
//           page={page}
//           onPageChange={onPageChange}
//           onRowsPerPageChange={onRowsPerPageChange}
//           sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
//         />
//       )}
//     </Box>
//   );
// };

// export default ResumeLibraryTab;


import React, { useState, useEffect } from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Typography,
  TextField,
  InputAdornment,
  Chip,
  Checkbox,
  IconButton,
  Avatar,
  Button,
  useTheme,
  alpha,
  CircularProgress,
  Alert,
  Snackbar
} from "@mui/material";
import { Search, Visibility, Download, FolderOpen } from "@mui/icons-material";

const ResumeLibraryTab = ({
  jobCode,
  displayedResumes = [],
  selectedResumes = [],
  onResumeSelect,
  onSelectAll,
  onPreview,
  onDownloadResumes,
  searchTerm = '',
  onSearchChange,
  statusFilter = 'all',
  onStatusFilterChange,
  statusCounts = {
    all: 0,
    Pending: 0,
    Selected: 0,
    Rejected: 0
  },
  page = 0,
  rowsPerPage = 5,
  onPageChange,
  onRowsPerPageChange,
  filteredResumesCount = 0,
  theme,
  loading = false
}) => {
  const [internalSearchTerm, setInternalSearchTerm] = useState(searchTerm);
  const [error, setError] = useState('');

  // Use the data passed from parent component - NO API CALLS HERE
  const applicationsToDisplay = displayedResumes;
  const totalCount = filteredResumesCount;

  // Filter applications when search term or status filter changes
  useEffect(() => {
    // Reset to first page when filters change
    onPageChange(null, 0);
  }, [internalSearchTerm, statusFilter, onPageChange]);

  const handleSearchChange = (value) => {
    setInternalSearchTerm(value);
    if (onSearchChange) {
      onSearchChange(value);
    }
  };

  const handleSelectAll = (event) => {
    if (!onSelectAll) return;
    
    const currentPageTokens = applicationsToDisplay.map(item => item.applicantToken);
    
    if (event.target.checked) {
      onSelectAll(currentPageTokens);
    } else {
      onSelectAll([]);
    }
  };

  const handleResumeSelect = (applicantToken) => {
    if (onResumeSelect) {
      onResumeSelect(applicantToken);
    }
  };

  const handlePreview = (application) => {
    if (onPreview) {
      onPreview(application);
    }
  };

  const handleDownload = () => {
    if (onDownloadResumes) {
      onDownloadResumes();
    }
  };

  const handleCloseError = () => {
    setError('');
  };

  const getStatusColor = (status) => {
    const colorMap = { 
      Selected: "success", 
      Rejected: "error", 
      Pending: "warning" 
    };
    return colorMap[status] || "default";
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  // Determine if all items on current page are selected
  const currentPageTokens = applicationsToDisplay.map(item => item.applicantToken);
  const allSelected = currentPageTokens.length > 0 && 
                     currentPageTokens.every(token => selectedResumes.includes(token));
  const someSelected = currentPageTokens.some(token => selectedResumes.includes(token)) && !allSelected;

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading applications...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 0 }}>
      {/* Error Snackbar */}
      <Snackbar open={!!error} autoHideDuration={6000} onClose={handleCloseError}>
        <Alert onClose={handleCloseError} severity="error" sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>

      {/* Header Section */}
      <Box sx={{ p: 3, pb: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h6" fontWeight="700" gutterBottom>
              Resume Library
              {jobCode && (
                <Chip 
                  label={`Job: ${jobCode}`} 
                  size="small" 
                  color="primary" 
                  variant="outlined"
                  sx={{ ml: 2, fontWeight: 500 }}
                />
              )}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {jobCode 
                ? `Managing applications for selected job position` 
                : 'Manage and select resumes for AI processing'
              }
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            {selectedResumes.length > 0 && (
              <Chip 
                label={`${selectedResumes.length} selected`} 
                color="primary" 
                variant="outlined" 
                size="small" 
              />
            )}
            <Button 
              variant="outlined"
              startIcon={<Download />}
              onClick={handleDownload}
              disabled={selectedResumes.length === 0}
              size="medium"
            >
              Download Selected
            </Button>
          </Box>
        </Box>

        {/* Filters and Search */}
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', flexGrow: 1 }}>
            <Chip 
              label={`All (${statusCounts.all})`}
              onClick={() => onStatusFilterChange && onStatusFilterChange("all")}
              variant={statusFilter === "all" ? "filled" : "outlined"}
              color="primary"
              size="small"
            />
            <Chip 
              label={`Pending (${statusCounts.Pending})`}
              onClick={() => onStatusFilterChange && onStatusFilterChange("Pending")}
              variant={statusFilter === "Pending" ? "filled" : "outlined"}
              color="warning"
              size="small"
            />
            <Chip 
              label={`Selected (${statusCounts.Selected})`}
              onClick={() => onStatusFilterChange && onStatusFilterChange("Selected")}
              variant={statusFilter === "Selected" ? "filled" : "outlined"}
              color="success"
              size="small"
            />
            <Chip 
              label={`Rejected (${statusCounts.Rejected})`}
              onClick={() => onStatusFilterChange && onStatusFilterChange("Rejected")}
              variant={statusFilter === "Rejected" ? "filled" : "outlined"}
              color="error"
              size="small"
            />
          </Box>
          
          <TextField
            size="small"
            placeholder="Search candidates..."
            value={internalSearchTerm}
            onChange={e => handleSearchChange(e.target.value)}
            InputProps={{ 
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" />
                </InputAdornment>
              ),
              sx: { borderRadius: 2, minWidth: 250 }
            }}
          />
        </Box>
      </Box>

      {/* Applications Table */}
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'grey.50' }}>
              <TableCell padding="checkbox" sx={{ pl: 3 }}>
                <Checkbox 
                  checked={allSelected}
                  onChange={handleSelectAll}
                  indeterminate={someSelected}
                  disabled={applicationsToDisplay.length === 0}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Candidate</TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Applicant ID</TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Contact</TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Applied Date</TableCell>
              <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Status</TableCell>
              <TableCell align="center" sx={{ fontWeight: 600, fontSize: '0.9rem', pr: 3 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          
          <TableBody>
            {applicationsToDisplay.map((application) => (
              <TableRow 
                key={application.applicantToken} 
                hover
                sx={{ 
                  bgcolor: selectedResumes.includes(application.applicantToken) ? 
                    alpha(theme.palette.primary.main, 0.04) : 'inherit',
                  '&:last-child td': { borderBottom: 0 }
                }}
              >
                <TableCell padding="checkbox" sx={{ pl: 3 }}>
                  <Checkbox 
                    checked={selectedResumes.includes(application.applicantToken)}
                    onChange={() => handleResumeSelect(application.applicantToken)}
                  />
                </TableCell>
                
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ 
                      bgcolor: 'primary.main', 
                      width: 40, 
                      height: 40, 
                      fontSize: '0.9rem', 
                      fontWeight: 600 
                    }}>
                      {getInitials(application.name)}
                    </Avatar>
                    <Box>
                      <Typography fontWeight="600" fontSize="0.9rem">
                        {application.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" fontSize="0.8rem">
                        {application.experience} • {application.location}
                      </Typography>
                      {application.skills && application.skills.length > 0 && (
                        <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5, flexWrap: 'wrap' }}>
                          {application.skills.slice(0, 2).map((skill, idx) => (
                            <Chip 
                              key={idx} 
                              label={skill} 
                              size="small" 
                              variant="outlined" 
                              sx={{ height: 20, fontSize: '0.7rem' }} 
                            />
                          ))}
                          {application.skills.length > 2 && (
                            <Chip 
                              label={`+${application.skills.length - 2}`} 
                              size="small" 
                              variant="outlined" 
                              sx={{ height: 20, fontSize: '0.7rem' }} 
                            />
                          )}
                        </Box>
                      )}
                    </Box>
                  </Box>
                </TableCell>

                <TableCell>
                  <Chip 
                    label={application.applicantToken} 
                    size="small" 
                    variant="outlined" 
                    color="primary" 
                    sx={{ fontWeight: 500 }} 
                  />
                </TableCell>

                <TableCell>
                  <Box>
                    <Typography variant="body2" fontSize="0.9rem" noWrap>
                      {application.email}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" noWrap>
                      {application.phone}
                    </Typography>
                  </Box>
                </TableCell>
                
                <TableCell>
                  <Box>
                    <Typography variant="body2" fontSize="0.9rem" noWrap>
                      {new Date(application.appliedDate).toLocaleDateString()}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(application.appliedDate).toLocaleDateString('en-US', { weekday: 'short' })}
                    </Typography>
                  </Box>
                </TableCell>
                
                <TableCell>
                  <Chip 
                    label={application.status} 
                    color={getStatusColor(application.status)} 
                    size="small"
                    sx={{ fontWeight: 500, minWidth: 80 }}
                  />
                </TableCell>
                
                <TableCell align="center" sx={{ pr: 3 }}>
                  <IconButton 
                    onClick={() => handlePreview(application)}
                    color="primary"
                    size="small"
                    sx={{ 
                      bgcolor: 'primary.light',
                      '&:hover': { bgcolor: 'primary.main', color: 'white' }
                    }}
                  >
                    <Visibility fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      
      {applicationsToDisplay.length === 0 && !loading ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <FolderOpen sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {jobCode 
              ? 'No applications found for this job' 
              : 'No applications found'
            }
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {internalSearchTerm || statusFilter !== "all" 
              ? "Try adjusting your search or filters" 
              : "No applications available for the selected job position"
            }
          </Typography>
        </Box>
      ) : (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={totalCount}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={onPageChange}
          onRowsPerPageChange={onRowsPerPageChange}
          sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
        />
      )}
    </Box>
  );
};

export default ResumeLibraryTab;