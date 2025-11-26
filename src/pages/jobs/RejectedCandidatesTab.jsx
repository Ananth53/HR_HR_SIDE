// components/RejectedCandidatesTab.js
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
  Alert
} from '@mui/material';

const RejectedCandidatesTab = ({ candidates, jobs, getRankingColor }) => {
  if (candidates.length === 0) {
    return (
      <Alert severity="info" sx={{ mx: 3, my: 2 }}>
        No rejected candidates.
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
            <TableCell sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Ranking</TableCell>
            <TableCell align="center" sx={{ fontWeight: '600', fontSize: '0.9rem', py: 2 }}>Status</TableCell>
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
                      bgcolor: '#757575',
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
                </Stack>
              </TableCell>
              <TableCell sx={{ py: 2 }}>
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
                <Chip
                  label="Rejected"
                  size="small"
                  sx={{ 
                    height: 26,
                    fontSize: '0.75rem',
                    backgroundColor: '#F44336',
                    color: 'white',
                    fontWeight: '500'
                  }}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default RejectedCandidatesTab;