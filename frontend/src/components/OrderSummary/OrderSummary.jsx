import React, { useState, useEffect } from "react";
import {
    Grid,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableBody,
    Typography,
    Box,
    Alert,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
const OrderSummary = (props) => {
    const [carts, setCarts] = useState(props.carts);

    useEffect(() => {
        setCarts(props.carts);
    }, [props.carts]);

    const StyledTableCell = styled(TableCell)(({ theme }) => ({
        [`&.${tableCellClasses.head}`]: {
            backgroundColor: '#68939F',
            color: theme.palette.common.white,
            fontFamily: "NotoSansThai",
            fontSize: "14px",
            padding: "10px"
        },
        [`&.${tableCellClasses.body}`]: {
            font: "bold 14px NotoSansThai",
            color: '#003F51',
            padding: "5px"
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
                <Table cellSpacing="0" cellPadding="0">
                    <TableHead>
                        <TableRow sx={{ border: 0 }}>
                            <StyledTableCell sx={{ fontWeight: "600" }} align="left">Style</StyledTableCell>
                            <StyledTableCell sx={{ fontWeight: "600" }} align="right">Qty</StyledTableCell>
                            <StyledTableCell sx={{ fontWeight: "600" }} align="right">Amount (฿)</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {carts?.products && carts.products.length > 0 ? (
                            carts.products.map((product, productIdx) => {
                                let productTotalQty = 0;
                                let productTotalAmount = 0;

                                product.productDetails.forEach((detail) => {
                                    detail.items.forEach((item) => {
                                        productTotalQty += item.reqQty;
                                        // //productTotalAmount += (item.price * 1.07).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') * item.reqQty;
                                        // productTotalAmount += (item.price * 1.07) * item.reqQty;
                                        productTotalAmount += item.priceIncVat * item.reqQty;
                                    });
                                });

                                return product.productDetails.map((details, detailsIdx) => (
                                    <StyledTableRow key={`${productIdx}-${detailsIdx}`} sx={{ borderBottom: 'none' }}>
                                        {detailsIdx === product.productDetails.length - 1 && (
                                            <>
                                                <StyledTableCell align="left">{product.productName}</StyledTableCell>
                                                <StyledTableCell align="right">{productTotalQty}</StyledTableCell>
                                                <StyledTableCell align="right">
                                                    {Math.round(productTotalAmount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
                                                </StyledTableCell>
                                            </>
                                        )}
                                    </StyledTableRow>
                                ));
                            })
                        ) : (
                            <Alert key="warning" variant="warning" className="text-center">Order Not Found.</Alert>
                        )}
                    </TableBody>
                </Table>
                 {/* Add total quantity and total amount section */}
                <Grid p={1} container sx={{ borderTop: '2px solid #68939F', borderBottom: '2px solid #68939F', mt: 2 }}>
                    <Grid item lg={6}>
                        <Box sx={{ justifyContent: 'flex-start' }}>
                            <Typography sx={{ color: '#003F51', font: 'bold 16px NotoSansThai' }} align='left'>
                                Total Qty
                            </Typography>
                            <Typography sx={{ color: '#003F51', font: 'bold 16px NotoSansThai', mt: 1 }} align='left'>
                                Total Amount
                            </Typography>
                        </Box>
                    </Grid>
                    <Grid item lg={6}>
                        <Box sx={{ justifyContent: 'flex-end' }}>
                            <Typography sx={{ color: '#003F51', font: 'bold 16px NotoSansThai' }} align='right'>
                                {/* Display total quantity */}
                                {carts?.products
                                    ? carts.products
                                        .reduce((totalQty, product) => totalQty + product.productDetails.reduce((subTotalQty, detail) =>
                                            subTotalQty + detail.items.reduce((itemQtyTotal, item) => itemQtyTotal + item.reqQty, 0)
                                            , 0)
                                            , 0)
                                    : '0'}
                            </Typography>
                            <Typography sx={{ color: '#003F51', font: 'bold 16px NotoSansThai', mt: 1 }} align='right'>
                                
                                {carts?.products
                                    ? Math.round(
                                        carts.products.reduce((total, product) =>
                                            total + product.productDetails.reduce((subTotal, detail) =>
                                                subTotal + detail.items.reduce(
                                                    (itemTotal, item) => itemTotal + (item.priceIncVat * item.reqQty), 0
                                                )
                                                , 0)
                                            , 0)
                                    ).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')
                                    : '0.00'}
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>
            </TableContainer>
        </Grid>
    );
};

export default OrderSummary;

