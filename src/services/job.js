import axios from "axios";
import { API_BASE_URL } from "../Apibaseurl"; // adjust path if needed

export const createJob = async ({
  employeeToken,
  title,
  description,
  departmentCode,
  workflowToken,
  location,
  experienceLevel,
  jobType,
  salaryRange,
  requirements,
  skills
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/job/createJob`, {
      employeeToken,
      title,
      description,
      departmentCode,
      workflowToken,
      location,
      experienceLevel,
      jobType,
      salaryRange,
      requirements,
      skills
    });

    if (response.status === 201) {
      return response.data;
    } else {
      console.error("Job creation failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Job creation error:", error);
    throw error.response?.data || error;
  }
};

export const createJobStepsFromWorkflow = async ({ jobToken }) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/job/createJobStepsFromWorkflow`, {
      jobToken
    });

    if (response.status === 201) {
      return response.data;
    } else {
      console.error("Job steps creation failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Job steps creation error:", error);
    throw error.response?.data || error;
  }
};


export const getAllJobsByHR = async () => {
  try {
    const employeeToken = localStorage.getItem("employeeToken");

    if (!employeeToken) {
      throw new Error("Employee token not found in localStorage");
    }

    const response = await axios.post(
      `${API_BASE_URL}/job/getAllJobsByHR`, // Adjust endpoint URL as needed
      { employeeToken }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Fetching jobs failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch jobs error:", error);
    throw error.response?.data || error;
  }
};



export const getJobStepsDetails = async (jobToken) => {
  try {
    const employeeToken = localStorage.getItem("employeeToken");

    if (!employeeToken) {
      throw new Error("Employee token not found in localStorage");
    }

    if (!jobToken) {
      throw new Error("Job token is required");
    }

    const response = await axios.post(
      `${API_BASE_URL}/job/getJobStepsDetails`, // Adjust endpoint URL as needed
      { 
        jobToken,
        employeeToken // Include employee token for authentication
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Fetching job steps details failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch job steps details error:", error);
    throw error.response?.data || error;
  }
};


export const getApprovedJobsByHR = async () => {
  try {
    const employeeToken = localStorage.getItem("employeeToken");

    if (!employeeToken) {
      throw new Error("Employee token not found in localStorage");
    }

    const response = await axios.post(
      `${API_BASE_URL}/employee/getApprovedJobsByHR`, // Adjust endpoint URL as needed
      { employeeToken }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Fetching approved jobs failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch approved jobs error:", error);
    throw error.response?.data || error;
  }
};


export const getAllApprovedJobsByAdmin = async () => {
  try {
    const adminToken = localStorage.getItem("adminToken");

    if (!adminToken) {
      throw new Error("Admin token not found in localStorage");
    }

    const response = await axios.post(
      `${API_BASE_URL}/job/getAllApprovedJobsByAdmin`, // Adjust endpoint URL as needed
      { adminToken }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Fetching approved jobs failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch approved jobs error:", error);
    throw error.response?.data || error;
  }
};

export const getRejectedJobsByHR = async () => {
  try {
    const employeeToken = localStorage.getItem("employeeToken");

    if (!employeeToken) {
      throw new Error("Employee token not found in localStorage");
    }

    const response = await axios.post(
      `${API_BASE_URL}/employee/getRejectedJobsByHR`, // Adjust endpoint URL as needed
      { employeeToken }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Fetching rejected jobs failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch rejected jobs error:", error);
    throw error.response?.data || error;
  }
};



export const publishJob = async ({
  jobToken,
  employeeToken
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/employee/publishJob`, {
      jobToken,
      employeeToken
    });

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Job publishing failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Job publishing error:", error);
    throw error.response?.data || error;
  }
};


export const generateJobDescription = async ({
  role,
  experience
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/ai/GenerateJobDescription`, {
      role,
      experience
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Job description generation failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Job description generation error:", error);
    throw error.response?.data || error;
  }
};


export const uploadResumes = async ({ files, job_description }) => {
  try {
    if (!files || files.length === 0) {
      throw new Error("No files provided for upload");
    }

    const formData = new FormData();

    // Append job description
    formData.append("job_description", job_description || "");

    // Append all resume files
    files.forEach((file, index) => {
      formData.append("files", file);
      console.log(`Appending file ${index + 1}: ${file.name}`);
    });

    const response = await axios.post(`${API_BASE_URL}/ai/UploadResumes`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      timeout: 10 * 60 * 1000, // 10 minutes
      // Optional: track upload progress
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        console.log(`Upload progress: ${percentCompleted}%`);
      },
    });

    if (response.status === 200) {
      console.log("Resumes uploaded successfully");
      return response.data;
    } else {
      console.error("Resume upload failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Resume upload error:", error);
    throw error.response?.data || error;
  }
};


export const getDepartmentsByHr = async () => {
  try {
     console.log("🔥 getDepartmentsByHr STARTED");
    const employeeToken = localStorage.getItem("employeeToken");

    if (!employeeToken) {
      throw new Error("Employee token not found in localStorage");
    }

    const response = await axios.post(
      `${API_BASE_URL}/job/getDepartmentsByHr`, // Adjust endpoint URL as needed
      { employeeToken }
    );
 console.log("🔥 Axios Completed"); 

    if (response.status === 200) {
       console.log("Response ",response.data);
      return response.data; 
    } else {
      console.error("Fetching department failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch department error:", error);
    throw error.response?.data || error;
  }
};


export const getJobsByDepartment = async (departmentCode) => {
  try {
    const employeeToken = localStorage.getItem("employeeToken");

    if (!employeeToken) {
      throw new Error("Employee token not found in localStorage");
    }

    if (!departmentCode) {
      throw new Error("departmentCode is required");
    }

    const response = await axios.post(
      `${API_BASE_URL}/job/getJobsByDepartment`, // Adjust endpoint URL as needed
      { 
        departmentCode,
        employeeToken 
      }
    );

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Fetching jobs failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch jobs by department error:", error);
    throw error.response?.data || error;
  }
};



// export const getJobApplicationsByJobCode = async (jobCode) => {
//   try {
//     const adminToken = localStorage.getItem("adminToken");

//     if (!adminToken) {
//       throw new Error("Admin token not found in localStorage");
//     }

//     const response = await axios.post(
//       `${API_BASE_URL}/job/getJobApplicationsByJobCode`, // Adjust endpoint URL as needed
//       { 
//         jobCode,
//         adminToken // Include admin token for authentication
//       }
//     );

//     if (response.status === 200) {
//       return response.data;
//     } else {
//       console.error("Fetching job applications failed with status:", response.status);
//       return null;
//     }
//   } catch (error) {
//     console.error("Fetch job applications error:", error);
//     throw error.response?.data || error;
//   }
// };


export const getJobApplicationsByJobCode = async (jobCode) => {
  try {
    if (!jobCode) {
      throw new Error("Job code is required.");
    }

    const response = await axios.post(
      `${API_BASE_URL}/job/getJobApplicationsByJobCode`,
      { jobCode }, // Just send jobCode, no token
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response.status === 200) {
      return { success: true, ...response.data }; // Forward backend response
    } else {
      return { success: false, message: "Failed to fetch applications" };
    }
  } catch (error) {
    console.error("Error fetching job applications:", error);

    const message =
      error.response?.data?.message ||
      error.message ||
      "Network error. Please try again.";

    const err = new Error(message);
    err.status = error.response?.status || null;
    throw err;
  }
};