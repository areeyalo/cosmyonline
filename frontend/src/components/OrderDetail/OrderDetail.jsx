import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
    Grid,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableBody,
    Typography,
    CardMedia,
    Button,
    IconButton,
    Card,
} from "@mui/material";

import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import ButtonQty from "../ButtonQty/ButtonQty";
import DeleteIcon from '@mui/icons-material/Delete';
import CartsService from "../../services/CartsService";
import Swal from "sweetalert2";
import { showLoading, unLoading } from "../../redux/action/loadingAction";
import AlertService from "../../services/AlertService";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        fontWeight: "600",
        backgroundColor: '#68939F',
        color: theme.palette.common.white,
        fontSize: "14px",
        borderBottom: 'none',
        padding: "10px"
    },
    [`&.${tableCellClasses.body}`]: {
        font: "600 14px NotoSansThai",
        color: '#003F51',
        borderBottom: 'none',
        padding: "3px"

    },
}));

const StyledTableCell2 = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        fontWeight: "500",
        backgroundColor: '#68939F',
        color: theme.palette.common.white,
        fontSize: "14px",
        borderBottom: 'none',
        padding: "5px",
        minWidth: 5,
    },
    [`&.${tableCellClasses.body}`]: {
        font: "bold 14px NotoSansThai",
        color: '#003F51',
        borderBottom: '3px solid #68939F',
        padding: "5px",
        minWidth: 5,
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

const OrderDetail = (props) => {
    const [carts, setCarts] = useState(props.carts);
    const [cartEdit, setCartEdit] = useState([]);
    const [customerId, setCustomerId] = useState("");
    const dispatch = useDispatch();
    const [qtyCheck, setQtyCheck] = useState([]);
    useEffect(() => {
        setCarts(props.carts);
    }, [props.carts]);

    useEffect(() => {
        setCustomerId(localStorage.getItem("id"));
    });

    const removeProduct = async (productsIndex, detailIndex, itemIndex) => {
        try {
            const result = await Swal.fire({
                icon: "warning",
                title: "Do you want to remove item?",
                showCancelButton: true,
                cancelButtonColor: "#d33",
                confirmButtonColor: "#3085d6",
                confirmButtonText: "Delete",
            });
            if (result.isDismissed) {
                window.location.reload();
                return;
            }
            if (result.isConfirmed) {
                dispatch(showLoading());
                setCarts(prevOrder => {
                    const updatedOrder = { ...prevOrder };
                    const product = updatedOrder.products;

                    if (product[productsIndex] && product[productsIndex].productDetails[detailIndex]) {
                        const productDetails = product[productsIndex].productDetails;
                        const items = productDetails[detailIndex].items;
                        if (items[itemIndex]) {
                            CartsService.delItem(
                                customerId,
                                product[productsIndex].productId,
                                productDetails[detailIndex].color,
                                items[itemIndex].cup,
                                items[itemIndex].size
                            );

                            items.splice(itemIndex, 1);
                            if (items.length === 0) {
                                productDetails.splice(detailIndex, 1);
                            }
                            if (productDetails.length === 0) {
                                updatedOrder.products.splice(productsIndex, 1);
                            }
                            AlertService.showMessageSuccessAndRedirect("Remove Items Successfully.", "/shoppingcart");
                        }
                    }
                    return updatedOrder;
                });
                dispatch(unLoading());
            }
        } catch (error) {
            AlertService.showMessageErrorAndRedirect(error, "/shoppingcart");
            console.error('Error Delete item:', error);
        }
    };

    const handleEdit = (productsIndex, detailIndex, itemIndex, newQty) => {
        setQtyCheck(prev => {
            const updatedQtyCheck = prev.map(qty =>
                (qty.productsIndex === productsIndex &&
                qty.detailIndex === detailIndex &&
                qty.itemIndex === itemIndex)
                    ? { ...qty, reqQty: newQty } 
                    : qty
            );
    
            if (!updatedQtyCheck.some(qty =>
                qty.productsIndex === productsIndex &&
                qty.detailIndex === detailIndex &&
                qty.itemIndex === itemIndex
            )) {
                updatedQtyCheck.push({ productsIndex, detailIndex, itemIndex, reqQty: newQty });
            }
    
            return updatedQtyCheck;
        });
    
        if (newQty === 0) {
            return removeProduct(productsIndex, detailIndex, itemIndex);
        }
    
        setCarts(prevCarts => {
            const updatedCarts = { ...prevCarts };
    
            updatedCarts.products = prevCarts.products.map((product, pIndex) => ({
                ...product,
                productDetails: product.productDetails.map((detail, dIndex) => ({
                    ...detail,
                    items: detail.items.map((item, iIndex) =>
                        (pIndex === productsIndex && dIndex === detailIndex && iIndex === itemIndex)
                            ? { ...item, reqQty: newQty }
                            : item
                    )
                }))
            }));
    
            const response = updatedCarts.products.flatMap(product =>
                product.productDetails.map(detail => ({
                    productId: product.productId,
                    color: detail.color,
                    items: detail.items.map(({ cup, size, reqQty }) => ({ cup, size, reqQty }))
                }))
            );
    
            setCartEdit(response);
            return updatedCarts;
        });
    };
    
    
    const handleSubmitEdit = async () => {
        try {
            const result = await Swal.fire({
                icon: "warning",
                title: "Do you want to confirm quantity?",
                showCancelButton: true,
                cancelButtonColor: "#d33",
                confirmButtonColor: "#3085d6",
                confirmButtonText: "Confirm",
            });

            if (result.isConfirmed) {
                dispatch(showLoading());
                console.log(cartEdit)
                  await CartsService.updateReqQty(
                        customerId,
                        cartEdit
                    )
                dispatch(unLoading());
                AlertService.showMessageSuccessAndRedirect("Update Quantity Successfully.", "/shoppingcart");
            }
        } catch (error) {
            console.error('Error updating Quantity:', error);
            Swal.fire('Failed to update', '', 'error');
        }
    };

    return (
        <Grid item lg={12}>
            <TableContainer component={Card} sx={{ height: 'calc(100vh - 150px)', overflowY: 'auto', position: "relative" }}>
                <Table stickyHeader aria-label="sticky table" sx={{ width: '100%', tableLayout: 'fixed' }}>
                    <TableHead>
                        <TableRow>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>#</StyledTableCell>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Style</StyledTableCell>
                            <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>Color</StyledTableCell>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Size</StyledTableCell>
                            <StyledTableCell sx={{ width: '10%', textAlign: 'right' }}>Price(฿)</StyledTableCell>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'right' }}>Quantity</StyledTableCell>
                            <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>Actions</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>

                        {carts && carts.products && carts.products.map((product, productsIndex) => {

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

                            return (
                                <React.Fragment key={`${productsIndex}`}>
                                    {product.productDetails.map((detail, detailIndex) => (
                                        <React.Fragment key={`${productsIndex}-${detailIndex}`}>
                                            {detail.items.map((item, itemIndex) => (
                                                <TableRow key={`${productsIndex}-${detailIndex}-${itemIndex}`} sx={{ borderBottom: 'none' }}>
                                                    {itemIndex === 0 && (
                                                        <StyledTableCell rowSpan={detail.items.length} sx={{ width: '15%', textAlign: 'center' }}>
                                                            <CardMedia
                                                                sx={{ width: 60, height: 60, margin: 'auto' }}
                                                                component="img"
                                                                image={detail.filePath && detail.filePath.trim() !== "" ? detail.filePath : "../../../assets/images/products/noimage.jpg"}
                                                            />
                                                        </StyledTableCell>
                                                    )}
                                                    {itemIndex === 0 && (
                                                        <>
                                                            <StyledTableCell rowSpan={detail.items.length} sx={{ width: '15%', textAlign: 'center' }}>
                                                                {product.productName}
                                                            </StyledTableCell>
                                                            <StyledTableCell rowSpan={detail.items.length} sx={{ width: '10%', textAlign: 'center' }}>
                                                                {detail.color}
                                                            </StyledTableCell>
                                                        </>
                                                    )}
                                                    <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>{item.cup}{item.size}({item.cupSap}{item.sizeSap})</StyledTableCell>
                                                    {/* <StyledTableCell sx={{ width: '10%', textAlign: 'right' }}>{(item.price*1.07).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</StyledTableCell>
                                                    <StyledTableCell sx={{ width: '10%', textAlign: 'right' }}>{item.priceIncVat.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</StyledTableCell> */}
                                                    <StyledTableCell sx={{ width: '10%', textAlign: 'right' }}>
                                                        {item.priceIncVat != null
                                                            //ดั้งเดิม
                                                            // ? item.priceIncVat.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')
                                                            // : "-"

                                                            ? Math.round(item.priceIncVat).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')
                                                            : "-"
                                                        }
                                                    </StyledTableCell>
                                                    <StyledTableCell sx={{ width: '15%', textAlign: 'right' }}>
                                                        <ButtonQty product={item.reqQty} onQtyChange={(newQty) => handleEdit(productsIndex, detailIndex, itemIndex, newQty)} />
                                                    </StyledTableCell>
                                                    {!qtyCheck.some(qty =>
                                                        qty.productsIndex === productsIndex &&
                                                        qty.detailIndex === detailIndex &&
                                                        qty.itemIndex === itemIndex
                                                    ) && (
                                                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>
                                                                <IconButton
                                                                    className="font-01-14"
                                                                    aria-label="remove"
                                                                    size="small"
                                                                    onClick={() => removeProduct(productsIndex, detailIndex, itemIndex)}
                                                                    color="error"
                                                                >
                                                                    <DeleteIcon />
                                                                </IconButton>
                                                            </StyledTableCell>
                                                        )}
                                                    {qtyCheck.length > 0 && qtyCheck[qtyCheck.length - 1].productsIndex === productsIndex &&
                                                        qtyCheck[qtyCheck.length - 1].detailIndex === detailIndex &&
                                                        qtyCheck[qtyCheck.length - 1].itemIndex === itemIndex && (
                                                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>
                                                                <Button
                                                                    variant="contained"
                                                                    sx={{
                                                                        backgroundColor: 'success.main',
                                                                        color: '#FFFFFF',
                                                                        '&:hover': {
                                                                            backgroundColor: 'success.main',
                                                                        },
                                                                        minWidth: '100px',
                                                                        height: '30px',
                                                                        font: 'bold 14px NotoSansThai',
                                                                        textTransform: 'none'
                                                                    }}
                                                                    onClick={handleSubmitEdit}
                                                                >
                                                                    Confirm
                                                                </Button>
                                                            </StyledTableCell>
                                                        )}
                                                </TableRow>
                                            ))}

                                            <StyledTableCell2 colSpan={7} />
                                            {detailIndex === product.productDetails.length - 1 && (
                                                <>
                                                    <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderTop: '3px solid #68939F' }}>
                                                        <StyledTableCell colSpan={4} />
                                                        <StyledTableCell>
                                                            <Typography align='right' sx={{ color: '#254151', font: 'bold 14px NotoSansThai' }}>QTY</Typography>
                                                        </StyledTableCell>
                                                        <StyledTableCell colSpan={1} />
                                                        <StyledTableCell align='right'>{productTotalQty}</StyledTableCell>
                                                    </StyledTableRow>

                                                    <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderBottom: '3px solid #68939F' }}>
                                                        <StyledTableCell colSpan={4} />
                                                        <StyledTableCell>
                                                            <Typography align='right' sx={{ color: '#254151', font: 'bold 14px NotoSansThai' }}>Amount</Typography>
                                                        </StyledTableCell>
                                                        <StyledTableCell colSpan={1} />
                                                        <StyledTableCell align='right'>฿ {Math.round(productTotalAmount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</StyledTableCell>
                                                    </StyledTableRow>
                                                </>
                                            )}
                                        </React.Fragment>
                                    ))}
                                </React.Fragment>
                            );
                        })
                        }
                    </TableBody>
                </Table>
            </TableContainer>
        </Grid>
    );
};


export default OrderDetail;
