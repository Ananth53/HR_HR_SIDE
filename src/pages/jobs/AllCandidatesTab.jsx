// components/AllCandidatesTab.js
import React from 'react';
import {
  Box,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Typography,
  Avatar,
  Chip,
  Stack,
  Button,
  Alert,
  CircularProgress
} from '@mui/material';

const AllCandidatesTab = ({ 
  candidates, 
  jobs, 
  loading, 
  onSelectCandidate, 
  onRejectCandidate,
  getRankingColor 
}) => {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress size={40} />
      </Box>
    );
  }

  if (candidates.length === 0) {
    return (
      <Alert severity="info" sx={{ mx: 3, my: 2 }}>
        No candidates found for the selected criteria.
      </Alert>
    );
  }

  return (
    <TableContainer>
      <Table sx={{ minWidth: 650 }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Candidate</TableCell>
            <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Contact</TableCell>
            <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Skills</TableCell>
            <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Experience</TableCell>
            <TableCell align="center" sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Ranking</TableCell>
            <TableCell align="center" sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {candidates.map((candidate) => (
            <TableRow 
              key={candidate.id} 
              hover
              sx={{ 
                '&:last-child td, &:last-child th': { border: 0 },
                '&:hover': { backgroundColor: '#f8f9fa' }
              }}
            >
              <TableCell sx={{ py: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar 
                    sx={{ 
                      width: 44, 
                      height: 44, 
                      bgcolor: '#1976d2',
                      fontSize: '0.9rem',
                      fontWeight: '500'
                    }}
                  >
                    {candidate.name.split(' ').map(n => n[0]).join('')}
                  </Avatar>
                  <Box>
                    <Typography variant="body1" fontWeight="500">
                      {candidate.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {jobs.find(job => job.id === candidate.jobId)?.title}
                    </Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell sx={{ py: 2 }}>
                <Box>
                  <Typography variant="body1" sx={{ mb: 0.5 }}>
                    {candidate.email}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {candidate.phone}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell sx={{ py: 2 }}>
                <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                  {candidate.skills.slice(0, 3).map((skill, index) => (
                    <Chip 
                      key={index} 
                      label={skill} 
                      size="small" 
                      variant="outlined"
                      sx={{ 
                        height: 26, 
                        fontSize: '0.75rem',
                        mb: 0.5
                      }}
                    />
                  ))}
                  {candidate.skills.length > 3 && (
                    <Chip 
                      label={`+${candidate.skills.length - 3}`} 
                      size="small"
                      sx={{ 
                        height: 26, 
                        fontSize: '0.75rem',
                        mb: 0.5
                      }}
                    />
                  )}
                </Stack>
              </TableCell>
              <TableCell sx={{ py: 2 }}>
                <Typography variant="body1">
                  {candidate.experience}
                </Typography>
              </TableCell>
              <TableCell align="center" sx={{ py: 2 }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 64,
                    height: 30,
                    borderRadius: 1.5,
                    backgroundColor: getRankingColor(candidate.ranking),
                    color: 'white',
                    fontSize: '0.8rem',
                    fontWeight: '600'
                  }}
                >
                  {candidate.ranking}%
                </Box>
              </TableCell>
              <TableCell align="center" sx={{ py: 2 }}>
                <Stack direction="row" spacing={1.5} justifyContent="center">
                  <Button
                    variant="contained"
                    color="success"
                    size="small"
                    onClick={() => onSelectCandidate(candidate.id)}
                    sx={{ 
                      minWidth: 90,
                      fontSize: '0.8rem',
                      textTransform: 'none',
                      py: 0.8,
                      fontWeight: '500'
                    }}
                  >
                    Select
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => onRejectCandidate(candidate.id)}
                    sx={{ 
                      minWidth: 90,
                      fontSize: '0.8rem',
                      textTransform: 'none',
                      py: 0.8,
                      fontWeight: '500'
                    }}
                  >
                    Reject
                  </Button>
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default AllCandidatesTab;