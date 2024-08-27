import React, { useState, useEffect } from "react";
import { useParams, useLocation } from 'react-router-dom';
import {
    Grid,
    Typography,
    Table,
    TableBody,
    TableContainer,
    TableHead,
    TableRow,
    Box,
    Alert,
    Button,
} from "@mui/material";

import OrderComplete from "../../components/StatusOrder/OrderComplete";
import OrderError from "../../components/StatusOrder/OrderError";
const ConfirmOrder = () => {
    const { status } = useParams(); 
    const [order, setOrder] = useState(null);

    useEffect(() => {
        // Retrieve the order details from localStorage
        const orderDetails = localStorage.getItem('orderDetails');
        if (orderDetails) {
            console.log('Order details retrieved from localStorage:', orderDetails);
            setOrder(JSON.parse(orderDetails));
        } else {
            console.log('No order details found in localStorage');
        }
    }, []);

    console.log(status);
    console.log(order);
    return (
        <Grid
            container
            direction="row"
            alignItems="center"
            justifyContent="center"
            sx={{ height: "100vh",marginBottom:"20rem" }} 
        >
            <Grid item xs={12} md={8} lg={8} xl={8} sx={{ flexWrap: "nowrap" }}>
                {status === 'Success' && (
                    <OrderComplete order={order} /> 
                )}
                {status === 'Failed' && (
                    <OrderError order={order}/>
                )}
            </Grid>
        </Grid>
    );
};

export default ConfirmOrder;
