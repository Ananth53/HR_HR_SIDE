// components/SendMailDialog.js
import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  IconButton,
  Button,
  Card,
  CardContent,
  Avatar,
  Chip,
  Divider,
  Grid,
  TextField,
  InputAdornment,
  Stack,
  CardHeader
} from '@mui/material';
import { 
  Close,
  Send,
  Email,
  PersonAdd,
  Today,
  AccessTime
} from '@mui/icons-material';
import { DatePicker, TimePicker } from '@mui/x-date-pickers';

const SendMailDialog = ({
  open,
  onClose,
  selectedCandidate,
  mailData,
  jobs,
  onMailDataChange,
  onSendInterviewMail,
  onAddCc,
  formatDate,
  formatTime
}) => {
  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="lg" 
      fullWidth
      PaperProps={{
        sx: { 
          borderRadius: 3,
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
          minHeight: '600px'
        }
      }}
    >
      <DialogTitle sx={{ 
        pb: 2, 
        pt: 3,
        background: 'linear-gradient(135deg, #1976d2 0%, #2196f3 100%)',
        color: 'white',
        position: 'relative'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Email sx={{ fontSize: 28 }} />
            <Box>
              <Typography variant="h5" fontWeight="700">
                Send Interview Invitation
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                Schedule and send interview details to the candidate
              </Typography>
            </Box>
          </Box>
          <IconButton 
            onClick={onClose}
            sx={{ 
              color: 'white',
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
            }}
          >
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 0 }}>
        {selectedCandidate && (
          <Box>
            {/* Candidate Info Card */}
            <Card sx={{ m: 3, mb: 2, border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar 
                    sx={{ 
                      width: 50, 
                      height: 50, 
                      bgcolor: '#4CAF50',
                      fontSize: '1rem',
                      fontWeight: '600'
                    }}
                  >
                    {selectedCandidate.name.split(' ').map(n => n[0]).join('')}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" fontWeight="600">
                      {selectedCandidate.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {jobs.find(job => job.id === selectedCandidate.jobId)?.title} • {selectedCandidate.email}
                    </Typography>
                  </Box>
                  <Chip 
                    label="Selected" 
                    color="success" 
                    variant="filled"
                    sx={{ fontWeight: '600' }}
                  />
                </Box>
              </CardContent>
            </Card>

            <Divider />

            {/* Email Form */}
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Email Details Section */}
                <Grid item xs={12} md={8}>
                  <Typography variant="h6" fontWeight="600" gutterBottom sx={{ color: '#1976d2', mb: 2 }}>
                    Email Details
                  </Typography>
                  
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="To"
                        value={mailData.to}
                        onChange={(e) => onMailDataChange('to', e.target.value)}
                        variant="outlined"
                        size="medium"
                        required
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Email color="primary" />
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Grid>
                    
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="CC"
                        value={mailData.cc}
                        onChange={(e) => onMailDataChange('cc', e.target.value)}
                        variant="outlined"
                        size="medium"
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <PersonAdd color="action" />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={onAddCc} size="small">
                                <PersonAdd />
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        placeholder="Add CC email addresses (separate with commas)"
                      />
                    </Grid>
                    
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Subject"
                        value={mailData.subject}
                        onChange={(e) => onMailDataChange('subject', e.target.value)}
                        variant="outlined"
                        size="medium"
                        required
                      />
                    </Grid>
                    
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        multiline
                        rows={8}
                        label="Email Body"
                        value={mailData.body}
                        onChange={(e) => onMailDataChange('body', e.target.value)}
                        variant="outlined"
                        size="medium"
                        required
                        placeholder="Write your interview invitation email content here..."
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            fontSize: '0.95rem',
                            lineHeight: 1.5
                          }
                        }}
                      />
                    </Grid>
                  </Grid>
                </Grid>

                {/* Schedule Section */}
                <Grid item xs={12} md={4}>
                  <Card sx={{ border: '1px solid #e0e0e0', height: 'fit-content' }}>
                    <CardHeader
                      title={
                        <Typography variant="h6" fontWeight="600" sx={{ color: '#1976d2' }}>
                          📅 Schedule Interview
                        </Typography>
                      }
                      subheader="Set the date and time for the interview"
                    />
                    <CardContent>
                      <Stack spacing={3}>
                        <DatePicker
                          label="Interview Date"
                          value={mailData.interviewDate}
                          onChange={(date) => onMailDataChange('interviewDate', date)}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              fullWidth
                              required
                              InputProps={{
                                ...params.InputProps,
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <Today color="primary" />
                                  </InputAdornment>
                                ),
                              }}
                            />
                          )}
                        />
                        
                        <TimePicker
                          label="Interview Time"
                          value={mailData.interviewTime}
                          onChange={(time) => onMailDataChange('interviewTime', time)}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              fullWidth
                              required
                              InputProps={{
                                ...params.InputProps,
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <AccessTime color="primary" />
                                  </InputAdornment>
                                ),
                              }}
                            />
                          )}
                        />

                        {/* Schedule Preview */}
                        {(mailData.interviewDate || mailData.interviewTime) && (
                          <Box sx={{ 
                            p: 2, 
                            backgroundColor: '#f3f4f6', 
                            borderRadius: 1,
                            border: '1px solid #e5e7eb'
                          }}>
                            <Typography variant="subtitle2" fontWeight="600" gutterBottom>
                              Interview Schedule:
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              📅 {formatDate(mailData.interviewDate)}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              ⏰ {formatTime(mailData.interviewTime)}
                            </Typography>
                          </Box>
                        )}
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ 
        p: 3, 
        pt: 2,
        borderTop: '1px solid #e0e0e0',
        background: '#fafafa'
      }}>
        <Button 
          onClick={onClose}
          variant="outlined"
          startIcon={<Close />}
          sx={{ 
            textTransform: 'none',
            fontSize: '1rem',
            fontWeight: '500',
            px: 3
          }}
        >
          Cancel
        </Button>
        <Button 
          onClick={onSendInterviewMail} 
          variant="contained"
          startIcon={<Send />}
          sx={{ 
            textTransform: 'none',
            fontSize: '1rem',
            fontWeight: '600',
            px: 4,
            background: 'linear-gradient(45deg, #1976d2 30%, #2196f3 90%)',
            boxShadow: '0 3px 5px 2px rgba(33, 150, 243, .3)',
            '&:hover': {
              background: 'linear-gradient(45deg, #1565c0 30%, #1e88e5 90%)',
            }
          }}
        >
          Send Invitation
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SendMailDialog;