import React, { useState, useEffect } from "react";
import {
  Grid,
  Typography,
  Box,
  Alert,
  Button,
} from "@mui/material";

import { styled } from "@mui/material/styles";
import CancelIcon from '@mui/icons-material/Cancel';

const OrderError = (props) => {
  const [order, setOrder] = useState(props.order);

  useEffect(() => {
    setOrder(props.order);
  }, [props.order]);

  if (!order) {
    return (
      <Grid
        container
        direction="row"
        alignItems="center"
        justifyContent="center"
        sx={{ height: "100vh" }}
      >
        <Alert severity="warning">Order Not Found.</Alert>
      </Grid>
    );
  }
  return (
    <Grid
      container
      direction="row"
      alignItems="center"
      justifyContent="center"
      sx={{ height: "100hv" }}
    >
      <Grid item xs={12} md={8} lg={8} xl={8} >
        <Typography
          variant="h3"
          sx={{
            color: "#254151",
            font: "bold 26px NotoSansThai",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "50px",
            marginBottom: "50px",
          }}
        >
          <CancelIcon
            sx={{ color: "error.main", fontSize: "70px", marginRight: "15px" }}
          />
           Order Error
        </Typography>
        
          <Grid
            item
            xs={12}
            md={12}
            lg={12}
            xl={12}

            sx={{justifyContent: "center", alignItems: "center", display: "flex"}}
          >
            <Box sx={{
              backgroundColor: "#F1F1F1",
              borderRadius: "15px 15px 15px 15px",
              width: "600px",
              height: "400px",
              display: "flex",
              justifyContent: "center", //จัดแกน x
              // alignItems: "center", //จัดแกน y
              marginBottom: "100px",
            }}>
                <Typography
                      sx={{
                        color: "#003F51",
                        font: "bold 24px NotoSansThai",
                        mt: 1,
                        padding: "50px"
                       
                      }}
                      align="center"
                    >
                      Error Message <br></br>

                      <Typography sx={{mt: 5}}>
                         Error Detail:  {order.message}
                      </Typography>

                      <Box
                p={2}
                align="center"
                alignItems="center"
                justifyContent="center"
              >
                <Button
                  variant="contained"
                  color="primary"
                  sx={{
                    font: "normal normal bold 18px NotoSansThai",
                    width: "400px",
                    height: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "100px",
                    marginBottom: "30px",
                  }}
                  href="/main"
                >
                  GO TO HOMEPAGE
                </Button>
              </Box>   
              </Typography>
            </Box>
          </Grid>
      </Grid>
    </Grid>
  );
};

export default OrderError;
