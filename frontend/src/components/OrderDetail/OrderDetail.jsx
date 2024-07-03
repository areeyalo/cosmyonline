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
    const [carts, setCarts] = useState(props.carts);

    useEffect(() => {
        setCarts(props.carts);
    }, [props.carts]);

    console.log(carts)

    const StyledTableCell = styled(TableCell)(({ theme }) => ({
        [`&.${tableCellClasses.head}`]: {
            fontWeight: "bold",
            backgroundColor: '#68939F',
            color: theme.palette.common.white,
            fontFamily: "NotoSansThai",
            fontSize: "16px",
            borderBottom: 'none',
        },
        [`&.${tableCellClasses.body}`]: {
            font: "bold 16px NotoSansThai",
            color: '#003F51',
            borderBottom: 'none',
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
            detail.items.forEach(size => {
                totalQty += size.reqQty;
                totalAmount += size.price * size.reqQty;
            });
        });

        return { totalQty, totalAmount };
    };

    const removeProduct = (productIndex, detailIndex, sizeIndex) => {
        setCarts(prevOrder => {
            const updatedOrder = [...prevOrder];
            const productDetails = updatedOrder[productIndex].productDetails;
            const itemss = productDetails[detailIndex].items;

            itemss.splice(sizeIndex, 1);
            if (itemss.length === 0) {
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
        <TableContainer component={Card} sx={{ height: 'calc(100vh - 150px)', overflow: 'hidden', position: "relative" }}>
            <Table stickyHeader aria-label="sticky table" sx={{ width: '100%', tableLayout: 'fixed' }}>
                <TableHead>
                    <TableRow>
                        <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>#</StyledTableCell>
                        <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Product ID</StyledTableCell>
                        <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>Color</StyledTableCell>
                        <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>Size</StyledTableCell>
                        <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>Price</StyledTableCell>
                        <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Qty</StyledTableCell>
                        <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}></StyledTableCell>
                    </TableRow>
                </TableHead>
            </Table>
            <TableContainer sx={{ maxHeight: 'calc(100vh - 250px)', overflow: 'auto' }}>
                <Table stickyHeader aria-label="sticky table" sx={{ width: '100%', tableLayout: 'fixed' }}>
                    <TableBody>
                        {carts.map((product, index) => (
                            product.productDetails.map((detail, detailIdx) => {
                                let totalQty = 0;
                                let totalAmount = 0;
    
                                detail.items.forEach((item) => {
                                    totalQty += item.reqQty;
                                    totalAmount += item.price * item.reqQty;
                                });
    
                                return (
                                    <React.Fragment key={`${index}-${detailIdx}`}>
                                        {detail.items.map((item, itemIdx) => (
                                            <TableRow key={`${index}-${detailIdx}-${itemIdx}`} sx={{ borderBottom: 'none' }}>
                                                {itemIdx === 0 && (
                                                    <StyledTableCell rowSpan={detail.items.length} sx={{ width: '15%', textAlign: 'center' }}>
                                                        <CardMedia
                                                            sx={{ width: 100, height: 100, margin: 'auto' }}
                                                            component="img"
                                                            image={detail.filePath}
                                                        />
                                                    </StyledTableCell>
                                                )}
                                                {itemIdx === 0 && (
                                                    <>
                                                        <StyledTableCell rowSpan={detail.items.length} sx={{ width: '15%', textAlign: 'center' }}>
                                                            {detail.productId}
                                                        </StyledTableCell>
                                                        <StyledTableCell rowSpan={detail.items.length} sx={{ width: '10%', textAlign: 'center' }}>
                                                            {detail.color}
                                                        </StyledTableCell>
                                                    </>
                                                )}
                                                <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>{item.cup}{item.size}({item.cupSap}{item.sizeSap})</StyledTableCell>
                                                <StyledTableCell sx={{ width: '10%', textAlign: 'left' }}>฿ {item.price}</StyledTableCell>
                                                <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}><ButtonQty product={item.reqQty} /></StyledTableCell>
                                                <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>
                                                    <IconButton
                                                        className="font-01-14"
                                                        aria-label="remove"
                                                        size="small"
                                                        onClick={() => removeProduct(index, detailIdx, itemIdx)}
                                                        color="error"
                                                    >
                                                        <DeleteIcon />
                                                    </IconButton>
                                                </StyledTableCell>
                                            </TableRow>
                                        ))}
                                        <StyledTableRow sx={{ borderBottom: '2px solid #68939F' }}>
                                            <StyledTableCell colSpan={6} />
                                            <StyledTableCell sx={{ textAlign: 'center' }}>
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
                                                >
                                                    Edit
                                                </Button>
                                            </StyledTableCell>
                                        </StyledTableRow>  
                                        <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderTop: '3px solid #68939F' }}>
                                            <StyledTableCell colSpan={5} />
                                            <StyledTableCell >
                                                <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>QTY</Typography>
                                            </StyledTableCell>
                                            <StyledTableCell align='center'>{totalQty}</StyledTableCell>
                                        </StyledTableRow>
                                        <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderBottom: '3px solid #68939F' }}>
                                            <StyledTableCell colSpan={5} />
                                            <StyledTableCell>
                                                <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>Amount</Typography>
                                            </StyledTableCell>
                                            <StyledTableCell align='center'>฿ {totalAmount.toLocaleString()}</StyledTableCell>
                                        </StyledTableRow>
                                    </React.Fragment>
                                );
                            })
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </TableContainer>
    </Grid>
    );
};


export default OrderDetails;
