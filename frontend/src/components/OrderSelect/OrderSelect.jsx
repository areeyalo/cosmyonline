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
import { useDispatch } from "react-redux";

const OrderSelect = (props) => {
    const [productId, setProductId] = useState(props.productId);
    const [productCupsize, setProductCupsize] = useState([]);
    const [addCart, setAddCart] = useState([]);
    const [productName, setProductName] = useState(""); 
    const [selectedColor, setSelectedColor] = useState(props.selectedColor); 
    const customerId = "95847";
    const [totalCarts, setTotalCarts] = useState("");

    useEffect(() => {
        setSelectedColor(props.selectedColor); 
    }, [props.selectedColor]);

    console.log(selectedColor)
    const dispatch = useDispatch();

    const getProductCupsize = async (productId) => {
        dispatch(showLoading());
        await ProductService.getProductCupsize(productId)
            .then((result) => {

                setProductCupsize(result.cupSize);
                setProductId(result.productId); 
                setSelectedColor(result.color); 
                dispatch(unLoading());
            })
            .catch((err) => {
                dispatch(unLoading());
                console.log(err);
            });
    };
    useEffect(() => {
        getProductCupsize(productId);
        getProductList(customerId);
    }, []);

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
 console.log(totalCarts)
    const handleSubmit = async() => {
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
                        }
                    ]
                }
            ];
            if(totalCarts != 0) {
                await CartsService.createItemsCart(customerId, productId, selectedColor, items).then((res) => {
                    console.log(res)
                })
            }else{
                await CartsService.createCart(customerId, result).then((res) => {
                    console.log(res)
              })
            }
        } else {
            console.log("No items to add to the cart");
        }
    };

    const getProductList = async (customerId) => {
        dispatch(showLoading());
        await CartsService.getCartsByCustomerId(
            customerId
        ).then((res) => {
            setTotalCarts(res.data[0].products.length);  
            dispatch(unLoading());
        }).catch((err) => {
            setTotalCarts("0");
                dispatch(unLoading());
                console.log(err);
            });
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
                            <StyledTableCell sx={{ width: '25%' }} align="left">
                                Price
                            </StyledTableCell>
                            <StyledTableCell sx={{ width: '5%' }} align="right">
                                Stock
                            </StyledTableCell>
                            <StyledTableCell sx={{ width: '15%' }} align="center">
                            </StyledTableCell>
                            <StyledTableCell sx={{ width: '10%' }} align="center">
                                Order Qty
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
                                        <StyledTableCell align="left">
                                            ฿ {row.price}
                                        </StyledTableCell>
                                        <StyledTableCell align="right">
                                            {row.stockQty}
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
                                Order Not Found.
                            </Alert>
                        )}
                    </TableBody>
                </Table>
                <Grid item lg={12} sx={{ display: 'flex', justifyContent: 'flex-end', mt: 5 }}>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Button
                            variant="contained"
                            sx={{ font: 'normal normal bold 18px NotoSansThai', width: '300px' }}
                            onClick={handleSubmit}
                        >
                            Add to cart
                        </Button>
                        <Button variant="contained" sx={{ font: 'normal normal bold 18px NotoSansThai', width: '300px' }}>
                            Continue Shopping
                        </Button>
                    </Box>
                </Grid>
            </TableContainer>
        </Grid>
    );
};
export default OrderSelect;
