import React, { useEffect, useState } from "react";
import {
    Box,
    Breadcrumbs,
    Container,
    Divider,
    Grid,
    Typography,
    Card,
    CardHeader,
    CardActionArea,
    CardContent,
    CardMedia,
    Button,
    Alert,
    LinearProgress,
    Paper,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    ListItemIcon,
    Stack,
    Modal
} from "@mui/material";
import OrderDetails from "../../components/OrderDetail/OrderDetail";
import OrderSummary from "../../components/OrderSummary/OrderSummary";
import imgTest from "../../assets/images/product/WB7951.jpg";
import OrderComplete from "./OrderComplete";
import CartsSerivce from "../../services/CartsSerivce";
import { useDispatch } from "react-redux";
import { showLoading, unLoading } from "../../redux/action/loadingAction";
const ShoppingCart = () => {

    const customerId = "95847";
    const [carts, setCarts] = useState([]);
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const dispatch = useDispatch();

    useEffect(() => {
        getProductList(customerId);
    }, []);

    const getProductList = async (customerId) => {
        dispatch(showLoading());
        await CartsSerivce.getCartsByCustomerId(
            customerId
        ).then((res) => {
            setCarts(res.data);  
            console.log(res.data.productDetails)
            dispatch(unLoading());
        }).catch((err) => {
                setCarts([]);
                dispatch(unLoading());
                console.log(err);
            });
    };
    console.log(carts)

    const formatPhoneNumber = (phoneNumber) => {
        const cleaned = ('' + phoneNumber).replace(/\D/g, '');
        const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
        if (match) {
            return match[1] + '-' + match[2] + '-' + match[3];
        }
        return phoneNumber;
    }

    const styleModal = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        border: '2px solid #000',
        boxShadow: 24,
        p: 4,
    };

    return (
        <Grid container lg={12} sx={{ minHeight: "100vh" }}>
            <Grid item lg={8}>
                <Box p={3}>
                    <Typography sx={{ color: '#254151', font: 'bold 24px NotoSansThai' }}>Cart</Typography>
                    <Grid item xs={12} md={12} lg={12} xl={12} mt={2}>
                        <OrderDetails carts={carts}/>
                    </Grid>
                </Box>
            </Grid>
            <Grid item lg={4} sx={{ borderLeft: '3px solid #68939F' }}>
            {carts.map((cart, index) => (
                <Box p={3}>
                    <Typography sx={{ color: '#254151', font: 'bold 24px NotoSansThai' }}>Company</Typography>
                    <Typography sx={{ color: '#254151', font: 'bold 20px NotoSansThai', mt: 3 }}>{cart.custName}</Typography>
                    <Typography sx={{ color: '#254151', font: 'normal 16px NotoSansThai', mt: 1 }}>{cart.custAddress}</Typography>
                    <Typography sx={{ color: '#254151', font: 'normal bold 16px NotoSansThai', mt: 2 }}>{formatPhoneNumber(cart.custPhone)}</Typography>
                </Box>
            ))}
                <Grid p={2} item xs={12} md={12} lg={12} xl={12}>
                    <OrderSummary carts={carts} />
                    <Box align="center" sx={{ mt: 4 }}>
                        <Button variant="contained"
                            color="primary"
                            sx={{
                                font: 'bold 18px NotoSansThai',
                                width: '600px',
                                height: '40px',
                            }}
                            //onClick={handleOpen} // ทำ modal pop up แสดง
                            href="/ordercomplete"   // เลือก path ที่จะให้ไปแสดง
                            >
                            Comfirm Order</Button>
                    </Box>
                    <Modal
                        open={open}
                        onClose={handleClose}
                        aria-labelledby="modal-modal-title"
                        aria-describedby="modal-modal-description"
                    >
                        <Box sx={styleModal}>
                            <Typography id="modal-modal-title" variant="h6" component="h2">
                                Text in a modal
                            </Typography>
                            <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                                Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
                                <OrderComplete />
                            </Typography>
                        </Box>
                    </Modal>
                </Grid>
            </Grid>
        </Grid>
    )
}

export default ShoppingCart;