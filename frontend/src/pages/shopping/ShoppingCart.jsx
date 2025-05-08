import React, { useEffect, useState } from "react";
import {
    Box,
    Grid,
    Typography,
    Button,
    TextField,
    Modal,
    Radio,
    RadioGroup,
    FormControlLabel,
    Card,
    CardContent,
    FormHelperText
} from "@mui/material";
import OrderDetail from "../../components/OrderDetail/OrderDetail";
import OrderSummary from "../../components/OrderSummary/OrderSummary";
import CartsService from "../../services/CartsService";
import ProfileService from "../../services/ProfileService";
import OrderService from "../../services/OrderService";
import { useDispatch } from "react-redux";
import { showLoading, unLoading } from "../../redux/action/loadingAction";
import Swal from "sweetalert2";

const modalBoxStyles = {
    container: {
        position: 'absolute',
        top: '50px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '85%',
        maxWidth: '851px',
        bgcolor: '#FFFFFF',
        boxShadow: '0px 3px 6px #00000029',
        opacity: 1,
        p: 4,
        borderRadius: '10px',
    }
};

const ShoppingCart = () => {
    const [customerId, setCustomerId] = useState("");
    const [companyId, setCompanyId] = useState("");
    const [company, setCompany] = useState("");
    const [carts, setCarts] = useState('');
    const [open, setOpen] = useState(false);
    const [openNewAddress, setOpenNewAddress] = useState(false);
    const [profile, setProfile] = useState("");
    const [addressData, setAddressData] = useState("");
    const handleOpenShippingAddress = () => setOpen(true);
    const handleCloseShippingAddress = () => setOpen(false);
    const handleOpenNewAddress = () => setOpenNewAddress(true);
    const handleCloseNewAddress = () => {
        setIsSubmitted(false);
        setOpenNewAddress(false)
        setShipNo('');
        setShipAddress('');
        setShipDistrict('');
        setShipProvince('');
        setShipPostcode('');
        setPhone('');
    };

    const dispatch = useDispatch();
    const [selectedOption, setSelectedOption] = useState('companyProfile');
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [shippingAddress, setShippingAddress] = useState("");
    const [shipNo, setShipNo] = useState("");
    const [shipAddress, setShipAddress] = useState("");
    const [shipDistrict, setShipDistrict] = useState("");
    const [shipProvince, setShipProvince] = useState("");
    const [shipPostcode, setShipPostcode] = useState("");
    const [phone, setPhone] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        setCustomerId(localStorage.getItem("id"));
        setCompanyId(localStorage.getItem("companyId"))
    });

    useEffect(() => {
        if (customerId) {
            getCartList(customerId);
            getProfileByCustomerId(customerId);
        }
    }, [customerId]);

    useEffect(() => {
        getShippingAddressByCompanyIdAndMainAddress(companyId);
    }, [companyId]);

    const handleEditAddress = (address) => {
        setShipNo(address.shipNo);
        setShipAddress(address.shipAddress);
        setShipDistrict(address.shipDistrict);
        setShipProvince(address.shipProvince);
        setShipPostcode(address.shipPostcode);
        setPhone(address.shipPhone);
        setOpenNewAddress(true);
    };

    const handleRadioChange = (event) => {
        setSelectedOption(event.target.value);
        setSelectedAddress(null);
    };

    const getCartList = async (customerId) => {
        dispatch(showLoading());
        await CartsService.getCarts(
            customerId
        ).then((res) => {
            setCarts(res.data);
            dispatch(unLoading());
        }).catch((err) => {
            setCarts('');
            dispatch(unLoading());
            console.log(err);
        });
    };

    const formatPhoneNumber = (phoneNumber) => {
        const cleaned = ('' + phoneNumber).replace(/\D/g, '');
        const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
        if (match) {
            return match[1] + '-' + match[2] + '-' + match[3];
        }
        return phoneNumber;
    }

    const getProfileByCustomerId = async (customerId) => {
        dispatch(showLoading());
        await ProfileService.getProfileByCustomerId(
            customerId
        ).then((res) => {
            setProfile(res.data);
            setCompany(res.data.company);
            setAddressData(res.data.shippingAddress);
            dispatch(unLoading());
        }).catch((err) => {
            setProfile([]);
            dispatch(unLoading());
            console.log(err);
        });
    };

    const getShippingAddressByCompanyIdAndMainAddress = async (companyId) => {
        dispatch(showLoading());
        await ProfileService.getShippingAddressByCompanyIdAndMainAddress(
            companyId, "0"
        ).then((res) => {
            setShippingAddress(res.data);
            console.log(res.data)
            dispatch(unLoading());
        }).catch((err) => {
            setShippingAddress([]);
            dispatch(unLoading());
            console.log(err);
        });
    };

    const confirmOrder = async () => {
        Swal.fire({
            icon: "warning",
            title: "Do you want to confirm?",
            showCancelButton: true,
            cancelButtonColor: "#d33",
            confirmButtonColor: "#3085d6",
            confirmButtonText: "Confirm",
        }).then(async (result) => {
            if (result.isConfirmed) {
                let shipNo;
                if (!selectedOption) {
                    Swal.fire({
                        icon: "warning",
                        title: "Warning",
                        text: "Please select Shipping Address!",
                        confirmButtonText: "OK",
                    }).then((result) => {
                        if (result.isConfirmed) {
                            dispatch(unLoading());
                        }
                    });
                } else {
                    if (selectedOption === 'other') {
                        shipNo = selectedAddress.shipNo;
                    } else {
                        try {
                            dispatch(showLoading());
                            const res = await ProfileService.getShippingAddressByCompanyIdAndMainAddress(companyId, "1");
                            const response = res.data;
                            shipNo = response[0].shipNo;
                            dispatch(unLoading());
                        } catch (err) {
                            console.error("Error fetching shipping address:", err);
                            Swal.fire("Failed to fetch shipping address", "", "error");
                            dispatch(unLoading());
                            return;
                        }
                    }
                    if(selectedOption === 'noShip')
                    {
                        shipNo = "0";
                    }
                        try {
                            dispatch(showLoading());
                            const res = await OrderService.createOrder(shipNo, carts);
                            const order = res.data;

                            await CartsService.updateCart(customerId, carts.orderNo);

                            // ✅ เรียก updateStep หลังสร้างออเดอร์
                            await OrderService.updateStep(order.orderNo, customerId);

                            localStorage.setItem('orderDetails', JSON.stringify(order));
                            console.log('Order stored in localStorage:', order);
                            dispatch(unLoading());
                            window.location.href = `/shoppingcart/confirm/status/${order.status}`;
                        } catch (err) {
                            console.error("Error creating order:", err);
                            Swal.fire("Failed to create order", "", "error");
                        } finally {
                            dispatch(unLoading());
                        }
                }
            }
        });
    };

    const handleSelectAddress = (address) => {
        setSelectedAddress(address);
        setOpen(false);
    };

    const handleSaveOrUpdate = async () => {

        setIsSubmitted(true);

        if (!shipAddress || !shipDistrict || !shipProvince || !shipPostcode || !phone) {
            return;
        }

        setOpenNewAddress(false);
        setOpen(false);
        const confirmation = await Swal.fire({
            title: "Are you sure?",
            text: "Do you want to save the changes?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, save it!",
            cancelButtonText: "No, cancel!",
        });
        if (confirmation.isConfirmed) {
            dispatch(showLoading());
            try {
                const body = {
                    shipAddress,
                    shipDistrict,
                    shipProvince,
                    shipPostcode,
                    shipPhone: phone,
                    companyId,
                };

                if (shipNo !== null) {
                    body.shipNo = shipNo;
                }

                await ProfileService.saveOrUpdateShippingAddress(customerId, body).then((res) => {
                    setSelectedAddress(res.data)
                    dispatch(unLoading());
                });

                await Swal.fire({
                    title: "Saved!",
                    icon: "success",
                    confirmButtonText: "OK",
                });

                await getShippingAddressByCompanyIdAndMainAddress(companyId, "0");

            } catch (err) {
                Swal.fire("Error!", "", "error");
                console.log(err);
            } finally {
                dispatch(unLoading());
            }
        } else {
            dispatch(unLoading());
            setOpenNewAddress(true);
            setOpen(false);
        }
    };

    return (
        <Grid container lg={12} sx={{ minHeight: "80vh" }}>
            <Grid item lg={8}>
                <Box p={3}>

                    <Typography fontSize={24}
                        color="primary.main"
                        fontWeight={600}
                    >Cart</Typography>
                    <Grid item xs={12} md={12} lg={12} xl={12} mt={2}>
                        <OrderDetail carts={carts} />
                    </Grid>
                </Box>
            </Grid>
            <Grid item lg={4} sm={12} sx={{ borderLeft: '2px solid #68939F' }}>
                <Box p={3} sx={{
                    '& .MuiTextField-root': { mt: 4 },
                }}>
                    <Typography fontSize={24} color="primary.main" fontWeight={600}>{company.companyName} ({company.companyDesc})</Typography>
                    <Typography fontSize={18} color="primary.main" fontWeight={600} mt={3}>{profile.custName} {profile.custSurname}</Typography>
                    {selectedOption != 'other' && selectedOption != 'noShip' && (
                        <>
                            <Typography fontSize={16} color="primary.main" mt={2}>{addressData.shipAddress} {addressData.shipDistrict}</Typography>
                            <Typography fontSize={16} color="primary.main" mt={1}>{addressData.shipProvince} {addressData.shipPostcode}</Typography>
                            <Typography fontSize={16} color="primary.main" fontWeight={600} mt={2}>{formatPhoneNumber(addressData.shipPhone)}</Typography>
                        </>
                    )}
                    {selectedOption === 'noShip' && (
                        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                            <Typography fontSize={16} fontWeight={600} mt={3} mb={3}color="primary.main" component="h2">
                               - Not specified - 
                            </Typography>
                        </Box>
                    )}
                    <RadioGroup
                        sx={{ mt: 2 }}
                        value={selectedOption}
                        onChange={handleRadioChange}
                        name="shipping-options"
                    >
                        <FormControlLabel
                            value="companyProfile"
                            control={<Radio />}
                            label={
                                <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>
                                    Shipping your Company profile
                                </Typography>
                            }
                        />
                        <FormControlLabel
                            value="other"
                            control={<Radio />}
                            label={
                                <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>
                                    Shipping Other
                                </Typography>
                            }
                        />
                        <FormControlLabel
                            value="noShip"
                            control={<Radio />}
                            label={
                                <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai' }}>
                                    Not specified
                                </Typography>
                            }
                        />
                    </RadioGroup>
                    {selectedOption === 'other' && (
                        <Box>
                            {selectedAddress && (
                                <Typography sx={{ mt: 2, borderTop: '3px solid #68939F' }}>
                                    <Typography fontSize={18} color="primary.main" fontWeight={600} mt={2}>{selectedAddress.shipAddress}{selectedAddress.shipDistrict}</Typography>
                                    <Typography fontSize={16} color="primary.main" mt={1}>{selectedAddress.shipProvince}</Typography>
                                    <Typography fontSize={16} color="primary.main" fontWeight={600} mt={1}>{formatPhoneNumber(selectedAddress.shipPhone)}</Typography>
                                </Typography>
                            )}
                            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                <Button variant="contained" color="primary" fontWeight={600} sx={{ mt: 4, width: '500px' }} onClick={handleOpenShippingAddress} >
                                    Select Address
                                </Button>
                            </Box>
                            <Modal open={open} onClose={handleCloseShippingAddress}>
                                <Box sx={modalBoxStyles.container} >
                                    <Typography fontSize={24} fontWeight={600} color="primary.main" component="h2">
                                        Shipping Address
                                    </Typography>
                                    <Box sx={{ maxHeight: '500px', overflowY: 'auto', mt: 2 }}>
                                        {shippingAddress.map((address, index) => (
                                            <Card key={address.id} sx={{ mb: 2 }}>
                                                <CardContent>
                                                    <Typography fontSize={18} color="primary.main" fontWeight={600}>{address.shipAddress} {address.shipDistrict}</Typography>
                                                    <Typography fontSize={16} color="primary.main" mt={1}>{address.shipProvince}</Typography>
                                                    <Typography fontSize={16} color="primary.main" fontWeight={600} mt={1}>{formatPhoneNumber(address.shipPhone)}</Typography>
                                                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                                                        <Button variant="outlined" color="primary" sx={{ width: '200px', ml: 2 }}
                                                            onClick={() => handleEditAddress(address)}>Edit</Button>
                                                        <Button variant="contained" color="primary" sx={{ width: '200px', ml: 2 }}
                                                            onClick={() => handleSelectAddress(address)} >Select</Button>
                                                    </Box>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </Box>
                                    <Box sx={{ mt: 5, textAlign: 'center' }}>
                                        <Button onClick={() => {
                                            handleOpenNewAddress();
                                        }} variant="contained" color="primary" sx={{ width: '600px' }}>
                                            Add New Address
                                        </Button>
                                    </Box>
                                </Box>
                            </Modal>
                            <Modal open={openNewAddress} onClose={handleCloseNewAddress}>
                                <Box sx={modalBoxStyles.container}>
                                    <Box component="form">
                                        <Typography variant="h6" component="h2" sx={{ color: '#254151', font: '500 32px NotoSansThai' }}>
                                            {selectedAddress ? 'Edit Address' : 'Add New Address'}
                                        </Typography>
                                        <br />

                                        <Grid container spacing={2}>
                                            <Grid item xs={12} md={6}>
                                                <TextField
                                                    label="Ship Address"
                                                    color="secondary"
                                                    fullWidth
                                                    focused
                                                    value={shipAddress}
                                                    required
                                                    error={isSubmitted && !shipAddress}
                                                    helperText={isSubmitted && !shipAddress ? "กรุณากรอก ที่อยู่" : ""}
                                                    onChange={(e) => setShipAddress(e.target.value)}
                                                    inputProps={{ maxLength: 200 }}
                                                />
                                                <FormHelperText sx={{ color: '#254151' }}>Example: 132 ซอย เจริญราษฎร์ 7 แขวงบางโคล่</FormHelperText>
                                            </Grid>
                                            <Grid item xs={12} md={6}>
                                                <TextField
                                                    label="District"
                                                    color="secondary"
                                                    fullWidth
                                                    focused
                                                    value={shipDistrict}
                                                    required
                                                    error={isSubmitted && !shipDistrict}
                                                    helperText={isSubmitted && !shipDistrict ? "กรุณากรอก เขต" : ""}
                                                    onChange={(e) => setShipDistrict(e.target.value)}
                                                    inputProps={{ maxLength: 200 }}
                                                />
                                                <FormHelperText sx={{ color: '#254151' }}>Example: เขตบางคอแหลม</FormHelperText>
                                            </Grid>

                                            <Grid item xs={12} md={6}>
                                                <TextField
                                                    label="Province"
                                                    color="secondary"
                                                    fullWidth
                                                    focused
                                                    value={shipProvince}
                                                    required
                                                    error={isSubmitted && !shipProvince}
                                                    helperText={isSubmitted && !shipProvince ? "กรุณากรอก จังหวัด" : ""}
                                                    onChange={(e) => setShipProvince(e.target.value)}
                                                    inputProps={{ maxLength: 200 }}
                                                />
                                                <FormHelperText sx={{ color: '#254151' }}>Example: กรุงเทพมหานคร</FormHelperText>
                                            </Grid>
                                            <Grid item xs={12} md={6}>
                                                <TextField
                                                    label="Postcode"
                                                    color="secondary"
                                                    fullWidth
                                                    focused
                                                    value={shipPostcode}
                                                    required
                                                    error={isSubmitted && !shipPostcode}
                                                    helperText={isSubmitted && !shipPostcode ? "กรุณากรอก รหัสไปรษณีย์" : ""}
                                                    onChange={(e) => {
                                                        const input = e.target.value;
                                                        if (/^\d{0,10}$/.test(input)) {
                                                            setShipPostcode(input);
                                                        }
                                                    }}
                                                    inputProps={{ maxLength: 5 }}
                                                />
                                                <FormHelperText sx={{ color: '#254151' }}>Example: 10120</FormHelperText>
                                            </Grid>

                                            <Grid item xs={12} md={6}>
                                                <TextField
                                                    label="Phone"
                                                    color="secondary"
                                                    fullWidth
                                                    focused
                                                    value={phone}
                                                    required
                                                    error={isSubmitted && !phone}
                                                    helperText={isSubmitted && !phone ? "กรุณากรอก เบอร์ติดต่อ" : ""}
                                                    onChange={(e) => setPhone(e.target.value)}
                                                    inputProps={{ maxLength: 20 }}
                                                />
                                                <FormHelperText sx={{ color: '#254151' }}>Example: 0123456789</FormHelperText>
                                            </Grid>
                                        </Grid>

                                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 5 }}>
                                            <Button onClick={handleCloseNewAddress} variant="contained" color="primary" sx={{ width: '200px', ml: 2, font: 'bold 16px NotoSansThai' }}>
                                                Cancel
                                            </Button>
                                            <Button onClick={handleSaveOrUpdate} variant="contained" color="primary" sx={{ width: '200px', ml: 2, font: 'bold 16px NotoSansThai' }}>
                                                Save
                                            </Button>
                                        </Box>
                                    </Box>
                                </Box>
                            </Modal>
                        </Box>
                    )}
                </Box>
                <Grid p={2} item xs={12} md={12} lg={12} xl={12}>
                    <OrderSummary carts={carts} />
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2, mt: 3 }}>
                        <Button variant="contained"
                            color="primary"
                            fontSize={18} fontWeight={600}
                            sx={{ width: '500px',
                                  textTransform: 'none'
                             }}
                            onClick={confirmOrder}
                        >
                            Confirm Order</Button>
                    </Box>
                </Grid>
            </Grid>
        </Grid>
    )
}

export default ShoppingCart;