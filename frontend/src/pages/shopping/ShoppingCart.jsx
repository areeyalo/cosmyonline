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
} from "@mui/material";
import OrderDetails from "../../components/OrderDetail/OrderDetail";
import OrderSummary from "../../components/OrderSummary.jsx/OrderSummary";
const ShoppingCart = () => {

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

    return (
        <Grid container lg={12} sx={{ minHeight: "100vh" }}>
            <Grid item lg={8}>
                <Box p={3}>
                    <Typography sx={{ color: '#254151', font: 'bold 24px NotoSansThai' }}>Cart</Typography>
                    <Grid item xs={12} md={12} lg={12} xl={12} mt={2}>
                        <OrderDetails />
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
                    <OrderSummary />
                    <Box align="center" sx={{ mt: 4 }}>
                <Button variant="contained"
                    color="primary"
                    sx={{
                        font: 'bold 18px NotoSansThai',
                        width: '600px',
                        height: '40px',
                    }}>Comfirm Order</Button>
            </Box>
                </Grid>
            </Grid>
        </Grid>
    )
}

export default ShoppingCart;