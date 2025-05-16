import React, { useEffect, useState } from "react";
import {
    Grid,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableBody,
    Box,
    Button,
    Alert,
    TextField,
    Card
} from "@mui/material";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import CartsService from "../../services/CartsService";
import { unLoading, showLoading } from "../../redux/action/loadingAction";
import { useDispatch, useSelector } from "react-redux";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { createRoot } from 'react-dom/client';
import { updateCartQuantity, updateCartSeqNo } from "../../redux/action/updateCart";
import Swal from "sweetalert2";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        fontWeight: "bold",
        backgroundColor: '#68939F',
        color: theme.palette.common.white,
        fontFamily: "NotoSansThai",
        fontSize: "16px",
        padding: "10px"
    },
    [`&.${tableCellClasses.body}`]: {
        font: "bold 16px NotoSansThai",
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

const OrderSelect = (props) => {
    const { productId, selectedColor, productCupsize, formData, setFormData } = props;
    const [customerId, setCustomerId] = useState("");
       
    const dispatch = useDispatch();
    const cartQuantity = useSelector((state) => state.cart.quantity);
    const cartMaxSeqNo = useSelector((state) => state.cart.seqNo);
    const newFormData = {};
    useEffect(() => {
        setCustomerId(localStorage.getItem("id"));
    });

    useEffect(() => {
        if (selectedColor) {
          const resetFormData = {};
          productCupsize.forEach(row => {
            resetFormData[row.cupSizeId] = ''; 
          });
          setFormData(resetFormData);
        }
      }, [selectedColor, productCupsize, setFormData]);

    const onQtyChange = async () => {

        productCupsize.forEach(row => {

            const value = document.getElementById(`outlined-required-${row.cupSizeId}`).value;
            newFormData[row.cupSizeId] = value; 
        });
    
        setFormData(prevData => ({
            ...prevData,
            ...newFormData, 
        }));
    }
   
    const handleSubmit = async () => {
    
        if (selectedColor == null || selectedColor == undefined) {
            Swal.fire({
                icon: "warning",
                title: "Warning",
                text: "Please select colors!",
                confirmButtonText: "OK",
            }).then((result) => {
                if (result.isConfirmed) {
                }
            });
            return; 
        }
    
        const items = productCupsize
            .map((row) => ({
                seqNo: cartMaxSeqNo + 10,
                cup: row.cup,
                size: row.size,
                reqQty: parseInt(formData[row.cupSizeId]) || 0,
                price: row.price
            }))
            .filter((item) => item.reqQty > 0);
    
        if (items.length > 0) {
            const result = [
                {
                    productId: productId,
                    productDetails: [
                        {
                            color: selectedColor,
                            items: items,
                        },
                    ],
                },
            ];
    
            // Animation part
            const button = document.querySelector('#addToCartButton');
            const cartIcon = document.querySelector('#cartIcon');
    
            if (button && cartIcon) {
                const buttonRect = button.getBoundingClientRect();
                const cartRect = cartIcon.getBoundingClientRect();
    
                const flyItem = document.createElement('div');
                flyItem.classList.add('fly-to-cart');
                document.body.appendChild(flyItem);
    
                flyItem.style.setProperty('--button-x', `${buttonRect.left}px`);
                flyItem.style.setProperty('--button-y', `${buttonRect.top}px`);
                flyItem.style.setProperty('--cart-x', `${cartRect.left}px`);
                flyItem.style.setProperty('--cart-y', `${cartRect.top}px`);
    
                flyItem.style.top = `${buttonRect.top}px`;
                flyItem.style.left = `${buttonRect.left}px`;
    
                const root = createRoot(flyItem);
                root.render(<ShoppingCartIcon sx={{ color: '#003F51', fontSize: '50px' }} />);
    
                flyItem.addEventListener('animationend', () => {
                    root.unmount();
                    flyItem.remove();
                });
            }
    
            try {
                dispatch(showLoading());
                if (cartQuantity !== 0) {
                    await CartsService.createItemsCart(customerId, productId, selectedColor, items);
                } else {
                    await CartsService.createCart(customerId, result);
                }
                dispatch(unLoading());
                // Update cart
                const cartsResponse = await CartsService.getCarts(customerId);
                const carts = cartsResponse.data;
    
                let totalQty = 0;
                let maxSeqNo = 0;
                carts.products.forEach(product => {
                    product.productDetails.forEach(detail => {
                        detail.items.forEach(item => {
                            totalQty += item.reqQty;
    
                            if (item.seqNo > maxSeqNo) {
                                maxSeqNo = item.seqNo;
                            }
                        });
                    });
                });
    
                dispatch(updateCartQuantity(totalQty));
                dispatch(updateCartSeqNo(maxSeqNo));
                const resetFormData = {};
                productCupsize.forEach(row => {
                  resetFormData[row.cupSizeId] = ''; 
                });
                setFormData(resetFormData);
            } catch (error) {
                console.error('Error handling cart operation:', error);
                await Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "There was an error processing your request.",
                    confirmButtonText: "OK",
                }).then((result) => {
                    if (result.isConfirmed) {
                        dispatch(unLoading());
                    }
                });
            }
        } else {
            Swal.fire({
                icon: "warning",
                title: "Warning",
                text: "Please add order qty!",
                confirmButtonText: "OK",
            }).then((result) => {
                if (result.isConfirmed) {
                    dispatch(unLoading());
                }
            });
        }
    };

    const roundVatTo00 = (price, vatRate = 1.07) => {
        const value = price * vatRate;
        return (Math.round(value)).toFixed(2);
      }
    

    return (
        <Grid item xs={12} md={12} lg={12} xl={12}>
              <TableContainer component={Card} sx={{ height: 'calc(100vh - 150px)', overflowY: 'auto', position: "relative" }}>
              <Table stickyHeader aria-label="sticky table" sx={{ width: '100%', tableLayout: 'fixed' }}>
            {/* <TableContainer>
                <Table sx={{ minWidth: 650 }} size="small" */}
                    {/* cellSpacing="0"
                    cellPadding="0"
                > */}
                    <TableHead>
                        <TableRow
                            sx={{
                                border: 0,
                            }}
                        >
                            <StyledTableCell sx={{ width: '25%' }} align="center">
                                Cup / Size
                            </StyledTableCell>
                            <StyledTableCell sx={{ width: '15%' }} align="right">
                                Price (฿)
                            </StyledTableCell>
                            <StyledTableCell sx={{ width: '25%' }} align="right">
                                Stock
                            </StyledTableCell>
                            <StyledTableCell sx={{ width: '15%' }} align="center">
                            </StyledTableCell>
                            <StyledTableCell sx={{ width: '10%' }} align="center">
                                Quantity
                            </StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {productCupsize.length > 0 ? (
                            productCupsize.map((row) => {
                                return (
                                    <StyledTableRow key={row.cupSizeId}>
                                        <StyledTableCell align="center">
                                            {row.cup}{row.size}({row.cupSap}{row.sizeSap})
                                        </StyledTableCell>
                                        <StyledTableCell align="right">
                                            {/* {((row.price)* 1.07 ).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')} */}
                                        {roundVatTo00(row.price)}
                                        </StyledTableCell>
                                        <StyledTableCell align="right">
                                            {row.stockQtyTotal || 0}
                                        </StyledTableCell>
                                        <StyledTableCell align="right"></StyledTableCell>
                                        <StyledTableCell align="center">
                                            <TextField
                                                size="small"
                                                id={`outlined-required-${row.cupSizeId}`}
                                                value={formData[row.cupSizeId]}
                                                color="primary"
                                                type="number" 
                                                onChange={onQtyChange}
                                                InputProps={{
                                                    inputProps: { min: 0 } 
                                                }}
                                                onKeyDown={(e) => {
                                                    if (e.key === '-' || e.key === '+' || e.key === 'e') {
                                                        e.preventDefault(); 
                                                    }
                                                }}
                                            />
                                        </StyledTableCell>                                 
                                    </StyledTableRow>
                                );
                            })
                        ) : (
                            <Alert key="warning" variant="warning" className="text-center">
                                Cup/Size Not Found.
                            </Alert>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            <Grid item lg={12} sx={{ display: 'flex', justifyContent: 'flex-end', mt: 5 }}>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Button
                            id="addToCartButton"
                            variant="contained"
                            sx={{ font: 'normal normal bold 18px NotoSansThai', width: '300px' }}
                            onClick={handleSubmit}
                        >
                            Add to cart
                        </Button>
                        <Button variant="contained" href="/main" sx={{ font: 'normal normal bold 18px NotoSansThai', width: '300px' }}>
                            Continue Shopping
                        </Button>
                    </Box>
                </Grid>
        </Grid>
    );
};
export default OrderSelect;
