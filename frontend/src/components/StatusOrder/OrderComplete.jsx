import React, { useState, useEffect } from "react";
import {
  Grid,
  Typography,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Alert,
  Button,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#68939F",
    color: theme.palette.common.white,
    font: "normal 16px NotoSansThai",
  },
  [`&.${tableCellClasses.body}`]: {
    font: "bold 16px NotoSansThai",
    color: "#003F51",
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {},
  "& td, & th": {
    borderBottom: "none",
  },
  "&:last-child td, &:last-child th": {
    borderBottom: "none",
  },
}));

const OrderComplete = (props) => {
  const [order, setOrder] = useState(props.order);
  
  useEffect(() => {
    setOrder(props.order);
  }, [props.order]);

  let orderTotalAmount = 0;

  const formatPhoneNumber = (phoneNumber) => {
    const cleaned = ("" + phoneNumber).replace(/\D/g, "");
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return match[1] + "-" + match[2] + "-" + match[3];
    }
    return phoneNumber;
  };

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
      <Grid item xs={12} md={8} lg={8} xl={8} sx={{ flexWrap: "nowrap" }}>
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
          <CheckCircleIcon
            sx={{ color: "#32943F", fontSize: "70px", marginRight: "15px" }}
          />
          {order.message}
        </Typography>
        <TableContainer item xs={8} md={8} lg={8} xl={8}>
          <Table cellSpacing="0" cellPadding="0" sx={{}}>
            <TableHead>
              <TableRow
                sx={{
                  border: 0,
                }}
              >
                <StyledTableCell
                  sx={{
                    fontWeight: "600",
                    marginRight: "10px",
                    width: "550px",
                  }}
                  align="left"
                >
                  Product ID
                </StyledTableCell>
                <StyledTableCell sx={{ fontWeight: "600" }} align="right">
                  Qty
                </StyledTableCell>
                <StyledTableCell
                  sx={{ fontWeight: "600", marginLeft: "10px", width: "150px" }}
                  align="right"
                >
                  Amount
                </StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {order.products && order.products.length > 0 ? (
                order.products.map((product, productIdx) => {
                  let productTotalQty = 0;
                  let productTotalAmount = 0;

                  product.productDetails.forEach((detail) => {
                    detail.items.forEach((item) => {
                      productTotalQty += item.reqQty;
                      productTotalAmount += item.price * item.reqQty;
                    });
                  });

                  orderTotalAmount += productTotalAmount;

                  return product.productDetails.map((details, detailsIdx) => (
                    <StyledTableRow key={`${productIdx}-${detailsIdx}`} sx={{ borderBottom: 'none' }}>
                      {detailsIdx === product.productDetails.length - 1 && (
                        <>
                          <StyledTableCell align="left">
                            {product.productName}
                          </StyledTableCell>
                          <StyledTableCell align="right">
                            {productTotalQty}
                          </StyledTableCell>
                          <StyledTableCell align="right">
                            {productTotalAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
                          </StyledTableCell>
                        </>
                      )}
                    </StyledTableRow>
                  ));
                })
              ) : (
                <Alert key="warning" variant="warning" className="text-center">
                  Order Not Found.
                </Alert>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Grid
          p={2}
          container
          spacing={2}
          sx={{
            borderTop: "3px solid #68939F",
            marginTop: "50px",
          }}
        >
          <Grid
            container
            xs={12}
            md={12}
            lg={12}
            xl={12}
            sx={{
              backgroundColor: "#F1F1F1",
              borderRadius: "15px 15px 15px 15px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: "70px",
            }}
          >
            <Grid p={5} container spacing={1} sx={{ mt: 1 }}>
              <Grid item xs={12} md={12} lg={6} xl={6} sx={{ padding: "50px" }}>
                <Box sx={{ justifyContent: "flex-start" }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography
                      sx={{
                        color: "#003F51",
                        font: "bold 24px NotoSansThai",
                        mt: 1,

                      }}
                      align="left"
                    >
                      Order No
                    </Typography>
                    <Typography
                      sx={{
                        color: "#003F51",
                        font: "bold 24px NotoSansThai",
                        mt: 1,
                      }}
                      align="left"
                    >
                   {order.orderNo}
                    </Typography>
                  </Box>
                  <Typography
                    sx={{
                      color: "#003F51",
                      font: "bold 18px NotoSansThai",
                      mt: 5,
                    }}
                    align="left"
                  >
                    Company
                  </Typography>
                  <Grid
                    p={1}
                    container
                    spacing={1}
                    sx={{
                      mt: 1,
                      borderTop: "3px solid #68939F",
                    }}
                  ></Grid>
                  <Typography
                    sx={{
                      color: "#003F51",
                      font: "bold 20px NotoSansThai",
                      mt: 1,
                    }}
                    align="left"
                  >
                   {order.custName} {order.custSurname}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#003F51",
                      font: "normal 16px NotoSansThai",
                      mt: 2,
                      mb: 1,
                    }}
                    align="left"
                  >
                   {order.shipAddress.shipAddress}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#003F51",
                      font: "normal 16px NotoSansThai",
                      mt: 1,
                      mb: 1,
                    }}
                    align="left"
                  >
                    {order.shipAddress.shipDistrict}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#003F51",
                      font: "normal 16px NotoSansThai",
                      mt: 1,
                      mb: 1,
                    }}
                    align="left"
                  >
                    {order.shipAddress.shipProvince} {order.shipAddress.shipPostcode}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#003F51",
                      font: "normal bold 16px NotoSansThai",
                      mt: 2,

                    }}
                    align="left"
                  >
                    {formatPhoneNumber(order.shipAddress.shipPhone)} 
                  </Typography>
                </Box>
              </Grid>
              <Grid item lg={6}>
                <Grid p={1} container spacing={2}>
                  <Grid item lg={6}>
                    <Box sx={{ justifyContent: "flex-start" }}>
                      <Typography
                        sx={{
                          color: "#003F51",
                          font: "normal bold 20px NotoSansThai",
                          mt: 0.5,
                        }}
                        align="left"
                      >
                        Order Detail
                      </Typography>
                      <Typography
                        sx={{
                          color: "#003F51",
                          font: "normal bold 16px NotoSansThai",
                          mt: 2,
                          mr: 17,
                        }}
                        align="left"
                      >
                        Amount
                      </Typography>
                      <Typography
                        sx={{
                          color: "#003F51",
                          font: "normal bold 16px NotoSansThai",
                          mt: 2,
                        }}
                        align="left"
                      >
                        Discount
                      </Typography>
                      <Typography
                        sx={{
                          color: "#003F51",
                          font: "normal bold 16px NotoSansThai",
                          mt: 2,
                        }}
                        align="left"
                      >
                        Net Amount
                      </Typography>
                      <Typography
                        sx={{
                          color: "#003F51",
                          font: "normal bold 16px NotoSansThai",
                          mt: 2,
                          mb: 1,
                        }}
                        align="left"
                      >
                        VAT
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item lg={6}>
                    <Box sx={{ justifyContent: "flex-end" }}>
                      <Typography
                        sx={{
                          color: "#003F51",
                          font: "normal bold 16px NotoSansThai",
                          mt: 6.5,
                        }}
                        align="right"
                      >
                        ฿ {orderTotalAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
                      </Typography>
                      <Typography
                        sx={{
                          color: "#003F51",
                          font: "normal bold 16px NotoSansThai",
                          mt: 2,
                        }}
                        align="right"
                      >
                        -
                      </Typography>
                      <Typography
                        sx={{
                          color: "#003F51",
                          font: "normal bold 16px NotoSansThai",
                          mt: 2,
                        }}
                        align="right"
                      >
                        -
                      </Typography>
                      <Typography
                        sx={{
                          color: "#003F51",
                          font: "normal bold 16px NotoSansThai",
                          mt: 2,
                          mb: 1,
                        }}
                        align="right"
                      >
                       -
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
                <Grid
                  p={1}
                  container
                  spacing={1}
                  sx={{
                    mt: 1,
                    borderTop: "3px solid #68939F",
                  }}
                >
                  <Grid item lg={6}>
                    <Box sx={{ justifyContent: "flex-start" }}>
                      <Typography
                        sx={{
                          color: "#003F51",
                          font: "bold 24px NotoSansThai",
                          mr: 15,
                        }}
                        align="left"
                      >
                        Total
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item lg={6}>
                    <Box sx={{ justifyContent: "flex-end" }}>
                      <Typography
                        sx={{
                          color: "#003F51",
                          font: "bold 24px NotoSansThai",
                        }}
                        align="right"
                      >
                        ฿ {orderTotalAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Grid></Grid>
            <Grid item xs={12} md={12} lg={12} xl={12}>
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
                    marginTop: "30px",
                    marginBottom: "50px",
                  }}
                  href="/main"
                >
                  New Order
                </Button>
              </Box>
            </Grid>
          </Grid>

        </Grid>

      </Grid>
    </Grid>
  );
};

export default OrderComplete;
