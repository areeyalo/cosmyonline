import React, { useEffect, useState } from "react";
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
import TokenService from "../../services/TokenService";
import AlertService from "../../services/AlertService";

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

export default function LoginPage(props) {
  const accessToken = TokenService.getAccessToken();
  const dispatch = useDispatch();
  const error_message = sessionStorage.getItem("error_message");

  // useEffect(() => {
  //   console.log("accessToken: ", accessToken);
  //   if (accessToken.length > 0) {
  //     sessionStorage.removeItem("error_message");
  //     window.location.href = "/main";
  //   }
  // }, []);
  const handleSubmit = async (event) => {
    dispatch(showLoading());

    event.preventDefault();
    const data = new FormData(event.currentTarget);
    let username = data.get("username").trim();
    let password = data.get("password").trim();

    if (username.length <= 0) {
      dispatch(unLoading());
      AlertService.showMessageError("Please fill Username");
      return;
    }
    if (password.length <= 0) {
      dispatch(unLoading());
      AlertService.showMessageError("Please fill Password");
      return;
    }

    let result = await authendService
      .login(username, password)
      .catch((error) => {
        dispatch(unLoading());
        handleErrorResponse(error);
      });
    if (result) {
      console.log(result);
      localStorage.setItem("username", result.username); //set session username
      localStorage.setItem("id", result.id); //set session customerId
      localStorage.setItem("companyId", result.companyId);
      localStorage.setItem("role", result.role);
      TokenService.setAccessToken(result.accessToken);
      let access_token = result.accessToken;
      if (access_token == null || access_token.length == 0) {
        dispatch(unLoading());
        Swal.fire({
          title: "Error!",
          text: "Username or Password is not corrected. Please try again.",
          icon: "error",
          confirmButtonText: "OK",
        }).then((result) => {
          if (result.isConfirmed) {
          }
        });
      } else {
        dispatch(unLoading());
        sessionStorage.removeItem("error_message");
        window.location.href = "/main";
      }
    }
  };
  function handleErrorResponse(error) {
    console.log(error);
    if (error) {
      if (error.response.status === 404) {
        AlertService.showMessageError(
          "Username does not exist. Please Try again."
        );
      } else {
        let errorMessage = error.message;
        AlertService.showMessageError(errorMessage);
      }
      // } else if (error.response.status === 401) {
      //   EventBus.dispatch("User Is Not Permission");
      // } else if (error.response.status === 403) {
      //   EventBus.dispatch("logout");
      // }
    } else {
      AlertService.showMessageError("Cannot Login. Please Try again.");
    }
  }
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
            <img src={logoPath} alt="Logo" height="55px" />
          </Box>

          {/* <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
              <LockOutlinedIcon />
            </Avatar> */}
          <Typography
            sx={{
              mt: 7,
              color: "primary.main",
              fontSize: "15px",
              fontWeight: "600",
            }}
          >
            LOG IN
          </Typography>
          <Box component="form" noValidate onSubmit={handleSubmit}>
            <TextField
              margin="normal"
              fullWidth
              id="username"
              label="Username"
              name="username"
              autoComplete="username"
              variant="standard"
              autoFocus
            />
            <TextField
              margin="normal"
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              variant="standard"
              autoComplete="current-password"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 7, mb: 2 }}
            >
              Log In
            </Button>
            {/* <Copyright sx={{ mt: 5 }} /> */}
            <Link
              href="/forgotpassword"
              underline="none"
              sx={{ float: "right", fontSize: "15px" }}
            >
              Forget Password
            </Link>
            <br />
            <br /> <br />
            <Typography
              variant="body1"
              sx={{
                color: "red",
                textAlign: "center",
                justifyContent: "center",
                alignContent: "center",
              }}
            >
              {error_message}
            </Typography>
          </Box>
        </Box>
      </Grid>

      {/* <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>

      </Grid> */}
    </Grid>
  );
}
