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
    const [order, setOrder] = useState(props.order);
    const [carts, setCarts] = useState(props.carts);

    useEffect(() => {
        setCarts(props.carts);
    }, [props.carts]);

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

    const calculateSummary = (items) => {
        let totalQty = 0;
        let totalAmount = 0;

        items.forEach(size => {
            totalQty += size.reqQty;
            totalAmount += size.price * size.reqQty;
        });
        

        return { totalQty, totalAmount };
    }

    const totalSum = carts.reduce((sum, product) => {
        product.productDetails.forEach(detail => {
            const { totalAmount } = calculateSummary(detail.items);
            sum += totalAmount; 
        });
        return sum;
    }, 0);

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
                                Amount
                            </StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {carts.length > 0 ? (
                            carts.map((product, index) => (
                                product.productDetails.map((detail) => {
                                    const { totalQty, totalAmount } = calculateSummary(detail.items);
                                    return (
                                        <React.Fragment key={detail.productId}>
                                            <StyledTableRow key={detail.productId}>
                                                <StyledTableCell align="left">
                                                    {detail.productName} {detail.color}
                                                </StyledTableCell>
                                                <StyledTableCell align="right">
                                                    {totalQty}
                                                </StyledTableCell>
                                                <StyledTableCell align="right">
                                                    ฿ {totalAmount.toLocaleString()}
                                                </StyledTableCell>
                                            </StyledTableRow>
                                        </React.Fragment>
                                    );
                                })
                            ))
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
                            ฿ {totalSum.toLocaleString()}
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
                            ฿ {totalSum.toLocaleString()}
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
        </Grid>
    );
};

export default OrderSummary;

