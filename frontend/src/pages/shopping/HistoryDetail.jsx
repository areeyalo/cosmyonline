import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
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
import OrderSummary from "../../components/OrderSummary/OrderSummary";

const HistoryDetail = () => {
    const { orderId } = useParams();

    const rows = [
        { orderId: 'XXX-0000-0000', date: '01-05-2024', total: '10,152,500.56', status: 'Approved' },
        { orderId: 'XXX-0000-0015', date: '01-05-2024', total: '30,152,896.00', status: 'Pending' },
        { orderId: 'XXX-0000-0015', date: '01-05-2024', total: '1,000,452.26', status: 'Cancel' }
    ];

    const findRowByOrderId = (orderId) => {
        return rows.find(row => row.orderId === orderId);
    };

    const row = findRowByOrderId(orderId);

    return (
        <Grid container lg={12} sx={{ minHeight: "100vh" }}>
            {/* <Grid item lg={8}>
                <Box p={3}>
                    <OrderDetails />
                </Box>
            </Grid>
            <Grid item lg={4} sx={{ borderLeft: '3px solid #68939F' }}>
                <Grid container spacing={2} p={3} alignItems="center">
                    <Grid item lg={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Box>
                            <Typography sx={{ color: '#254151', font: 'bold 24px NotoSansThai' }}>Order ID : {orderId}</Typography>
                        </Box>
                        {row && (
                            <Box
                                sx={{
                                    borderRadius: 50,
                                    bgcolor: row.status === 'Approved' ? 'success.main' : row.status === 'Pending' ? 'warning.main' : row.status === 'Cancel' ? 'error.main' : 'error.main',
                                    color: 'secondary.contrastText',
                                    textAlign: 'center',
                                    width: 'auto',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    p: 1,
                                    font: 'normal normal bold 18px NotoSansThai',
                                }}
                            >
                                {row.status}
                            </Box>
                        )}
                    </Grid>
                </Grid>
                <Box p={3}>
                     <OrderSummary />
                    {row.status === 'Pending' && (
                    <Box align="center" sx={{ mt: 4 }}>
                        <Button variant="contained"
                            color="error"
                            sx={{
                                font: 'bold 18px NotoSansThai',
                                width: '600px',
                                height: '40px',
                            }}>Cancel</Button>
                    </Box>
                    )}            
                    <Box align="center" sx={{ mt: 4 }}>
                        <Button variant="contained"
                            color="primary"
                            sx={{
                                font: 'bold 18px NotoSansThai',
                                width: '600px',
                                height: '40px',
                            }}
                            href="/history">Back</Button>
                    </Box>
                </Box>
            </Grid> */}
        </Grid>
    )
}

export default HistoryDetail;
