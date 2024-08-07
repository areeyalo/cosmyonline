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
    Radio,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import ButtonQty from "../ButtonQty/ButtonQty";
import DeleteIcon from '@mui/icons-material/Delete';
import CartsService from "../../services/CartsService";
import Swal from "sweetalert2";

const OrderDetail = (props) => {
    const [carts, setCarts] = useState(props.carts);
    const [cartEdit, setCartEdit] = useState([]);
    const [username, setUsername] = useState("");
    const [companyCode, setCompanyCode] = useState("");

    useEffect(() => {
        setCarts(props.carts);
    }, [props.carts]);

    useEffect(() => {
        setUsername(localStorage.getItem("username"));
        setCompanyCode(localStorage.getItem("companyCode"));
      });

    console.log(carts.products)
    const StyledTableCell = styled(TableCell)(({ theme }) => ({
        [`&.${tableCellClasses.head}`]: {
            fontWeight: "500",
            backgroundColor: '#68939F',
            color: theme.palette.common.white,
            fontSize: "16px",
            borderBottom: 'none',
        },
        [`&.${tableCellClasses.body}`]: {
            font: "600 14px NotoSansThai",
            color: '#003F51',
            borderBottom: 'none',
            padding:"6px"
        },
    }));

    const StyledTableCell2 = styled(TableCell)(({ theme }) => ({
        [`&.${tableCellClasses.head}`]: {
            fontWeight: "500",
            backgroundColor: '#68939F',
            color: theme.palette.common.white,
            fontSize: "16px",
            borderBottom: 'none',
        },
        [`&.${tableCellClasses.body}`]: {
            font: "bold 16px NotoSansThai",
            color: '#003F51',
            borderBottom: '3px solid #68939F',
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

    const removeProduct = async (productIndex, detailIndex, itemIndex) => {
        try {
            const result = await Swal.fire({
                title: "Do you want to delete item?",
                showDenyButton: true,
                showCancelButton: true,
                confirmButtonText: "Delete",
                denyButtonText: `Don't Delete`
            });
    
            if (result.isConfirmed) {
                setCarts(prevOrder => {
                    const updatedOrder = { ...prevOrder };
                    const product = updatedOrder.products;
    
                    if (product[productIndex] && product[productIndex].productDetails[detailIndex]) {
                        const productDetails = product[productIndex].productDetails;
                        const items = productDetails[detailIndex].items;
    
                        if (items[itemIndex]) {
                            CartsService.delItem(
                                username,companyCode,
                                product[productIndex].productId,
                                productDetails[detailIndex].color,
                                items[itemIndex].cup,
                                items[itemIndex].size
                            );
    
                            items.splice(itemIndex, 1);
                            if (items.length === 0) {
                                productDetails.splice(detailIndex, 1);
                            }
                            if (productDetails.length === 0) {
                                updatedOrder.products.splice(productIndex, 1);
                            }
    
                            Swal.fire("Saved!", "", "success");
                            window.location.reload();
                        } else {
                            Swal.fire("Item not found", "", "error");
                            window.location.reload();
                        }
                    } else {
                        Swal.fire("Product details not found", "", "error");
                        window.location.reload();
                    }
    
                    return updatedOrder;       
                });
            } else if (result.isDenied) {
                Swal.fire("Changes are not saved", "", "info");
            }
        } catch (error) {
            console.error('Error Delete item:', error);
            Swal.fire('Failed to Delete item', '', 'error');
        }
    };
    
    const handleEdit = (productIndex, detailIndex, itemIndex, newQty) => {
        if (newQty === 0) {
            removeProduct(productIndex, detailIndex, itemIndex);
        } else {
            const updatedCartData = {...carts};
            updatedCartData.products[productIndex].productDetails[detailIndex].items[itemIndex].reqQty = newQty;
            console.log(updatedCartData.products[productIndex].productDetails[detailIndex].items[itemIndex].reqQty);
    
            setCarts(updatedCartData);
    
            const response = updatedCartData.products.flatMap((product, prodIdx) =>
                product.productDetails.map((detail, detIdx) => ({
                    productId: product.productId,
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
        }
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
                        username,
                        companyCode,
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
            <TableContainer component={Card} sx={{ height: 'calc(100vh - 150px)', overflowY: 'auto', position: "relative" }}>
                <Table stickyHeader aria-label="sticky table" sx={{ width: '100%', tableLayout: 'fixed' }}>
                    <TableHead>
                        <TableRow>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>#</StyledTableCell>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Style</StyledTableCell>
                            <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>Color</StyledTableCell>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Size</StyledTableCell>
                            <StyledTableCell sx={{ width: '10%', textAlign: 'right' }}>Price(฿)</StyledTableCell>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Quantity</StyledTableCell>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Actions</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>

                    {carts && carts.products && carts.products.map((product, productsIndex) => {

                                let productTotalQty = 0;
                                let productTotalAmount = 0;

                                product.productDetails.forEach((detail) => {
                                    detail.items.forEach((item) => {
                                        productTotalQty += item.reqQty;
                                        productTotalAmount += item.price * item.reqQty;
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
                                                                    sx={{ width: 100, height: 100, margin: 'auto' }}
                                                                    component="img"
                                                                    image={detail.filePath}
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
                                                        <StyledTableCell sx={{ width: '10%', textAlign: 'right' }}>{item.price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</StyledTableCell>
                                                        <StyledTableCell sx={{ width: '15%', textAlign: 'right' }}>
                                                            <ButtonQty product={item.reqQty} onQtyChange={(newQty) => handleEdit(productsIndex, detailIndex, itemIndex, newQty)} />
                                                        </StyledTableCell> 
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
                                                    </TableRow>
                                                ))}
                                                <StyledTableRow align='center'>
                                                    <StyledTableCell colSpan={6} />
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
                                                </StyledTableRow>
                                                <StyledTableCell2 colSpan={7} />
                                                {detailIndex === product.productDetails.length - 1 && (
                                                    <>
                                                        <StyledTableCell colSpan={5} />
                                                        <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderTop: '3px solid #68939F' }}>
                                                            <StyledTableCell colSpan={5} />
                                                            <StyledTableCell>
                                                                <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>QTY</Typography>
                                                            </StyledTableCell>
                                                            <StyledTableCell align='right'>{productTotalQty}</StyledTableCell>
                                                        </StyledTableRow>
                                                        <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderBottom: '3px solid #68939F' }}>
                                                            <StyledTableCell colSpan={5} />
                                                            <StyledTableCell>
                                                                <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>Amount</Typography>
                                                            </StyledTableCell>
                                                            <StyledTableCell align='right'>฿ {productTotalAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</StyledTableCell>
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
