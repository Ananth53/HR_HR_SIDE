import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  Avatar,
  TablePagination,
  IconButton,
  Tooltip,
  alpha,
  useTheme,
  LinearProgress,
} from "@mui/material";
import {
  VideoCallOutlined,
  AssessmentOutlined,
  PersonOutline,
  EmailOutlined,
  PlayArrow,
  VisibilityOutlined,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const Interview = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  // Table Data
  const [interviews, setInterviews] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      details: "Frontend Developer (React)",
      score: null,
      link: "",
      status: "pending", // pending | in-progress | completed
      duration: "30 min",
      date: "2024-01-15",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      details: "Backend Developer (Node.js)",
      score: 90,
      link: "",
      status: "completed",
      duration: "45 min",
      date: "2024-01-14",
    },
    {
      id: 3,
      name: "Alice Johnson",
      email: "alice.johnson@example.com",
      details: "Full Stack Developer",
      score: null,
      link: "",
      status: "pending",
      duration: "30 min",
      date: "2024-01-16",
    },
    {
      id: 4,
      name: "Bob Williams",
      email: "bob.williams@example.com",
      details: "UI/UX Designer",
      score: 78,
      link: "",
      status: "completed",
      duration: "40 min",
      date: "2024-01-13",
    },
    {
      id: 5,
      name: "Michael Brown",
      email: "michael.brown@example.com",
      details: "DevOps Engineer",
      score: null,
      link: "",
      status: "in-progress",
      duration: "60 min",
      date: "2024-01-15",
    },
  ]);

  // Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Start Interview
  const handleStartInterview = (id) => {
    setInterviews((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              link: `https://ai-interview-platform.com/session/${id}`,
              status: "in-progress",
            }
          : item
      )
    );
    navigate(`/interview/chat/${id}`, {
      state: { candidate: interviews.find((i) => i.id === id) },
    });
  };

  // View Summary
  const handleViewSummary = (row) => {
    navigate(`/interview/summary/${row.id}`, { state: { candidate: row } });
  };

  // View Profile
  const handleViewProfile = (row) => {
    console.log("View profile:", row);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "success";
      case "in-progress":
        return "warning";
      case "pending":
        return "primary";
      default:
        return "default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <AssessmentOutlined fontSize="small" />;
      case "in-progress":
        return <PlayArrow fontSize="small" />;
      case "pending":
        return <PersonOutline fontSize="small" />;
      default:
        return <PersonOutline fontSize="small" />;
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Table */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 2,
          border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
          overflow: "hidden",
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: theme.palette.primary.main,
                }}
              >
                <TableCell 
                  sx={{ 
                    fontWeight: "bold", 
                    py: 2,
                    color: "white",
                    fontSize: "0.875rem"
                  }}
                >
                  Candidate
                </TableCell>
                <TableCell 
                  sx={{ 
                    fontWeight: "bold", 
                    py: 2,
                    color: "white",
                    fontSize: "0.875rem"
                  }}
                >
                  Position
                </TableCell>
                <TableCell 
                  sx={{ 
                    fontWeight: "bold", 
                    py: 2,
                    color: "white",
                    fontSize: "0.875rem"
                  }}
                >
                  Date
                </TableCell>
                <TableCell 
                  sx={{ 
                    fontWeight: "bold", 
                    py: 2,
                    color: "white",
                    fontSize: "0.875rem"
                  }}
                >
                  Score
                </TableCell>
                <TableCell 
                  sx={{ 
                    fontWeight: "bold", 
                    py: 2,
                    color: "white",
                    fontSize: "0.875rem"
                  }}
                >
                  Status
                </TableCell>
                <TableCell 
                  sx={{ 
                    fontWeight: "bold", 
                    py: 2, 
                    textAlign: "center",
                    color: "white",
                    fontSize: "0.875rem"
                  }}
                >
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {interviews
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row) => (
                  <TableRow
                    key={row.id}
                    hover
                    sx={{
                      "&:last-child td": { borderBottom: 0 },
                      transition: "all 0.2s ease-in-out",
                      "&:hover": {
                        backgroundColor: alpha(theme.palette.primary.main, 0.02),
                      },
                    }}
                  >
                    <TableCell sx={{ py: 2 }}>
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                          sx={{
                            width: 36,
                            height: 36,
                            backgroundColor: alpha(theme.palette.primary.main, 0.1),
                            color: theme.palette.primary.main,
                            fontWeight: "bold",
                            fontSize: "0.875rem",
                          }}
                        >
                          {row.name[0]}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" fontWeight="bold">
                            {row.name}
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                          >
                            <EmailOutlined fontSize="small" />
                            {row.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" fontWeight="medium">
                        {row.details}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Box>
                        <Typography variant="body2" fontWeight="medium">
                          {new Date(row.date).toLocaleDateString()}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {row.duration}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      {row.score ? (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <LinearProgress
                            variant="determinate"
                            value={row.score}
                            sx={{
                              width: 60,
                              height: 6,
                              borderRadius: 3,
                              backgroundColor: alpha(theme.palette.primary.main, 0.2),
                              "& .MuiLinearProgress-bar": {
                                borderRadius: 3,
                                backgroundColor:
                                  row.score >= 80
                                    ? theme.palette.success.main
                                    : row.score >= 60
                                    ? theme.palette.warning.main
                                    : theme.palette.error.main,
                              },
                            }}
                          />
                          <Typography variant="body2" fontWeight="bold">
                            {row.score}%
                          </Typography>
                        </Box>
                      ) : (
                        <Typography variant="body2" color="text.secondary" fontStyle="italic">
                          —
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Chip
                        icon={getStatusIcon(row.status)}
                        label={
                          row.status === "completed"
                            ? "Completed"
                            : row.status === "in-progress"
                            ? "In Progress"
                            : "Pending"
                        }
                        color={getStatusColor(row.status)}
                        variant="filled"
                        size="small"
                        sx={{
                          borderRadius: 1,
                          fontWeight: "medium",
                          textTransform: "capitalize",
                          fontSize: "0.75rem",
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Box display="flex" gap={1} justifyContent="center">
                        <Tooltip title="View Profile">
                          <IconButton
                            size="small"
                            onClick={() => handleViewProfile(row)}
                            sx={{
                              backgroundColor: alpha(theme.palette.info.main, 0.1),
                              "&:hover": {
                                backgroundColor: alpha(theme.palette.info.main, 0.2),
                              },
                            }}
                          >
                            <PersonOutline fontSize="small" color="info" />
                          </IconButton>
                        </Tooltip>

                        {(row.status === "pending" || row.status === "in-progress") && (
                          <Button
                            variant="contained"
                            size="small"
                            startIcon={<PlayArrow />}
                            onClick={() => handleStartInterview(row.id)}
                            sx={{
                              borderRadius: 1,
                              textTransform: "none",
                              fontWeight: "bold",
                              px: 2,
                              fontSize: "0.75rem",
                            }}
                          >
                            Start
                          </Button>
                        )}

                        {row.status === "completed" && (
                          <Button
                            variant="outlined"
                            size="small"
                            color="success"
                            startIcon={<VisibilityOutlined />}
                            onClick={() => handleViewSummary(row)}
                            sx={{
                              borderRadius: 1,
                              textTransform: "none",
                              fontWeight: "bold",
                              px: 2,
                              fontSize: "0.75rem",
                            }}
                          >
                            Summary
                          </Button>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <TablePagination
          component="div"
          count={interviews.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25]}
          sx={{
            borderTop: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
            ".MuiTablePagination-toolbar": {
              padding: 2,
            },
          }}
        />
      </Paper>
    </Container>
  );
};

export default Interview;