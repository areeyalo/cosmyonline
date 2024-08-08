import React, { useEffect, useState, useCallback } from "react";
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
    TextField
} from "@mui/material";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import ProductService from "../../services/ProductService";
import CartsService from "../../services/CartsService";
import { unLoading, showLoading } from "../../redux/action/loadingAction";
import { useDispatch, useSelector } from "react-redux";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { createRoot } from 'react-dom/client';
import { updateCartQuantity } from "../../redux/action/updateCartQuantity";
import Swal from "sweetalert2";

const OrderSelect = (props) => {
    const [productId, setProductId] = useState(props.productId);
    const [productCupsize, setProductCupsize] = useState([]);
    const [selectedColor, setSelectedColor] = useState(props.selectedColor);
    const [username, setUsername] = useState("");
    const [companyCode, setCompanyCode] = useState("");

    const dispatch = useDispatch();
    const cartQuantity = useSelector((state) => state.cart.quantity);

    useEffect(() => {
        setUsername(localStorage.getItem("username"));
        setCompanyCode(localStorage.getItem("companyCode"))
      });

    useEffect(() => {
        setSelectedColor(props.selectedColor);
    }, [props.selectedColor]);

    console.log(selectedColor)

    const getProductCupsize = async (productId, selectedColor) => {
        dispatch(showLoading());
        await ProductService.getProductCupsize(productId,selectedColor)
            .then((result) => {
                setProductCupsize(result.cupSize);
                setProductId(result.productId);
                dispatch(unLoading());
                console.log(result)
            })
            .catch((err) => {
                dispatch(unLoading());
                console.log(err);
            });
    };


    useEffect(() => {
        getProductCupsize(productId, selectedColor);
    }, []);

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

    const [formData, setFormData] = useState(
        productCupsize.reduce((acc, curr) => {
            acc[curr.cupSizeId] = '';
            return acc;
        }, {})
    );

    const handleInputChange = (cupSizeId, value) => {
        setFormData((prev) => ({
            ...prev,
            [cupSizeId]: value,
        }));
    };

    const handleSubmit = async () => {
        if (selectedColor == null || selectedColor == undefined) {
            Swal.fire({
                icon: "warning",
                title: "Warning",
                text: "Please select colors!",
                confirmButtonText: "OK",
            }).then((result) => {
                if (result.isConfirmed) {
                    dispatch(unLoading());
                }
            });
            return; // Stop further execution
        }

        const items = productCupsize
            .map((row) => ({
                cup: row.cup,
                size: row.size,
                reqQty: parseInt(formData[row.cupSizeId]) || 0,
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
                if (cartQuantity !== 0) {
                    await CartsService.createItemsCart(username,companyCode, productId, selectedColor, items);
                } else {
                    await CartsService.createCart(username,companyCode, result);
                }

                // Update cart quantity
                const cartsResponse = await CartsService.getCarts(username,companyCode);
                const carts = cartsResponse.data;

                let totalQty = 0;
                carts.products.forEach(product => {
                        product.productDetails.forEach(detail => {
                            detail.items.forEach(item => {
                                totalQty += item.reqQty;
                            });
                        });
                    });

                dispatch(updateCartQuantity(totalQty));
                console.log(`Total Quantity: ${totalQty}`);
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

    return (
        <Grid item xs={12} md={12} lg={12} xl={12}>
            <TableContainer>
                <Table sx={{ minWidth: 650 }} size="small"
                    cellSpacing="0"
                    cellPadding="0"
                >
                    <TableHead>
                        <TableRow
                            sx={{
                                border: 0,
                            }}
                        >
                            <StyledTableCell sx={{ width: '25%' }} align="left">
                                Cup / Size
                            </StyledTableCell>
                            <StyledTableCell sx={{ width: '10%' }} align="right">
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
                                    <StyledTableRow key={row.id}>
                                        <StyledTableCell align="left">
                                            {row.cup}{row.size}({row.cupSap}{row.sizeSap})
                                        </StyledTableCell>
                                        <StyledTableCell align="right">
                                             {row.price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
                                        </StyledTableCell>
                                        <StyledTableCell align="right">
                                            {row.stockQtyTotal}
                                        </StyledTableCell>
                                        <StyledTableCell align="right"></StyledTableCell>
                                        <StyledTableCell align="center">
                                            <TextField
                                                size="small"
                                                id={`outlined-required-${row.cupSizeId}`}
                                                value={formData[row.cupSizeId]}
                                                onChange={(e) => handleInputChange(row.cupSizeId, e.target.value)}
                                                color="primary"
                                                focused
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
            </TableContainer>
        </Grid>
    );
};
export default OrderSelect;
