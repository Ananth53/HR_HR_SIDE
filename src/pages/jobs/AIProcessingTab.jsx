import React from 'react';
import {
  Box,
  Grid,
  Card,
  Typography,
  TextField,
  Button,
  IconButton,
  Avatar,
  LinearProgress
} from "@mui/material";
import { CloudUpload, PictureAsPdf, Close, Person, AutoAwesome } from "@mui/icons-material";

const AIProcessingTab = ({
  uploadedFiles,
  onFileUpload,
  onRemoveFile,
  onDrag,
  onDrop,
  dragActive,
  jobDescription,
  onJobDescriptionChange,
  selectedResumes,
  resumes,
  onBackToLibrary,
  onStartAIAnalysis,
  theme
}) => {
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" fontWeight="700" gutterBottom>AI Resume Processing</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Upload resumes or process selected candidates with AI analysis
      </Typography>

      <Grid container spacing={3}>
        {/* Upload Section */}
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3, height: '100%', borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom fontWeight="600">Upload New Resumes</Typography>
            
            <Box
              onDragEnter={onDrag}
              onDragLeave={onDrag}
              onDragOver={onDrag}
              onDrop={onDrop}
              sx={{
                border: `2px dashed ${dragActive ? theme.palette.primary.main : theme.palette.grey[300]}`,
                borderRadius: 2,
                p: 4,
                textAlign: 'center',
                bgcolor: dragActive ? theme.palette.primary.light : 'grey.50',
                cursor: 'pointer',
                mb: 2,
                transition: 'all 0.2s ease-in-out',
                '&:hover': { borderColor: theme.palette.primary.main, bgcolor: theme.palette.primary.light }
              }}
              onClick={() => document.getElementById('file-upload').click()}
            >
              <CloudUpload sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="body1" gutterBottom fontWeight="600">Drop resumes here</Typography>
              <Typography variant="body2" color="text.secondary">Supports PDF, DOC, DOCX files</Typography>
              <input id="file-upload" type="file" multiple accept=".pdf,.doc,.docx" style={{ display: 'none' }} onChange={onFileUpload} />
            </Box>

            {uploadedFiles.length > 0 && (
              <Box>
                <Typography variant="subtitle1" gutterBottom fontWeight="600">
                  Files to Process ({uploadedFiles.length})
                </Typography>
                {uploadedFiles.map((file) => (
                  <Box key={file.id} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
                    <PictureAsPdf color="error" />
                    <Typography variant="body2" sx={{ flexGrow: 1 }}>{file.name}</Typography>
                    <IconButton size="small" onClick={() => onRemoveFile(file.id)}><Close /></IconButton>
                  </Box>
                ))}
              </Box>
            )}
          </Card>
        </Grid>

        {/* Selected Resumes and Job Description */}
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3, height: '100%', borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom fontWeight="600">Job Description & Selection</Typography>

            {/* Job Description Input */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" fontWeight="600" gutterBottom>Job Description *</Typography>
              <TextField
                fullWidth
                multiline
                rows={4}
                placeholder="Enter the job description for AI analysis..."
                value={jobDescription}
                onChange={(e) => onJobDescriptionChange(e.target.value)}
                sx={{ mb: 2 }}
              />
              <Typography variant="caption" color="text.secondary">
                Provide a detailed job description for accurate AI matching
              </Typography>
            </Box>

            {/* Selected Resumes */}
            <Box>
              <Typography variant="subtitle2" fontWeight="600" gutterBottom>
                Selected from Library ({selectedResumes.length})
              </Typography>

              {selectedResumes.length > 0 ? (
                <Box>
                  {resumes
                    .filter(r => selectedResumes.includes(r.applicantToken))
                    .map(resume => (
                      <Box key={resume.applicantToken} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
                        <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                          {getInitials(resume.name)}
                        </Avatar>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="body2" fontWeight="600">{resume.name}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {resume.applicantToken} • {resume.department}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                </Box>
              ) : (
                <Box sx={{ textAlign: 'center', py: 2 }}>
                  <Person sx={{ fontSize: 32, color: 'text.secondary', mb: 1, opacity: 0.5 }} />
                  <Typography variant="body2" color="text.secondary">No candidates selected from library</Typography>
                </Box>
              )}
            </Box>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, gap: 2 }}>
        <Button variant="outlined" onClick={onBackToLibrary}>Back to Library</Button>
        <Button 
          variant="contained"
          size="large"
          startIcon={<AutoAwesome />}
          onClick={onStartAIAnalysis}
          disabled={(selectedResumes.length === 0 && uploadedFiles.length === 0) || !jobDescription.trim()}
        >
          Start AI Analysis
        </Button>
      </Box>
    </Box>
  );
};

export default AIProcessingTab;