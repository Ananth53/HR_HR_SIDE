import React from 'react';
import { Box, Card, Typography, Avatar, Chip } from "@mui/material";
import { Work } from "@mui/icons-material";

const JobDetailsCard = ({ selectedJobData }) => {
  if (!selectedJobData) return null;

  return (
    <Card sx={{ p: 3, mb: 3, borderRadius: 3, bgcolor: 'primary.light', boxShadow: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
              <Work />
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight="700">{selectedJobData.title}</Typography>
              <Typography variant="body1" color="text.secondary">
                {selectedJobData.department} • {selectedJobData.location}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
            <Chip label={`${selectedJobData.applicantsCount} Applicants`} color="primary" variant="outlined" size="small" />
            <Chip label={selectedJobData.type} color="secondary" variant="outlined" size="small" />
            <Chip label={selectedJobData.status} color="success" variant="filled" size="small" />
          </Box>
        </Box>
        <Box sx={{ textAlign: 'right' }}>
          <Typography variant="caption" color="text.secondary" display="block">Job ID</Typography>
          <Typography variant="body1" fontWeight="600">{selectedJobData.id}</Typography>
        </Box>
      </Box>
    </Card>
  );
};

export default JobDetailsCard;