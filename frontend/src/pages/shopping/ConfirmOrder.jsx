import React, { useState, useEffect } from "react";
import { useParams } from 'react-router-dom';
import {
    Grid,
} from "@mui/material";

import OrderComplete from "../../components/StatusOrder/OrderComplete";
import OrderError from "../../components/StatusOrder/OrderError";
const ConfirmOrder = () => {
    const { status } = useParams(); 
    const [order, setOrder] = useState(null);

    useEffect(() => {
        const orderDetails = localStorage.getItem('orderDetails');
        if (orderDetails) {
            setOrder(JSON.parse(orderDetails));
        } else {
        }
    }, []);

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
