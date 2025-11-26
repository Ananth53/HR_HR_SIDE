import axios from "axios";
import { API_BASE_URL } from "../Apibaseurl"; // adjust path if needed


export const createDepartment = async ({ adminToken, departmentName, departmentCode }) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/department/createDepartment`, {
      adminToken,
      departmentName,
      departmentCode
    });

    if (response.status === 201) {
      return response.data;
    } else {
      console.error("Department creation failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Department creation error:", error);
    throw error.response?.data || error;
  }
};


export const getDepartments = async () => {
  try {
    const employeeToken = localStorage.getItem("employeeToken"); // ✅ fetch from localStorage

    if (!employeeToken) {
      throw new Error("Employee token not found in localStorage");
    }

    const response = await axios.post(
      `${API_BASE_URL}/employee/getDepartmentsByHR`,
      { employeeToken } // ✅ send employeeToken only
    );

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Fetching departments failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch departments error:", error);
    throw error.response?.data || error;
  }
};


export const editDepartment = async ({ 
  adminToken, 
  departmentName, 
  departmentCode 
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/department/editDepartment`, {
      adminToken,
      departmentName,
      departmentCode
    });

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Department update failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Department update error:", error);
    throw error.response?.data || error;
  }
};