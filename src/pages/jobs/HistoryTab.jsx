import React from 'react';
import { Box, Grid, Card, Typography, Avatar, Chip, Button } from "@mui/material";
import { AutoAwesome, History } from "@mui/icons-material";

const HistoryTab = ({ aiSortHistory, onHistoryView }) => {
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h6" fontWeight="700" gutterBottom>Analysis History</Typography>
          <Typography variant="body2" color="text.secondary">Complete history of all AI processing sessions</Typography>
        </Box>
        <Chip label={`${aiSortHistory.length} total sessions`} color="primary" variant="outlined" />
      </Box>

      {aiSortHistory.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <History sx={{ fontSize: 48, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
          <Typography variant="body2" color="text.secondary">No analysis history found</Typography>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {aiSortHistory.map((history) => (
            <Grid item xs={12} key={history.id}>
              <Card sx={{ p: 2, borderRadius: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main' }}><AutoAwesome /></Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <Box>
                        <Typography variant="h6" fontWeight="600">{history.jobTitle}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {history.jobId} • {history.department} • {history.date}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                        <Chip label={history.status} color="success" size="small" />
                        <Button variant="outlined" size="small" onClick={() => onHistoryView(history)}>
                          View Details
                        </Button>
                      </Box>
                    </Box>
                    
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                      <Grid item xs={12} sm={6} md={3}>
                        <Typography variant="body2" color="text.secondary">Resumes Processed</Typography>
                        <Typography variant="h6" fontWeight="600" color="primary">{history.resumesProcessed}</Typography>
                      </Grid>
                      <Grid item xs={12} sm={6} md={3}>
                        <Typography variant="body2" color="text.secondary">Top Candidate</Typography>
                        <Typography variant="body2" fontWeight="600">{history.topCandidate}</Typography>
                      </Grid>
                      <Grid item xs={12} sm={6} md={3}>
                        <Typography variant="body2" color="text.secondary">Average Score</Typography>
                        <Typography variant="body2" fontWeight="600">{history.avgScore}/100</Typography>
                      </Grid>
                      <Grid item xs={12} sm={6} md={3}>
                        <Typography variant="body2" color="text.secondary">Processing Time</Typography>
                        <Typography variant="body2" fontWeight="600">{history.processingTime}</Typography>
                      </Grid>
                    </Grid>
                  </Box>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default HistoryTab;