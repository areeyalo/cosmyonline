import axios from "axios";
import TokenService from "./TokenService";
const baseURL = process.env.REACT_APP_BASE_URL;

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
  return await axios
    .post(`${baseURL}/api/auth/signin`, datas, { headers: headers })
    .then((response) => {
      if (response.data.accessToken) {
        TokenService.setUser(response.data);
        console.log(
          localStorage.getItem("user", JSON.stringify(response.data))
        );
      }

      return response.data;
    });
};

const checkSession = (accessToken) => {
  if (accessToken.length <= 0) {
    sessionStorage.setItem(
      "error_message",
      "You cannot access page. Please Login"
    );
    window.location.href = "/";
  }
};
const authendService = {
  login,
  checkSession,
};
export default authendService;
