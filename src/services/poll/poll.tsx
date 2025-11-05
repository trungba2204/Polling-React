import axiosInstance from "../../enviroment/axiosInstance";

export const postPoll = async (pollDTO: any) => {
  // eslint-disable-next-line no-useless-catch
  try {
    const response = await axiosInstance.post("api/user/poll", pollDTO);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getMyPolls = async () => {
  // eslint-disable-next-line no-useless-catch
  try {
    const response = await axiosInstance.get("api/user/my-poll");
    return response;
  } catch (error) {
    throw error;
  }
};

export const getAllPolls = async () => {
  // eslint-disable-next-line no-useless-catch
  try {
    const response = await axiosInstance.get("api/user/polls");
    return response;
  } catch (error) {
    throw error;
  }
};

export const deletePoll = async (pollId: number) => {
  // eslint-disable-next-line no-useless-catch
  try {
    const response = await axiosInstance.delete(`api/user/poll/${pollId}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getPollById = async (pollId: number) => {
  // eslint-disable-next-line no-useless-catch
  try {
    const response = await axiosInstance.get(`api/user/poll/${pollId}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const giveLikeToPoll = async (pollId: number) => {
  // eslint-disable-next-line no-useless-catch
  try {
    const response = await axiosInstance.get(`api/user/poll/like/${pollId}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const postCommentOnPoll = async (CommentDTO: any) => {
  // eslint-disable-next-line no-useless-catch
  try {
    const response = await axiosInstance.post(
      `api/user/poll/comment`,
      CommentDTO
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const postVotedOnPoll = async (obj: any) => {
  // eslint-disable-next-line no-useless-catch
  try {
    const response = await axiosInstance.post(`api/user/poll/vote`, obj);
    return response;
  } catch (error) {
    throw error;
  }
};
