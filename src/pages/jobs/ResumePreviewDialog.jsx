import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Grid,
  Card,
  Typography,
  Avatar,
  Chip,
  Button,
  IconButton,
  Stack
} from "@mui/material";
import { 
  Close, Email, Phone, LocationOn, Description, Code, Build, 
  PictureAsPdf, Download, CheckCircle, Warning, TrendingUp 
} from "@mui/icons-material";

const ResumePreviewDialog = ({ 
  open, 
  onClose, 
  selectedResume, 
  currentTab, 
  onStatusChange 
}) => {
  if (!selectedResume) return null;

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="lg" 
      fullWidth
      scroll="paper"
      PaperProps={{ sx: { borderRadius: 2, background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' } }}
    >
      <DialogTitle sx={{ 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 2, pt: 3, px: 3,
        background: 'white', borderBottom: '1px solid', borderColor: 'divider'
      }}>
        <Typography variant="h5" fontWeight="800" color="primary.main">
          {currentTab === 2 ? "AI Analysis Report" : "Candidate Profile"}
        </Typography>
        <IconButton onClick={onClose} size="small" sx={{ border: '1px solid', borderColor: 'divider' }}>
          <Close />
        </IconButton>
      </DialogTitle>
      
      <DialogContent sx={{ p: 0 }}>
        <Box sx={{ p: 3 }}>
          <Grid container spacing={3}>
            {/* Left Column: Candidate Profile Card */}
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 3, height: 'fit-content', position: 'sticky', top: 20, boxShadow: 3 }}>
                {/* Profile Header */}
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', width: 100, height: 100, fontSize: '2rem', fontWeight: '700', mx: 'auto', mb: 2 }}>
                    {getInitials(selectedResume.name)}
                  </Avatar>
                  <Typography variant="h6" fontWeight="800" gutterBottom>{selectedResume.name}</Typography>
                  <Chip label={selectedResume.experience} color="primary" variant="outlined" size="small" sx={{ fontWeight: 600 }} />
                </Box>

                {/* Contact Information */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box component="span" sx={{ width: 4, height: 4, bgcolor: 'primary.main', borderRadius: '50%', mr: 1 }} />
                    Contact Information
                  </Typography>
                  <Stack spacing={1.5}>
                    <Box sx={{ display: 'flex', alignItems: 'center', p: 1.5, borderRadius: 1, bgcolor: 'grey.50' }}>
                      <Email sx={{ fontSize: 18, mr: 1.5, color: 'primary.main' }} />
                      <Typography variant="body2" fontWeight="500">{selectedResume.email}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', p: 1.5, borderRadius: 1, bgcolor: 'grey.50' }}>
                      <Phone sx={{ fontSize: 18, mr: 1.5, color: 'primary.main' }} />
                      <Typography variant="body2" fontWeight="500">{selectedResume.phone}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', p: 1.5, borderRadius: 1, bgcolor: 'grey.50' }}>
                      <LocationOn sx={{ fontSize: 18, mr: 1.5, color: 'primary.main' }} />
                      <Typography variant="body2" fontWeight="500">{selectedResume.location}</Typography>
                    </Box>
                  </Stack>
                </Box>

                {/* Education */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box component="span" sx={{ width: 4, height: 4, bgcolor: 'primary.main', borderRadius: '50%', mr: 1 }} />
                    Education
                  </Typography>
                  <Card variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
                    <Typography variant="body2" fontWeight="500">{selectedResume.education}</Typography>
                  </Card>
                </Box>

                {/* Applied Position */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box component="span" sx={{ width: 4, height: 4, bgcolor: 'primary.main', borderRadius: '50%', mr: 1 }} />
                    Applied Position
                  </Typography>
                  <Card variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
                    <Typography variant="body2" fontWeight="600" gutterBottom>{selectedResume.jobTitle}</Typography>
                    <Typography variant="caption" color="text.secondary" fontWeight="500">
                      {selectedResume.jobId} • {selectedResume.department}
                    </Typography>
                  </Card>
                </Box>

                {/* AI Score Card */}
                {currentTab === 2 && selectedResume.score && (
                  <Box sx={{ p: 2.5, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: 2, color: 'white', textAlign: 'center' }}>
                    <Typography variant="subtitle1" fontWeight="700" gutterBottom>AI Analysis Score</Typography>
                    <Box sx={{ textAlign: 'center', mb: 2 }}>
                      <Typography variant="h2" fontWeight="800" sx={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                        {selectedResume.score}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>Overall Score /100</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Box>
                        <Typography variant="body2" fontWeight="600">Match</Typography>
                        <Typography variant="body1" fontWeight="700">{selectedResume.matchPercentage}%</Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" fontWeight="600">Rank</Typography>
                        <Chip label={`#${selectedResume.rank}`} color="primary" size="small" sx={{ fontWeight: 800, bgcolor: 'white', color: 'primary.main' }} />
                      </Box>
                    </Box>
                  </Box>
                )}
              </Card>
            </Grid>

            {/* Right Column: Professional Details */}
            <Grid item xs={12} md={8}>
              <Stack spacing={3}>
                {/* Main Content Card */}
                <Card sx={{ p: 3, boxShadow: 3 }}>
                  <Stack spacing={3}>
                    {/* Professional Summary */}
                    {selectedResume.summary && (
                      <Box>
                        <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: 'primary.main' }}>
                          <Description sx={{ fontSize: 20, mr: 1 }} /> Professional Summary
                        </Typography>
                        <Card variant="outlined" sx={{ p: 2.5, bgcolor: 'grey.50' }}>
                          <Typography variant="body1" lineHeight={1.6}>{selectedResume.summary}</Typography>
                        </Card>
                      </Box>
                    )}

                    {/* Skills & Technologies */}
                    {selectedResume.skills && selectedResume.skills.length > 0 && (
                      <Box>
                        <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: 'primary.main' }}>
                          <Code sx={{ fontSize: 20, mr: 1 }} /> Skills & Technologies
                        </Typography>
                        <Card variant="outlined" sx={{ p: 2.5, bgcolor: 'grey.50' }}>
                          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            {selectedResume.skills.map((skill, index) => (
                              <Chip key={index} label={skill} color="primary" size="medium" sx={{ fontWeight: 600 }} />
                            ))}
                          </Box>
                        </Card>
                      </Box>
                    )}

                    {/* API Raw Data */}
                    {selectedResume.rawApiData && (
                      <Box>
                        <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: 'primary.main' }}>
                          <Build sx={{ fontSize: 20, mr: 1 }} /> Parsed Resume Data
                        </Typography>
                        <Card variant="outlined" sx={{ p: 2.5, bgcolor: 'grey.50' }}>
                          <Typography variant="body2" fontWeight="600" gutterBottom>Source: {selectedResume.rawApiData.source}</Typography>
                          <Typography variant="body2" gutterBottom>File: {selectedResume.rawApiData.file_name}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            Parsed on: {new Date(selectedResume.rawApiData.parsed_date).toLocaleString()}
                          </Typography>
                        </Card>
                      </Box>
                    )}
                  </Stack>
                </Card>

                {/* AI Analysis Section */}
                {currentTab === 2 && selectedResume.aiAnalysis && (
                  <Card sx={{ p: 3, boxShadow: 3 }}>
                    <Typography variant="h6" fontWeight="800" gutterBottom color="primary.main">🤖 AI Analysis Report</Typography>
                    
                    {/* AI Recommendation */}
                    <Box sx={{ mb: 3 }}>
                      <Card sx={{ 
                        p: 2.5, 
                        bgcolor: selectedResume.aiAnalysis.recommendation.includes('Recommended') ? 'success.light' : 
                                selectedResume.aiAnalysis.recommendation.includes('Consider') ? 'warning.light' : 'error.light',
                        border: 'none', boxShadow: 2
                      }}>
                        <Typography variant="subtitle1" fontWeight="700" gutterBottom>🎯 AI Recommendation</Typography>
                        <Typography variant="body1" fontWeight="600" sx={{ mb: 1 }}>{selectedResume.aiAnalysis.recommendation}</Typography>
                        <Typography variant="body2">{selectedResume.aiAnalysis.notes}</Typography>
                      </Card>
                    </Box>

                    <Grid container spacing={3}>
                      {/* Strengths */}
                      <Grid item xs={12} md={6}>
                        <Box>
                          <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                            <TrendingUp sx={{ fontSize: 20, mr: 1, color: 'success.main' }} /> Key Strengths
                          </Typography>
                          <Card variant="outlined" sx={{ p: 2.5 }}>
                            <Stack spacing={1}>
                              {selectedResume.aiAnalysis.strengths && selectedResume.aiAnalysis.strengths.map((strength, index) => (
                                <Box key={index} sx={{ display: 'flex', alignItems: 'center' }}>
                                  <CheckCircle sx={{ fontSize: 18, mr: 1.5, color: 'success.main' }} />
                                  <Typography variant="body2" fontWeight="500">{strength}</Typography>
                                </Box>
                              ))}
                            </Stack>
                          </Card>
                        </Box>
                      </Grid>

                      {/* Areas for Improvement */}
                      <Grid item xs={12} md={6}>
                        <Box>
                          <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                            <Build sx={{ fontSize: 20, mr: 1, color: 'warning.main' }} /> Areas for Improvement
                          </Typography>
                          <Card variant="outlined" sx={{ p: 2.5 }}>
                            <Stack spacing={1}>
                              {selectedResume.aiAnalysis.improvements && selectedResume.aiAnalysis.improvements.map((improvement, index) => (
                                <Box key={index} sx={{ display: 'flex', alignItems: 'center' }}>
                                  <Warning sx={{ fontSize: 18, mr: 1.5, color: 'warning.main' }} />
                                  <Typography variant="body2" fontWeight="500">{improvement}</Typography>
                                </Box>
                              ))}
                            </Stack>
                          </Card>
                        </Box>
                      </Grid>
                    </Grid>
                  </Card>
                )}

                {/* Resume Document */}
                <Card sx={{ p: 3, boxShadow: 3 }}>
                  <Typography variant="subtitle1" fontWeight="700" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <PictureAsPdf sx={{ fontSize: 20, mr: 1, color: 'error.main' }} /> Resume Document
                  </Typography>
                  <Card variant="outlined" sx={{ p: 2.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: 'error.main', width: 48, height: 48 }}><PictureAsPdf /></Avatar>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="body1" fontWeight="700">{selectedResume.resume}</Typography>
                        <Typography variant="caption" color="text.secondary" fontWeight="500">
                          Applied on {new Date(selectedResume.appliedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </Typography>
                      </Box>
                      <Button variant="contained" size="medium" startIcon={<Download />} sx={{ fontWeight: 600, px: 3 }}>
                        Download
                      </Button>
                    </Box>
                  </Card>
                </Card>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ p: 3, pt: 2, background: 'white', borderTop: '1px solid', borderColor: 'divider' }}>
        <Button onClick={onClose} variant="outlined" sx={{ fontWeight: 600, px: 3 }}>Close</Button>
        <Button 
          variant="contained"
          onClick={() => {
            onStatusChange(selectedResume.applicantToken, "Selected");
            onClose();
          }}
          sx={{ fontWeight: 600, px: 4, boxShadow: 2 }}
        >
          Select Candidate
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ResumePreviewDialog;