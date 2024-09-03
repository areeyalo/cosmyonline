import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
    Box,
    Grid,
    Typography,
    Button,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableBody,
    Alert,
    Card,
    CardMedia
} from "@mui/material";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import OrderService from "../../services/OrderService";
import OrderSummary from "../../components/OrderSummary/OrderSummary";
import Swal from "sweetalert2";
import { useDispatch } from "react-redux";
import { showLoading, unLoading } from "../../redux/action/loadingAction";
import ProfileService from "../../services/ProfileService";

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

const StyledTableCell2 = styled(TableCell)(({ theme }) => ({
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
        borderBottom: '3px solid #68939F',
    },
}));


const HistoryDetail = () => {
    const { orderId } = useParams();
    const [carts, setCarts] = useState('');
    const [stepId, setStepId] = useState('');
    const [customerId, setCustomerId] = useState("");
    const [companyData, setCompanyData] = useState([]);
    const [addressData, setAddressData] = useState("");
    const dispatch = useDispatch();

    console.log(orderId)
    useEffect(() => {
        setCustomerId(localStorage.getItem("id"));
    });

    useEffect(() => {
        if (customerId) {
            getOrderByOrderNo(customerId, orderId);
            getProfileByCustomerId(customerId);
            getOrderShippingAddressByOrderNo(orderId);
        }
    }, [customerId, orderId]);

    const getOrderByOrderNo = async (customerId, orderId) => {
        await OrderService.getOrderByOrderNo(
            customerId,
            orderId
        ).then((res) => {
            setCarts(res.data);
            setStepId(res.data.stepId)
            console.log(res.data)
        }).catch((err) => {
            setCarts([]);
            console.log(err);
        });
    };

    const getProfileByCustomerId = async (customerId) => {
        dispatch(showLoading());
        await ProfileService.getProfileByCustomerId(
            customerId
        ).then((res) => {
            if (res.data.companyMember != null) {
                setCompanyData(res.data.companyMember)
            } else {
                setCompanyData(res.data.companyHead)
            }
            dispatch(unLoading());
        }).catch((err) => {
            dispatch(unLoading());
            console.log(err);
        });
    };

    const getOrderShippingAddressByOrderNo = async (orderId) => {
        await OrderService.getOrderShippingAddressByOrderNo(
            orderId
        ).then((res) => {
            setAddressData(res.data);
            console.log(res.data)
        }).catch((err) => {
            setAddressData([]);
            console.log(err);
        });
    };

    const getStatusProps = (stepId) => {
        switch (stepId) {
            case 10:
                return {
                    statusText: "Pending",
                    statusColorClass: "text-warning",
                    buttonColor: "warning",
                    color: "#A4A4A4",
                };
            case 20:
                return {
                    statusText: "Received",
                    statusColorClass: "text-info",
                    buttonColor: "info",
                    color: "#E6B100",
                };
            case 50:
                return {
                    statusText: "Approved",
                    statusColorClass: "text-success",
                    buttonColor: "success",
                    color: "success.main",
                };
            case 99:
                return {
                    statusText: "Cancelled",
                    statusColorClass: "text-danger",
                    buttonColor: "error",
                    color: "error.main",
                };
            default:
                return {
                    statusText: "Unknown",
                    statusColorClass: "",
                    buttonColor: "default",
                    color: "default.main",
                };
        }
    };
    const { statusText, color } = getStatusProps(stepId);

    const flagDelete = async (orderNo) => {
        try {
            const result = await Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!",
            });

            if (result.isConfirmed) {
                const response = await OrderService.flagDelete(orderNo);
                console.log(`response:`, response);

                if (response.status === 200) {
                    Swal.fire("Deleted!", "Your order has been canceled.", "success");
                    // Refresh data or update state here
                    window.location.href = `/history`;
                } else {
                    Swal.fire("Error", "Failed to cancel the order. Please try again.", "error");
                }
                //return response;

            }
        } catch (error) {
            Swal.fire("Error", "An error occurred while canceling the order.", "error");
            console.error(`Error flagging order ${orderNo} for deletion:`, error);
        }
    };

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
                    <Grid item lg={12}>
                        <TableContainer component={Card} sx={{ height: 'calc(100vh - 150px)', overflowY: 'auto', position: "relative" }}>
                            <Table stickyHeader aria-label="sticky table" sx={{ width: '100%', tableLayout: 'fixed' }}>
                                <TableHead>
                                    <TableRow>
                                        <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Image</StyledTableCell>
                                        <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Product Id</StyledTableCell>
                                        <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>Color</StyledTableCell>
                                        <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Size</StyledTableCell>
                                        <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>Price(฿)</StyledTableCell>
                                        <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Quantity</StyledTableCell>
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
                                                                <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>{item.reqQty}</StyledTableCell>
                                                            </TableRow>
                                                        ))}
                                                        <StyledTableCell2 colSpan={6} />
                                                        {detailIndex === product.productDetails.length - 1 && (
                                                            <>
                                                                <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderTop: '3px solid #68939F' }}>
                                                                    <StyledTableCell colSpan={4} />
                                                                    <StyledTableCell>
                                                                        <Typography align='right' sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>QTY</Typography>
                                                                    </StyledTableCell>
                                                                    <StyledTableCell align='center'>{productTotalQty}</StyledTableCell>
                                                                </StyledTableRow>
                                                                <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderBottom: '3px solid #68939F' }}>
                                                                    <StyledTableCell colSpan={4} />
                                                                    <StyledTableCell>
                                                                        <Typography align='right' sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>Amount</Typography>
                                                                    </StyledTableCell>
                                                                    <StyledTableCell align='center'>฿ {productTotalAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</StyledTableCell>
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
                </Box>
            </Grid>
            <Grid item lg={4} sx={{ borderLeft: '3px solid #68939F' }}>
                <Grid container spacing={2} p={3} alignItems="center">
                    <Grid item lg={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Box>
                            <Typography sx={{ color: '#254151', font: 'bold 24px NotoSansThai' }}>Order ID : {orderId}</Typography>
                        </Box>
                        {carts.stepId && (
                            <Box
                            sx={{
                                borderRadius: 1,
                                bgcolor: color,
                                color: 'secondary.contrastText',
                                px: 2,
                                py: 1,
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                width: 'auto',
                                borderRadius: 50,
                            }}
                            >
                                {statusText}
                            </Box>
                        )}
                    </Grid>
                    <Box p={2}>
                    <Typography fontSize={20} color="primary.main" fontWeight={600}>{companyData.companyName} ({companyData.companyDesc})</Typography>
                    <Typography fontSize={18} color="primary.main" fontWeight={600} mt={1}>{carts.custName} {carts.custSurname}</Typography>
                    <Typography fontSize={16} color="primary.main" mt={2}>{addressData.shipAddress} {addressData.shipDistrict}</Typography>
                    <Typography fontSize={16} color="primary.main" mt={1}>{addressData.shipProvince} {addressData.shipPostcode}</Typography>
                    <Typography fontSize={16} color="primary.main" fontWeight={600} mt={2}>{formatPhoneNumber(addressData.shipPhone)}</Typography>
                    </Box>
                </Grid>
                <Box p={3}>
                    <Grid item xs={12} md={12} lg={12} xl={12}>
                        <OrderSummary carts={carts} />
                    </Grid>
                    {stepId == '10' && (
                        <Box align="center" sx={{ mt: 4 }}>
                            <Button variant="contained"
                                color="error"
                                sx={{
                                    font: 'bold 18px NotoSansThai',
                                    width: '600px',
                                    height: '40px',
                                }}
                                onClick={() => {
                                    flagDelete(orderId);
                                }}
                            >Cancel
                            </Button>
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
            </Grid>
        </Grid>
    )
}

export default HistoryDetail;
