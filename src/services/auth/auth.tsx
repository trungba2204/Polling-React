import axiosInstance from "../../enviroment/axiosInstance";

export const signup = async (signupDTO: unknown) => {
  // eslint-disable-next-line no-useless-catch
  try {
    const response = await axiosInstance.post("api/auth/signup", signupDTO);
    return response;
  } catch (error) {
    throw error;
  }
};

export const login = async (loginDTO: unknown) => {
  // eslint-disable-next-line no-useless-catch
  try {
    const response = await axiosInstance.post("api/auth/login", loginDTO);
    return response;
  } catch (error) {
    throw error;
  }
};
