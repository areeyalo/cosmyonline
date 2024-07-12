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
    const customerId = "95847";
    const [carts, setCarts] = useState(props.carts);
    const [cartEdit, setCartEdit] = useState([]);
    useEffect(() => {
        setCarts(props.carts);
    }, [props.carts]);

    const [selectedOrderNo, setSelectedOrderNo] = useState(null);
    const [selectedCartData, setSelectedCartData] = useState(null);
    const handleRadioChange = (event) => {
        const selectedOrderNo = event.target.value;
        const selectedCart = carts.find(cart => cart.orderNo === selectedOrderNo);
        setSelectedOrderNo(selectedOrderNo);
        setSelectedCartData(selectedCart);
        props.onCartSelect(selectedCart);
    };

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

    const removeProduct = async (cartIndex, productproductsIndex, detailproductsIndex, sizeproductsIndex) => {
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
                const product = updatedOrder[cartIndex].products;
                const productDetails = product[productproductsIndex].productDetails;
                const itemss = productDetails[detailproductsIndex].items;

                if (result.isConfirmed) {
                    CartsService.delItem(
                        customerId,
                        product[productproductsIndex].productId,
                        productDetails[detailproductsIndex].color,
                        itemss[detailproductsIndex].cup,
                        itemss[sizeproductsIndex].size
                    );

                    Swal.fire("Saved!", "", "success");
                     window.location.reload();
                } else if (result.isDenied) {
                    Swal.fire("Changes are not saved", "", "info");
                }

                itemss.splice(sizeproductsIndex, 1);
                if (itemss.length === 0) {
                    productDetails.splice(detailproductsIndex, 1);
                }
                if (productDetails.length === 0) {
                    updatedOrder.splice(productproductsIndex, 1);
                }

                return updatedOrder;
            });
        } catch (error) {
            console.error('Error Delete item :', error);
            Swal.fire('Failed to Delete item', '', 'error');
        }
    };

   
    const handleEdit = (cartIndex, productIndex, detailIndex, itemIndex, newQty) => {
        const updatedCartData = [...carts];
        updatedCartData[cartIndex].products[productIndex].productDetails[detailIndex].items[itemIndex].reqQty = newQty;
        setCarts(updatedCartData);

        const response = updatedCartData.flatMap((cart, cartIdx) =>
            cart.products.flatMap((product, prodIdx) =>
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
            )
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
            <TableContainer component={Card} sx={{ height: 'calc(100vh - 150px)', overflowY: 'auto', position: "relative" }}>
                <Table stickyHeader aria-label="sticky table" sx={{ width: '100%', tableLayout: 'fixed' }}>
                    <TableHead>
                        <TableRow>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Image</StyledTableCell>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Product Name</StyledTableCell>
                            <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>Color</StyledTableCell>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Size</StyledTableCell>
                            <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>Price</StyledTableCell>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Quantity</StyledTableCell>
                            <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Actions</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {carts.map((cart, cartIndex) => (
                            cart.products.map((products, productsIndex) => (
                                products.productDetails.map((detail, detailIndex) => {
                                    let cartTotalQty = 0;
                                    let cartTotalAmount = 0;

                                    cart.products.forEach((product) => {
                                        product.productDetails.forEach((detail) => {
                                            detail.items.forEach((item) => {
                                                cartTotalQty += item.reqQty;
                                                cartTotalAmount += item.price * item.reqQty;
                                            });
                                        });
                                    });
                                    const isLastDetail = detailIndex === products.productDetails.length - 1;

                                    return (
                                        <React.Fragment key={`${cartIndex}-${productsIndex}-${detailIndex}`}>
                                            <TableRow key={`${productsIndex}-${detailIndex}`} sx={{ borderBottom: 'none' }}>
                                            {detailIndex === 0 && (
                                                    <>
                                                        <StyledTableCell rowSpan={products.productDetails.length} sx={{ width: '5%', textAlign: 'center' }}>
                                                        <Radio
                                                                checked={selectedOrderNo === cart.orderNo}
                                                                onChange={handleRadioChange}
                                                                value={cart.orderNo}
                                                                name="order-radio"
                                                            />
                                                        </StyledTableCell>
                                                        <StyledTableCell colSpan={7} sx={{ textAlign: 'left' }}>
                                                            Order No : {cart.orderNo}
                                                        </StyledTableCell>
                                                    </>
                                                )}
                                            </TableRow>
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
                                                                {products.productName}
                                                            </StyledTableCell>
                                                            <StyledTableCell rowSpan={detail.items.length} sx={{ width: '10%', textAlign: 'center' }}>
                                                                {detail.color}
                                                            </StyledTableCell>
                                                        </>
                                                    )}
                                                    <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>{item.cup}{item.size}({item.cupSap}{item.sizeSap})</StyledTableCell>
                                                    <StyledTableCell sx={{ width: '10%', textAlign: 'left' }}>฿ {item.price}</StyledTableCell>
                                                    <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>
                                                        <ButtonQty product={item.reqQty} onQtyChange={(newQty) => handleEdit(cartIndex, productsIndex, detailIndex, itemIndex, newQty)} />
                                                    </StyledTableCell>
                                                    <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>
                                                        <IconButton
                                                            className="font-01-14"
                                                            aria-label="remove"
                                                            size="small"
                                                            onClick={() => removeProduct(cartIndex, productsIndex, detailIndex, itemIndex)}
                                                            color="error"
                                                        >
                                                            <DeleteIcon />
                                                        </IconButton>
                                                    </StyledTableCell>
                                                </TableRow>
                                            ))}
                                            {isLastDetail && (
                                                <>
                                                    <StyledTableCell colSpan={5} />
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
                                                    <StyledTableCell colSpan={5} />
                                                    <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderTop: '3px solid #68939F' }}>
                                                        <StyledTableCell colSpan={5} />
                                                        <StyledTableCell>
                                                            <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>QTY</Typography>
                                                        </StyledTableCell>
                                                        <StyledTableCell align='center'>{cartTotalQty}</StyledTableCell>
                                                    </StyledTableRow>
                                                    <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderBottom: '3px solid #68939F' }}>
                                                        <StyledTableCell colSpan={5} />
                                                        <StyledTableCell>
                                                            <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>Amount</Typography>
                                                        </StyledTableCell>
                                                        <StyledTableCell align='center'>฿ {cartTotalAmount.toLocaleString()}</StyledTableCell>
                                                    </StyledTableRow>
                                                </>
                                            )}
                                        </React.Fragment>
                                    );
                                })
                            ))
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Grid>
    );
};


export default OrderDetail;
