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
const OrderDetails = (props) => {
    const [order, setOrder] = useState(props.order);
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

    const removeProduct = (productIndex, detailIndex, sizeIndex) => {
        setOrder(prevOrder => {
            const updatedOrder = [...prevOrder];
            const productDetails = updatedOrder[productIndex].productDetail;
            const sizeDetails = productDetails[detailIndex].sizeDetail;

            sizeDetails.splice(sizeIndex, 1);
            if (sizeDetails.length === 0) {
                productDetails.splice(detailIndex, 1);
            }
            if (productDetails.length === 0) {
                updatedOrder.splice(productIndex, 1);
            }

            return updatedOrder;
        });
    };

    return (

        <Grid item lg={12}>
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
                                                                    onClick={() => removeProduct(index, detailIdx, sizeIdx)}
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
        </Grid>
    );
};


export default OrderDetails;
