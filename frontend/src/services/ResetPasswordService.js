import api from "./api";

const sendForgotPassword = async (email) => {
  let datas = {
    email: email,
  };
  return await api
    .post(`/api/email/forgotpassword`, datas)
    .then((response) => {
      return response.data;
    });
};

const checkCode = async (email, code) => {
  let datas = {
    email: email,
    code: code,
  };
  return await api
    .post(`/api/email/checkcode`, datas)
    .then((response) => {
      return response.data;
    });
};

const resetPassword = async (email, password) => {
  let datas = {
    email: email,
    password: password,
  };
  return await api
    .put(`/api/email/resetpassword`, datas)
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
