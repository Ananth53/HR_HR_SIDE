import React from "react";
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  LinearProgress,
  Stack,
  Chip,
} from "@mui/material";
import {
  ArrowBack,
  CheckCircleOutline,
  CancelOutlined,
  EmojiEvents,
  Psychology,
  GroupWork,
  Download,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";

const InterviewSummary = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const candidate = state?.candidate || {};

  const summaryData = {
    score: 85,
    eligibility: "Selected",
    summary:
      "The candidate demonstrated strong technical understanding, problem-solving skills, and effective communication. Recommended for the next round.",
    skills: [
      { name: "Technical Knowledge", score: 90 },
      { name: "Communication", score: 85 },
      { name: "Problem Solving", score: 80 },
      { name: "Team Collaboration", score: 75 },
    ],
    interviewers: ["Sarah Johnson", "Mike Chen"],
  };

  const getScoreColor = (score) => {
    if (score >= 85) return "#4caf50";
    if (score >= 70) return "#ffb300";
    return "#f44336";
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/interview")}
          sx={{ textTransform: "none" }}
        >
          Back
        </Button>
        <Typography variant="h4" fontWeight="bold">
          Interview Summary
        </Typography>
        <Button
          variant="contained"
          startIcon={<Download />}
          sx={{ textTransform: "none", background: "#667eea" }}
        >
          Export PDF
        </Button>
      </Box>

      <Grid container spacing={4}>
        {/* Left Section: Candidate + Assessment + Skills */}
        <Grid item xs={12} md={8}>
          <Stack spacing={3}>
            {/* Candidate Card */}
            <Card
              sx={{
                borderRadius: 3,
                p: 3,
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                  <Avatar sx={{ width: 80, height: 80, fontSize: "2rem", bgcolor: "rgba(255,255,255,0.3)" }}>
                    {candidate?.name?.[0]?.toUpperCase() || "C"}
                  </Avatar>
                  <Box>
                    <Typography variant="h5" fontWeight="bold">
                      {candidate?.name || "Candidate Name"}
                    </Typography>
                    <Typography variant="body2">
                      {candidate?.email || "Email not provided"}
                    </Typography>
                  </Box>
                </Box>

                {/* Score and Eligibility */}
                <Box sx={{ textAlign: "center" }}>
                  <Box
                    sx={{
                      width: 100,
                      height: 100,
                      borderRadius: "50%",
                      backgroundColor: "rgba(255,255,255,0.2)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 1,
                    }}
                  >
                    <Typography
                      variant="h5"
                      fontWeight="bold"
                      color={getScoreColor(summaryData.score)}
                    >
                      {summaryData.score}%
                    </Typography>
                    <Typography variant="caption">Score</Typography>
                  </Box>
                  <Chip
                    icon={
                      summaryData.eligibility === "Selected" ? (
                        <CheckCircleOutline />
                      ) : (
                        <CancelOutlined />
                      )
                    }
                    label={summaryData.eligibility}
                    sx={{
                      bgcolor: "white",
                      color:
                        summaryData.eligibility === "Selected"
                          ? "green"
                          : "red",
                      fontWeight: "bold",
                    }}
                  />
                </Box>
              </Box>
            </Card>

            {/* Overall Assessment */}
            <Card sx={{ borderRadius: 3, boxShadow: "0 4px 15px rgba(0,0,0,0.05)" }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                  <Psychology color="primary" />
                  <Typography variant="h6" fontWeight="bold">
                    Overall Assessment
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {summaryData.summary}
                </Typography>
              </CardContent>
            </Card>

            {/* Skills Assessment */}
            <Card sx={{ borderRadius: 3, boxShadow: "0 4px 15px rgba(0,0,0,0.05)" }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                  <EmojiEvents color="primary" />
                  <Typography variant="h6" fontWeight="bold">
                    Skills Assessment
                  </Typography>
                </Box>
                <Stack spacing={2}>
                  {summaryData.skills.map((skill, index) => (
                    <Box key={index}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          mb: 1,
                        }}
                      >
                        <Typography variant="body2">{skill.name}</Typography>
                        <Typography
                          variant="body2"
                          fontWeight="bold"
                          color={getScoreColor(skill.score)}
                        >
                          {skill.score}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={skill.score}
                        sx={{
                          height: 8,
                          borderRadius: 3,
                          "& .MuiLinearProgress-bar": {
                            backgroundColor: getScoreColor(skill.score),
                          },
                        }}
                      />
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        {/* Right Section: Interview Panel */}
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, boxShadow: "0 4px 15px rgba(0,0,0,0.05)" }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <GroupWork color="primary" />
                <Typography variant="h6" fontWeight="bold">
                  Interview Panel
                </Typography>
              </Box>
              <Stack spacing={2}>
                {summaryData.interviewers.map((interviewer, index) => (
                  <Box
                    key={index}
                    sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                  >
                    <Avatar sx={{ width: 36, height: 36, fontSize: "0.875rem" }}>
                      {interviewer
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </Avatar>
                    <Typography variant="body2" fontWeight="medium">
                      {interviewer}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default InterviewSummary;
