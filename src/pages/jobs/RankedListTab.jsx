import React from 'react';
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
  Chip,
  IconButton,
  Avatar,
  LinearProgress,
  Button
} from "@mui/material";
import { Visibility, CheckCircle, Cancel, Star, TrendingUp, FilterList, FormatListNumbered } from "@mui/icons-material";

const RankedListTab = ({
  displayedRankingList,
  onPreview,
  onStatusChange,
  scoreFilter,
  onScoreFilterChange,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  filteredRankingListCount,
  theme
}) => {
  const getStatusColor = (status) => ({ 
    Selected: "success", 
    Rejected: "error", 
    Pending: "warning" 
  }[status] || "default");

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <Box sx={{ p: 0 }}>
      {/* Header Section */}
      <Box sx={{ p: 3, pb: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h6" fontWeight="700" gutterBottom>AI Ranked Candidates</Typography>
            <Typography variant="body2" color="text.secondary">Candidates ranked by AI score (Highest to Lowest)</Typography>
          </Box>
          <Chip label={`${filteredRankingListCount} candidates ranked`} color="primary" variant="outlined" />
        </Box>

        {/* Score Filters */}
        <Box>
          <Typography variant="subtitle2" fontWeight="600" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FilterList fontSize="small" /> Filter by Score
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Chip label="All Scores" onClick={() => onScoreFilterChange("all")} variant={scoreFilter === "all" ? "filled" : "outlined"} color="primary" size="small" />
            <Chip label="Excellent (90-100)" onClick={() => onScoreFilterChange("excellent")} variant={scoreFilter === "excellent" ? "filled" : "outlined"} color="success" size="small" />
            <Chip label="Good (80-89)" onClick={() => onScoreFilterChange("good")} variant={scoreFilter === "good" ? "filled" : "outlined"} color="info" size="small" />
            <Chip label="Average (70-79)" onClick={() => onScoreFilterChange("average")} variant={scoreFilter === "average" ? "filled" : "outlined"} color="warning" size="small" />
            <Chip label="Poor (<70)" onClick={() => onScoreFilterChange("poor")} variant={scoreFilter === "poor" ? "filled" : "outlined"} color="error" size="small" />
          </Box>
        </Box>
      </Box>

      {displayedRankingList.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <FormatListNumbered sx={{ fontSize: 64, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>No rankings available</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {scoreFilter !== "all" ? "No candidates match the selected score filter" : "Process resumes with AI to generate rankings"}
          </Typography>
          {scoreFilter !== "all" && (
            <Button variant="outlined" onClick={() => onScoreFilterChange("all")}>Clear Filter</Button>
          )}
        </Box>
      ) : (
        <>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'grey.50' }}>
                  <TableCell sx={{ pl: 3, fontWeight: 600, fontSize: '0.9rem' }}>Rank</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Candidate</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>AI Score</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Match %</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Experience</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.9rem' }}>Status</TableCell>
                  <TableCell align="center" sx={{ pr: 3, fontWeight: 600, fontSize: '0.9rem' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              
              <TableBody>
                {displayedRankingList.map(resume => (
                  <TableRow key={resume.applicantToken} hover>
                    <TableCell sx={{ pl: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip 
                          label={`#${resume.rank}`}
                          color={resume.rank === 1 ? "primary" : resume.rank === 2 ? "secondary" : "default"}
                          variant="filled"
                          size="small"
                          sx={{ fontWeight: 600, minWidth: 50 }}
                        />
                        {resume.rank <= 3 && <Star sx={{ color: '#FFD700', fontSize: 18 }} />}
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                          {getInitials(resume.name)}
                        </Avatar>
                        <Box>
                          <Typography fontWeight="600" fontSize="0.9rem">{resume.name}</Typography>
                          <Typography variant="body2" color="text.secondary" fontSize="0.8rem">{resume.email}</Typography>
                          <Typography variant="caption" color="text.secondary" fontSize="0.7rem">{resume.applicantToken}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography fontWeight="600" color="primary" fontSize="0.9rem">{resume.score}</Typography>
                        <LinearProgress 
                          variant="determinate" 
                          value={resume.score} 
                          sx={{ 
                            width: 60, height: 6, borderRadius: 3, bgcolor: 'grey.200',
                            '& .MuiLinearProgress-bar': {
                              bgcolor: resume.score >= 90 ? 'success.main' : 
                                      resume.score >= 80 ? 'info.main' :
                                      resume.score >= 70 ? 'warning.main' : 'error.main'
                            }
                          }}
                        />
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <TrendingUp sx={{ fontSize: 16, color: 'success.main' }} />
                        <Typography fontWeight="600" color="primary" fontSize="0.9rem">{resume.matchPercentage}%</Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" fontSize="0.9rem">{resume.experience}</Typography>
                    </TableCell>
                    
                    <TableCell>
                      <Chip 
                        label={resume.status} 
                        color={getStatusColor(resume.status)} 
                        size="small"
                        sx={{ fontWeight: 500, minWidth: 80 }}
                      />
                    </TableCell>
                    
                    <TableCell align="center" sx={{ pr: 3 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                        <IconButton 
                          onClick={() => onPreview(resume)}
                          color="primary"
                          size="small"
                          sx={{ bgcolor: 'primary.light', '&:hover': { bgcolor: 'primary.main', color: 'white' } }}
                        >
                          <Visibility fontSize="small" />
                        </IconButton>
                        <IconButton 
                          onClick={() => onStatusChange(resume.applicantToken, "Selected")}
                          color="success"
                          size="small"
                          sx={{ bgcolor: 'success.light', '&:hover': { bgcolor: 'success.main', color: 'white' } }}
                        >
                          <CheckCircle fontSize="small" />
                        </IconButton>
                        <IconButton 
                          onClick={() => onStatusChange(resume.applicantToken, "Rejected")}
                          color="error"
                          size="small"
                          sx={{ bgcolor: 'error.light', '&:hover': { bgcolor: 'error.main', color: 'white' } }}
                        >
                          <Cancel fontSize="small" />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredRankingListCount}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={onPageChange}
            onRowsPerPageChange={onRowsPerPageChange}
            sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
          />
        </>
      )}
    </Box>
  );
};

export default RankedListTab;