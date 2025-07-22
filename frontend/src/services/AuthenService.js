import TokenService from "./TokenService";
import api from "./api";

const login = async (username, password) => {
  let headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
      "Origin, X-Requested-With, Content-Type, Accept",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS, PATCH, PUT",
  };
  let datas = {
    username,
    password,
  };
  return await api
    .post(`/api/auth/signin`, datas)
    .then((response) => {
      if (response.data.accessToken) {
        TokenService.setUser(response.data);
      }

      return response.data;
    });
};

// const checkSession = (accessToken) => {
//   console.log("accessToken: ", accessToken);

//   if (!accessToken || accessToken.length === 0) {
//     sessionStorage.setItem(
//       "error_message",
//       "You cannot access page. Please Login"
//     );
//     window.location.href = "/";
//   }
// };
const authendService = {
  login,
  // checkSession,
};
export default authendService;
