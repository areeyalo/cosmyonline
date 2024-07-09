import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const sendForgotPassword = async (email) => {
  let datas = {
    email: email,
  };
  return await axios
    .post(`${baseURL}/api/email/forgotpassword`, datas)
    .then((response) => {
      return response.data;
    });

};

const checkCode = async (email, code) => {
  let datas = {
    email: email,
    code: code,
  };
  return await axios
    .post(`${baseURL}/api/email/checkcode`, datas)
    .then((response) => {
      return response.data;
    });
};

const resetPassword = async (email, password) => {
  let datas = {
    email: email,
    password: password,
  };
  return await axios
    .put(`${baseURL}/api/email/resetpassword`, datas)
    .then((response) => {
      return response;
    });
};
const ResetPasswordService = {
  sendForgotPassword,
  checkCode,
  resetPassword,
};

export default ResetPasswordService;
