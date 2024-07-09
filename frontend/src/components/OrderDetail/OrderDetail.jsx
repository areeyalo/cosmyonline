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
import ButtonQty from "../ButtonQty/ButtonQty";
import DeleteIcon from '@mui/icons-material/Delete';
import CartsService from "../../services/CartsService";
import Swal from "sweetalert2";
const OrderDetails = (props) => {
    const customerId = "95847";
    const [carts, setCarts] = useState(props.carts);
    const [cartEdit, setCartEdit] = useState([]);
    useEffect(() => {
        setCarts(props.carts);
    }, [props.carts]);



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

    const removeProduct = async (productproductIndex, detailproductIndex, sizeproductIndex) => {
        try {
            const result = await Swal.fire({
                title: "Do you want to delete item?",
                showDenyButton: true,
                showCancelButton: true,
                confirmButtonText: "Delete",
                denyButtonText: `Don't Delete`
            });
            setCarts(prevOrder => {
                const updatedOrder = [...prevOrder];
                const productDetails = updatedOrder[productproductIndex].productDetails;
                const itemss = productDetails[detailproductIndex].items;

                if (result.isConfirmed) {
                    CartsService.delItem(
                        customerId,
                        productDetails[detailproductIndex].productId,
                        productDetails[detailproductIndex].color,
                        itemss[detailproductIndex].cup,
                        itemss[sizeproductIndex].size
                    );

                    Swal.fire("Saved!", "", "success");
                    window.location.reload();
                } else if (result.isDenied) {
                    Swal.fire("Changes are not saved", "", "info");
                }

                itemss.splice(sizeproductIndex, 1);
                if (itemss.length === 0) {
                    productDetails.splice(detailproductIndex, 1);
                }
                if (productDetails.length === 0) {
                    updatedOrder.splice(productproductIndex, 1);
                }

                return updatedOrder;
            });
        } catch (error) {
            console.error('Error Delete item :', error);
            Swal.fire('Failed to Delete item', '', 'error');
        }
    };

    const handleEdit = (productIndex, detailIndex, itemIndex, newQty) => {
        const updatedCartData = [...carts];
        updatedCartData[productIndex].productDetails[detailIndex].items[itemIndex].reqQty = newQty;
        setCarts(updatedCartData);

        const response = updatedCartData.flatMap((productDetail, prodIdx) =>
            productDetail.productDetails.map((detail, detIdx) => ({
                productId: detail.productId,
                color: detail.color,
                items: detail.items
                    .filter((item, itmIdx) => detIdx === detailIndex && itmIdx === itemIndex)
                    .map(item => ({
                        cup: item.cup,
                        size: item.size,
                        reqQty: item.reqQty
                    }))
            })).filter(detail => detail.items.length > 0)
        );

        setCartEdit(response);
    };

    const handleSubmitEdit = async () => {
        try {
            const result = await Swal.fire({
                title: "Do you want to save the changes?",
                showDenyButton: true,
                showCancelButton: true,
                confirmButtonText: "Save",
                denyButtonText: `Don't save`
            });

            if (result.isConfirmed) {
                const updatePromises = cartEdit.map(detail =>
                    CartsService.updateReqQty(
                        customerId,
                        detail.productId,
                        detail.color,
                        detail.items
                    )
                );

                await Promise.all(updatePromises);

                Swal.fire("Saved!", "", "success");
                window.location.reload();
            } else if (result.isDenied) {
                Swal.fire("Changes are not saved", "", "info");
            }
        } catch (error) {
            console.error('Error updating reqQty:', error);
            Swal.fire('Failed to update', '', 'error');
        }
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
                    <TableBody>
                        {carts.map((product, productIndex) => (
                            product.productDetails.map((detail, detailIndex) => {
                                let totalQty = 0;
                                let totalAmount = 0;

                                detail.items.forEach((item) => {
                                    totalQty += item.reqQty;
                                    totalAmount += item.price * item.reqQty;
                                });

                                return (
                                    <React.Fragment key={`${productIndex}-${detailIndex}`}>
                                        {detail.items.map((item, itemIndex) => (
                                            <TableRow key={`${productIndex}-${detailIndex}-${itemIndex}`} sx={{ borderBottom: 'none' }}>
                                                {itemIndex === 0 && (
                                                    <StyledTableCell rowSpan={detail.items.length} sx={{ width: '15%', textAlign: 'center' }}>
                                                        <CardMedia
                                                            sx={{ width: 100, height: 100, margin: 'auto' }}
                                                            component="img"
                                                            image={detail.filePath}
                                                        />
                                                    </StyledTableCell>
                                                )}
                                                {itemIndex === 0 && (
                                                    <>
                                                        <StyledTableCell rowSpan={detail.items.length} sx={{ width: '15%', textAlign: 'center' }}>
                                                            {detail.productName}
                                                        </StyledTableCell>
                                                        <StyledTableCell rowSpan={detail.items.length} sx={{ width: '10%', textAlign: 'center' }}>
                                                            {detail.color}
                                                        </StyledTableCell>
                                                    </>
                                                )}
                                                <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>{item.cup}{item.size}({item.cupSap}{item.sizeSap})</StyledTableCell>
                                                <StyledTableCell sx={{ width: '10%', textAlign: 'left' }}>฿ {item.price}</StyledTableCell>
                                                <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>
                                                    <ButtonQty product={item.reqQty} onQtyChange={(newQty) => handleEdit(productIndex, detailIndex, itemIndex, newQty)} />
                                                </StyledTableCell>
                                                <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>
                                                    <IconButton
                                                        className="font-01-14"
                                                        aria-label="remove"
                                                        size="small"
                                                        onClick={() => removeProduct(productIndex, detailIndex, itemIndex)}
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
                                                    onClick={handleSubmitEdit}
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
        </Grid>
    );
};


export default OrderDetails;
