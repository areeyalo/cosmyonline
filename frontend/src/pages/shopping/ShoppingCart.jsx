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
const ShoppingCart = () => {

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const profile = {
        name: "Thanapon Kulket",
        branch: "Thai Wacoal Public Company Limited (Head office)",
        location: "132 Soi Charoenrat 7 Bangklo Bangkholaem Bangkok 10120 Thailand",
        phone: "0123456789"
    }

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

    const order = [{
        productId: "WB3X26",
        productDetail: [{
            color: "BE",
            imgProd: { imgTest },
            sizeDetail: [{ size: "A2", price: 790, qty: 100, }, { size: "A3", price: 790, qty: 150, }]
        }, {
            color: "BL",
            imgProd: { imgTest },
            sizeDetail: [{ size: "A2", price: 790, qty: 100, }, { size: "A3", price: 790, qty: 150, }]
        }]
    }, {
        productId: "WU3194",
        productDetail: [{
            imgProd: { imgTest },
            color: "BE",
            sizeDetail: [{ size: "A2", price: 790, qty: 150, }, { size: "A3", price: 790, qty: 150, }]
        }]
    }, {
        productId: "WB7951",
        productDetail: [{
            imgProd: { imgTest },
            color: "BL",
            sizeDetail: [{ size: "A2", price: 790, qty: 150, }, { size: "A3", price: 790, qty: 150, }]
        }]
    }, {
        productId: "WB3A14",
        productDetail: [{
            imgProd: { imgTest },
            color: "GR",
            sizeDetail: [{ size: "A2", price: 790, qty: 150, }, { size: "A3", price: 790, qty: 150, }]
        }]
    }]

    return (
        <Grid container lg={12} sx={{ minHeight: "100vh" }}>
            <Grid item lg={8}>
                <Box p={3}>
                    <Typography sx={{ color: '#254151', font: 'bold 24px NotoSansThai' }}>Cart</Typography>
                    <Grid item xs={12} md={12} lg={12} xl={12} mt={2}>
                        <OrderDetails  order={order}/>
                    </Grid>
                </Box>
            </Grid>
            <Grid item lg={4} sx={{ borderLeft: '3px solid #68939F' }}>
                <Box p={3}>
                    <Typography sx={{ color: '#254151', font: 'bold 24px NotoSansThai' }}>Company</Typography>
                    <Typography sx={{ color: '#254151', font: 'bold 20px NotoSansThai', mt: 3 }}>{profile.name}</Typography>
                    <Typography sx={{ color: '#254151', font: 'normal 16px NotoSansThai', mt: 2 }}>{profile.branch}</Typography>
                    <Typography sx={{ color: '#254151', font: 'normal 16px NotoSansThai', mt: 1 }}>{profile.location}</Typography>
                    <Typography sx={{ color: '#254151', font: 'normal bold 16px NotoSansThai', mt: 2 }}>{formatPhoneNumber(profile.phone)}</Typography>
                </Box>
                <Grid p={2} item xs={12} md={12} lg={12} xl={12}>
                    <OrderSummary order={order}/>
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