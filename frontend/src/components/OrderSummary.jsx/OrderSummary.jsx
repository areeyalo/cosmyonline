import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { NumericFormat } from "react-number-format";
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
import Grid2 from "@mui/material/Unstable_Grid2/Grid2";

const OrderSummary = () => {
    const StyledTableCell = styled(TableCell)(({ theme }) => ({
        [`&.${tableCellClasses.head}`]: {
            backgroundColor: '#68939F',
            color: theme.palette.common.white,
            fontFamily: "NotoSansThai",
            fontSize: "16px",
        },
        [`&.${tableCellClasses.body}`]: {
            font: "bold 16px NotoSansThai",
            color:'#003F51'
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

    const order = [
        { productId: 'WB3X26', qty: 50, amount: 21250 },
        { productId: 'WU3194', qty: 200, amount: 368200 },
        { productId: 'WY1128', qty: 150, amount: 154150 }
    ]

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
                        {order.length > 0 ? (
                            order.map((row) => {
                                return (
                                    <StyledTableRow key={row.productId}>
                                        <StyledTableCell align="left">
                                            {row.productId}
                                        </StyledTableCell>
                                        <StyledTableCell align="right">
                                            {row.qty}
                                        </StyledTableCell>
                                        <StyledTableCell align="right">
                                            {row.amount}
                                        </StyledTableCell> 
                                    </StyledTableRow>
                                );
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
                            ฿ 548,658
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='right'>
                            -
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='right'>
                            ฿ 548,658
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1, mb: 1 }} align='right'>
                            ฿ 56,241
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
                            ฿ 548,658
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            <Box align="center" sx={{ mt: 4 }}>
                <Button variant="contained"
                    color="primary"
                    sx={{
                        font: 'bold 18px NotoSansThai',
                        width: '600px',
                        height: '40px',
                    }}>Comfirm Order</Button>
            </Box>
        </Grid>
    );
};

export default OrderSummary;
