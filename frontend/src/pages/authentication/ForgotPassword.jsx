import React, { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  Checkbox,
  CssBaseline,
  Divider,
  FormControlLabel,
  Grid,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
  styled,
  useTheme,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Swal from "sweetalert2";
import backgroundImage from "../../assets/images/bg/bg_cosmy_large.jpg";
import { useDispatch } from "react-redux";
import { showLoading, unLoading } from "../../redux/action/loadingAction";
import PuffLoader from "react-spinners/PuffLoader";
import authendService from "../../services/AuthenService";
import EventBus from "../../common/EventBus";
import logo from "../../assets/images/logos/wacoal_logo.png";
import logoPath from "../../assets/images/logos/logo.jpg";
import ResetPasswordService from "../../services/ResetPasswordService";
import AlertService from "../../services/AlertService";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import AOS from 'aos';
import 'aos/dist/aos.css';
const LinkStyled = styled(Link)(() => ({
  height: "70px",
  width: "180px",
  overflow: "hidden",
  display: "block",
}));

function Copyright(props) {
  return (
    <Typography
      variant="body2"
      color="text.secondary"
      align="center"
      {...props}
    >
      {"Copyright © "}
      <Link color="inherit" href="https://wacoal.co.th">
        Thai Wacoal
      </Link>{" "}
      {new Date().getFullYear()}
      {"."}
    </Typography>
  );
}

const override = {
  display: "block",
  margin: "0 auto",
  position: "absolute",
  top: "50%",
  left: "50%",
};

export default function ForgotPassword() {
  const dispatch = useDispatch();
  const [isSendEmail, setIsSendEmail] = useState(true);
  const [isInputCode, setIsInputCode] = useState(false);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const [isInput, setIsInput] = useState(true);
  const [isBack, setIsBack] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = async (event) => {
    dispatch(showLoading());

    event.preventDefault();
    const data = new FormData(event.currentTarget);
    let email = data.get("email");
    if (email == null || email.length <= 0) {
      dispatch(unLoading());
      AlertService.showMessageError("Please Input Your Email");
    } else {
      //check valid email
      ResetPasswordService.sendForgotPassword(email)
        .then((response) => {
          console.log(response);
          setElement(false, true, false);
          //setIsBack(true);
          dispatch(unLoading());
          //localStorage.setItem("email_reset", email);
          setEmail(email);
        })
        .catch((err) => {
          dispatch(unLoading());
          AlertService.showMessageError(
            "Email Not Found, Please check your email again."
          );
          console.log(err);
        });
    }
  };
  const handleBackComponent = () => {
    setIsInputCode(!isInputCode);
    setIsSendEmail(!isSendEmail);
    if (!isSendEmail == true) {
      setIsBack(false);
    }
  };

  const handleSubmitInputCode = async (event) => {
    dispatch(showLoading());

    event.preventDefault();
    const data = new FormData(event.currentTarget);
    let code = data.get("code") == null ? "" : data.get("code").trim();
    if (code.length <= 0) {
      dispatch(unLoading());
      AlertService.showMessageError("Please Put Your Code.");
    } else {
      //check valid email
      ResetPasswordService.checkCode(email, code)
        .then((data) => {
          console.log(data);
          dispatch(unLoading());
          let getCode = data.code;
          if (getCode == code) {
            setElement(false, false, true);
            //setIsInput(false);
            //window.location.href = `/resetpassword?_hash=${hashCode}`;
          } else {
            AlertService.showMessageError(
              "Code is invalid or expired. Please try again."
            );
          }
        })
        .catch((err) => {
          dispatch(unLoading());
          AlertService.showMessageError(
            "Code is invalid or expired. Please Try again"
          );
          console.log(err);
        });
    }
  };

  const handleResendCode = () => {
    dispatch(showLoading());
    ResetPasswordService.sendForgotPassword(email)
      .then((response) => {
        console.log(response);
        dispatch(unLoading());
        setEmail(email);
        //window.location.href = "/forgotpassword";
      })
      .catch((err) => {
        dispatch(unLoading());
        AlertService.showMessageError(
          "Email Not Found, Please check your email again."
        );
        console.log(err);
      });
  };

  const handleResetPassword = async (event) => {

    event.preventDefault();
    const data = new FormData(event.currentTarget);
    let newpassword = data.get("newpassword");
    let confirmpassword = data.get("confirmpassword");

    if (newpassword != confirmpassword) {
      AlertService.showMessageError("Password is not match. Please Try again.");
      return;
    } else if (newpassword.length <= 0) {
      AlertService.showMessageError("Please input password.");
      return;
    } else if (confirmpassword.length <= 0) {
      AlertService.showMessageError("Please input confirm password.");
      return;
    } else {
      dispatch(showLoading());
     //let email = localStorage.getItem("email_reset");
      ResetPasswordService.resetPassword(email, confirmpassword)
        .then((response) => {
          dispatch(unLoading());
          console.log(response);
          if (response.data == "success") {
            AlertService.showMessageSuccessAndRedirect("Update Password Successfully.","/");
          }else{
            AlertService.showMessageError("Cannot update password please try again.");
          }
        })
        .catch((err) => {
          dispatch(unLoading());
          AlertService.showMessageError(
            "Cannot update password please try again."
          );
          console.log(err);
        });
    }
  };
  const handleBackToSendEmail = () => {
    setElement(true, false, false);
  };

  const handleBackToInputCode = () => {
    setElement(false, true, false);
  };

  const setElement = (issendemail, isinputcode, isreset) => {
    setIsSendEmail(issendemail);
    setIsInputCode(isinputcode);
    setIsResetPassword(isreset);
  };
  AOS.init();
  return (
    <Grid
      container
      component="main"
      xs={false}
      sm={12}
      md={12}
      sx={{
        backgroundImage: `url("${backgroundImage}")`,
        backgroundRepeat: "no-repeat",
        backgroundColor: (t) =>
          t.palette.mode === "light" ? t.palette.grey[50] : t.palette.grey[900],
        backgroundSize: "cover",
        backgroundPosition: "right top",
        minHeight: "100vh",
        display: "flex",
      }}
    >
      <CssBaseline />

      {/* offset grid with column you want to offset */}
      <Grid item lg={1} md={1} sm={1} />
      <Grid
        item
        lg={4}
        md={6}
        sm={10}
        xs={12}
        sx={{
          backgroundColor: "white",
          borderRadius: "15px",
          height: "36rem",
          margin: "4rem 0.5rem 0.5rem 0.5rem",
        }}
        boxShadow={3}
      >
        <Box p={4}>
          <Box sx={{ display: "flex" }}>
            {isBack && (
              <Link
                component="button"
                sx={{ marginTop: "15px" }}
                onClick={handleBackComponent}
              >
                <ChevronLeftIcon />
              </Link>
            )}
            <img src={logoPath} alt="Logo" height="55px" />
          </Box>

          {isSendEmail && (
            <Box component="form" noValidate onSubmit={handleSubmit}>
              <div
                data-aos="fade-up"
                class="aos-init aos-animate"
                data-aos-duration="1000"
              >
                <Typography
                  variant="h6"
                  mt={5}
                  sx={{
                    font: "normal normal 500 16px/32px LINE Seed Sans TH",
                    color: "primary.main",
                  }}
                >
                  Email
                </Typography>
                <TextField
                  margin="normal"
                  fullWidth
                  id="email"
                  label="Email"
                  name="email"
                  autoComplete="Email"
                  variant="standard"
                  autoFocus
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{ mt: 4, mb: 2 }}
                >
                  Reset Password
                </Button>
              </div>
            </Box>
          )}
          {isInputCode ? (
            <Box component="form" noValidate onSubmit={handleSubmitInputCode}>
              <Typography
                variant="h6"
                mt={5}
                sx={{
                  font: "normal normal 500 16px/32px NotoSansThai",
                  color: "primary.main",
                }}
              >
                To secure your account, enter the code we just sent to {email}
              </Typography>

              <TextField
                margin="normal"
                fullWidth
                id="code"
                label="Enter Code"
                name="code"
                autoComplete="code"
                variant="standard"
                autoFocus
                sx={{ margintop: "-1rem" }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 4, mb: 2 }}
              >
                Continute
              </Button>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Link
                  href="#"
                  underline="none"
                  sx={{ fontSize: "14px", marginTop: "1px" }}
                  component="button"
                  onClick={handleBackToSendEmail}
                >
                  <ChevronLeftIcon
                    sx={{ fontSize: "14px", paddingTop: "5px" }}
                  />{" "}
                  Back
                </Link>
                <Typography
                  variant="subtitle"
                  sx={{ float: "right", fontSize: "14px" }}
                >
                  Didn't Get The Code?{" "}
                  <Link
                    href="#"
                    variant="body2"
                    sx={{ fontSize: "14px" }}
                    component="button"
                    onClick={handleResendCode}
                  >
                    {"Resend Code"}
                  </Link>
                </Typography>
              </Box>
            </Box>
          ) : (
            <Typography></Typography>
          )}

          {isResetPassword ? (
            <Box component="form" noValidate onSubmit={handleResetPassword}>
              <Typography
                variant="h6"
                mt={5}
                sx={{
                  font: "normal normal 500 16px/32px LINE Seed Sans TH",
                  color: "primary.main",
                }}
              >
                New Password
              </Typography>
              <TextField
                margin="normal"
                fullWidth
                id="newpassword"
                label="Enter New Password"
                name="newpassword"
                autoComplete="password"
                variant="standard"
                autoFocus
                type="password"
              />

              <Typography
                variant="h6"
                mt={5}
                sx={{
                  font: "normal normal 500 16px/32px NotoSansThai",
                  color: "primary.main",
                }}
              >
                Confirm New Password
              </Typography>
              <TextField
                margin="normal"
                fullWidth
                id="confirmpassword"
                label="Confirm Password"
                name="confirmpassword"
                autoComplete="password"
                variant="standard"
                type="password"
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 4, mb: 2 }}
              >
                Reset Password
              </Button>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Link
                  href="#"
                  underline="none"
                  sx={{ fontSize: "14px", marginTop: "1px" }}
                  component="button"
                  onClick={handleBackToInputCode}
                >
                  <ChevronLeftIcon
                    sx={{ fontSize: "14px", paddingTop: "5px" }}
                  />{" "}
                  Back
                </Link>
              </Box>
            </Box>
          ) : (
            <Typography></Typography>
          )}
        </Box>
      </Grid>

      {/* <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>

      </Grid> */}
    </Grid>
  );
}
