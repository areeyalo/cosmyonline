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
    CardMedia,
    Button,
    IconButton,
    Card,
    CardContent,
    Box,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import imgTest from "../../assets/images/product/WB7951.jpg";
import ButtonQty from "../ButtonQty/ButtonQty";
import DeleteIcon from '@mui/icons-material/Delete';
const OrderDetails = () => {

    const StyledTableCell = styled(TableCell)(({ theme }) => ({
        [`&.${tableCellClasses.head}`]: {
            fontWeight: "bold",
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

    const order = [{
        productId: "WB3X26",
        productDetail: [{
            color: "BE",
            imgProd: { imgTest },
            sizeDetail: [{ size: "A2", price: 790, qty: 100, }, { size: "A3", price: 790, qty: 150, }]
        }, {
            color: "BL",
            imgProd: { imgTest },
            sizeDetail: [{ size: "A2", price: 790, qty: 100, }, { size: "A3", price: 790, qty: 150, }]
        }]
    }, {
        productId: "WU3194",
        productDetail: [{
            imgProd: { imgTest },
            color: "BE",
            sizeDetail: [{ size: "A2", price: 790, qty: 150, }, { size: "A3", price: 790, qty: 150, }]
        }]
    }, {
        productId: "WB7951",
        productDetail: [{
            imgProd: { imgTest },
            color: "BL",
            sizeDetail: [{ size: "A2", price: 790, qty: 150, }, { size: "A3", price: 790, qty: 150, }]
        }]
    }, {
        productId: "WB3A14",
        productDetail: [{
            imgProd: { imgTest },
            color: "GR",
            sizeDetail: [{ size: "A2", price: 790, qty: 150, }, { size: "A3", price: 790, qty: 150, }]
        }]
    }]

    const calculateSummary = (productDetails) => {
        let totalQty = 0;
        let totalAmount = 0;

        productDetails.forEach(detail => {
            detail.sizeDetail.forEach(size => {
                totalQty += size.qty;
                totalAmount += size.price * size.qty;
            });
        });

        return { totalQty, totalAmount };
    };

    return (

        <Grid item lg={12}>
            <Box p={3}>
                <TableContainer component={Card} sx={{ height: 'calc(100vh - 150px)', overflow: 'hidden',position:"relative" }}>
                    <Table stickyHeader aria-label="sticky table">
                        <TableHead>
                            <TableRow>
                                <StyledTableCell sx={{ textAlign: 'center', minWidth: '100px' }}>#</StyledTableCell>
                                <StyledTableCell sx={{ minWidth: '100px' }}>Product ID</StyledTableCell>
                                <StyledTableCell sx={{ minWidth: '80px' }}>Color</StyledTableCell>
                                <StyledTableCell sx={{ minWidth: '100px' }}>Size</StyledTableCell>
                                <StyledTableCell sx={{ minWidth: '100px' }}>Price</StyledTableCell>
                                <StyledTableCell sx={{ textAlign: 'center', minWidth: '100px' }}>Qty</StyledTableCell>
                                <StyledTableCell sx={{ minWidth: '50px' }}></StyledTableCell>
                            </TableRow>
                        </TableHead>
                    </Table>
                    <TableContainer sx={{ maxHeight: 'calc(100vh - 250px)', overflow: 'auto' }}>
                        <Table aria-label="simple table">
                            <TableBody>
                                {order.map((product, index) => {
                                    const { totalQty, totalAmount } = calculateSummary(product.productDetail);

                                    return (
                                        <React.Fragment key={index}>
                                            <TableRow sx={{ borderBottom: 'none' }}>
                                                <StyledTableCell colSpan={6} sx={{ height: '5px', borderBottom: 'none' }} />
                                            </TableRow>
                                            {product.productDetail.map((detail, detailIdx) => (
                                                <React.Fragment key={`${index}-${detailIdx}`}>
                                                    {detail.sizeDetail.map((size, sizeIdx) => (
                                                        <StyledTableRow key={`${index}-${detailIdx}-${sizeIdx}`}>
                                                            {sizeIdx === 0 && detailIdx === 0 && (
                                                                <StyledTableCell
                                                                    rowSpan={product.productDetail.reduce((acc, cur) => acc + cur.sizeDetail.length, 0)}
                                                                    sx={{ textAlign: 'left' }}
                                                                >
                                                                    <CardMedia
                                                                        sx={{ width: 100, height: 100, margin: 'auto' }}
                                                                        component="img"
                                                                        image={imgTest}
                                                                    />
                                                                </StyledTableCell>
                                                            )}
                                                            {sizeIdx === 0 && detailIdx === 0 && (
                                                                <StyledTableCell rowSpan={product.productDetail.reduce((acc, cur) => acc + cur.sizeDetail.length, 0)}>
                                                                    {product.productId}
                                                                </StyledTableCell>
                                                            )}
                                                            {sizeIdx === 0 && (
                                                                <StyledTableCell rowSpan={detail.sizeDetail.length}>
                                                                    {detail.color}
                                                                </StyledTableCell>
                                                            )}
                                                            <StyledTableCell sx={{ textAlign: 'right' }}>{size.size}</StyledTableCell>
                                                            <StyledTableCell sx={{ textAlign: 'right' }}>฿ {size.price}</StyledTableCell>
                                                            <StyledTableCell sx={{ textAlign: 'right' }}><ButtonQty product={size.qty} /></StyledTableCell>
                                                            <StyledTableCell sx={{ textAlign: 'right' }}>
                                                                <IconButton
                                                                    className="font-01-14"
                                                                    aria-label="remove"
                                                                    size="small"
                                                                    // onClick={(e) => removeQty()}
                                                                    color="error"
                                                                >
                                                                    <DeleteIcon />
                                                                </IconButton>
                                                            </StyledTableCell>
                                                        </StyledTableRow>
                                                    ))}
                                                </React.Fragment>
                                            ))}
                                            <StyledTableRow>
                                                <StyledTableCell colSpan={5} />
                                                <StyledTableCell>
                                                </StyledTableCell>
                                                <StyledTableCell align='right'>
                                                    <Button
                                                        variant="contained"
                                                        sx={{
                                                            backgroundColor: '#254151',
                                                            color: '#FFFFFF',
                                                            '&:hover': {
                                                                backgroundColor: '#4F7D8C',
                                                            },
                                                            minWidth: '100px',
                                                            height: '30px',
                                                            font: 'bold 16px NotoSansThai',
                                                        }}
                                                    // onClick={() => handleEdit(product.productId)}
                                                    >
                                                        Edit
                                                    </Button>
                                                </StyledTableCell>
                                            </StyledTableRow>
                                            <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderTop: '3px solid #68939F' }}>
                                                <StyledTableCell colSpan={5} />
                                                <StyledTableCell>
                                                    <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>QTY</Typography>
                                                </StyledTableCell>
                                                <StyledTableCell align='right'>{totalQty}</StyledTableCell>
                                            </StyledTableRow>
                                            <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderBottom: '3px solid #68939F' }}>
                                                <StyledTableCell colSpan={5} />
                                                <StyledTableCell>
                                                    <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>Amount</Typography>
                                                </StyledTableCell>
                                                <StyledTableCell align='right'>฿ {totalAmount.toLocaleString()}</StyledTableCell>
                                            </StyledTableRow>
                                        </React.Fragment>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </TableContainer>
            </Box>
        </Grid>
    );
};


export default OrderDetails;
