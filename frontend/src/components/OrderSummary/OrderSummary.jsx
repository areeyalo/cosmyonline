import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
    Grid,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableBody,
    ListItemText,
    Typography,
    Box,
    Button,
    Alert,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
const OrderSummary = (props) => {
    const [carts, setCarts] = useState(props.carts);

    useEffect(() => {
        setCarts(props.carts);
    }, [props.carts]);

    console.log(carts)
    const StyledTableCell = styled(TableCell)(({ theme }) => ({
        [`&.${tableCellClasses.head}`]: {
            backgroundColor: '#68939F',
            color: theme.palette.common.white,
            fontFamily: "NotoSansThai",
            fontSize: "16px",
        },
        [`&.${tableCellClasses.body}`]: {
            font: "bold 16px NotoSansThai",
            color: '#003F51'
        },
    }));

    const StyledTableRow = styled(TableRow)(({ theme }) => ({
        '&:nth-of-type(odd)': {
        },
        '& td, & th': {
            borderBottom: 'none',
        },
        '&:last-child td, &:last-child th': {
            borderBottom: 'none',
        },
    }));

    return (
        <Grid item xs={12} md={12} lg={12} xl={12}>
            <TableContainer>
                <Table
                    cellSpacing="0"
                    cellPadding="0"
                    sx={{
                    }}
                >
                    <TableHead>
                        <TableRow
                            sx={{
                                border: 0,
                            }}
                        >
                            <StyledTableCell sx={{ fontWeight: "600" }} align="left">
                                Product ID
                            </StyledTableCell>
                            <StyledTableCell sx={{ fontWeight: "600" }} align="right">
                                Qty
                            </StyledTableCell>
                            <StyledTableCell sx={{ fontWeight: "600" }} align="right">
                                Amount (฿)
                            </StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {carts.products && carts.products.length > 0 ? (
                                carts.products.map((product, productIdx) => {
                                    let productTotalQty = 0;
                                    let productTotalAmount = 0;

                                    product.productDetails.forEach((detail) => {
                                        detail.items.forEach((item) => {
                                            productTotalQty += item.reqQty;
                                            productTotalAmount += item.price * item.reqQty;
                                        });
                                    });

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
            <Grid p={2} container spacing={2} sx={{ borderTop: '3px solid #68939F', borderBottom: '3px solid #68939F', mt: 3 }}>
                <Grid item lg={6}>
                    <Box sx={{ justifyContent: 'flex-start' }}>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='left'>
                            Amount
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='left'>
                            Discount
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='left'>
                            Net Amount
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1, mb: 1 }} align='left'>
                            VAT
                        </Typography>
                    </Box>
                </Grid>
                <Grid item lg={6}>
                    <Box sx={{ justifyContent: 'flex-end' }}>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='right'>
                            {/* Add amount here if needed */}
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='right'>
                            -
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='right'>
                            -
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1, mb: 1 }} align='right'>
                            -
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Grid p={2} container spacing={2} sx={{ mt: 1 }}>
                <Grid item lg={6}>
                    <Box sx={{ justifyContent: 'flex-start' }}>
                        <Typography sx={{ color: '#003F51', font: 'bold 24px NotoSansThai' }} align='left'>
                            Total
                        </Typography>
                    </Box>
                </Grid>
                <Grid item lg={6}>
                    <Box sx={{ justifyContent: 'flex-end' }}>
                        <Typography sx={{ color: '#003F51', font: 'bold 24px NotoSansThai' }} align='right'>
                            {/* Add total amount here if needed */}
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
        </Grid>
    );
};

export default OrderSummary;

