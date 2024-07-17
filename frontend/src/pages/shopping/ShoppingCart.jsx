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
    Divider,
    Card,
    CardContent
} from "@mui/material";
import OrderDetail from "../../components/OrderDetail/OrderDetail";
import OrderSummary from "../../components/OrderSummary/OrderSummary";
import OrderComplete from "./OrderComplete";
import CartsSerivce from "../../services/CartsService";
import ProfileService from "../../services/ProfileService";
import OrderSerivce from "../../services/OrderSerivce";
import { useDispatch } from "react-redux";
import { showLoading, unLoading } from "../../redux/action/loadingAction";
import Swal from "sweetalert2";
const ShoppingCart = () => {

    const customerId = "95847";
    const [carts, setCarts] = useState([]);
    const [open, setOpen] = useState(false);
    const [openNewAddress, setOpenNewAddress] = useState(false);
    const [profile, setProfile] = useState("");
    const [selectedCartData, setSelectedCartData] = useState(null);
    const [location, setLocation] = useState([]);
    const handleOpenShippingAddress = () => setOpen(true);
    const handleCloseShippingAddress = () => setOpen(false);
    const handleOpenNewAddress = () => setOpenNewAddress(true);
    const handleCloseNewAddress = () => setOpenNewAddress(false);
    const dispatch = useDispatch();
    const [selectedOption, setSelectedOption] = useState('');
    const [selectedAddress, setSelectedAddress] = useState(null);

    const [locationName, setLocationName] = useState("");
    const [locationDesc, setLocationDesc] = useState("");
    const [phone, setPhone] = useState("");

    const handleEditAddress = (address) => {
        setSelectedAddress(address);
        setLocationName(address.locationName);
        setLocationDesc(address.locationDesc);
        setPhone(address.phone);
        setOpenNewAddress(true);
    };

    const handleCartSelect = (cartData) => {
        setSelectedCartData(cartData);
    };

    const handleRadioChange = (event) => {
        setSelectedOption(event.target.value);
        setSelectedAddress(null);
    };

    useEffect(() => {
        getProductList(customerId);
        getProfileByCustId(customerId);
        getLocationByCustId(customerId);
    }, []);

    const getProductList = async (customerId) => {
        dispatch(showLoading());
        await CartsSerivce.getCartsByCustomerId(
            customerId
        ).then((res) => {
            setCarts(res.data);
            console.log(res.data)
            dispatch(unLoading());
        }).catch((err) => {
            setCarts([]);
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

    const getProfileByCustId = async (customerId) => {
        dispatch(showLoading());
        await ProfileService.getProfileByCustId(
            customerId
        ).then((res) => {
            setProfile(res.data);
            dispatch(unLoading());
        }).catch((err) => {
            setProfile([]);
            dispatch(unLoading());
            console.log(err);
        });
    };

    const getLocationByCustId = async (customerId) => {
        dispatch(showLoading());
        await ProfileService.getLocationByCustId(
            customerId
        ).then((res) => {
            setLocation(res.data);
            dispatch(unLoading());
        }).catch((err) => {
            setLocation([]);
            dispatch(unLoading());
            console.log(err);
        });
    };

    const comfirmOrder = async () => {
        if (!selectedCartData) {
            Swal.fire({
                title: "Warning!",
                text: "Please Select Order!",
                icon: "warning"
            });
        } else {
            Swal.fire({
                title: "Do you want to confirm?",
                showDenyButton: true,
                showCancelButton: true,
                confirmButtonText: "Save",
                denyButtonText: `Don't save`
            }).then(async (result) => {
                if (result.isConfirmed) {
                    dispatch(showLoading());
                    try {
                        await OrderSerivce.createOrder(selectedCartData).then(async (res) => {
                            console.log(res.data)

                            await CartsSerivce.updateCart(selectedCartData.customerId, selectedCartData.orderNo)
                            window.location.href = "/ordercomplete";
                        })
                    } catch (err) {
                        console.log(err);
                    } finally {
                        dispatch(unLoading());
                    }
                    Swal.fire("Confirm order!", "", "success");
                } else if (result.isDenied) {
                    Swal.fire("Confirm are not saved", "", "info");
                }
            });
        }

    };

    const textFieldStyles = {
        container: {
            mt: 3,
            '& .MuiInputLabel-root': {
                fontSize: '1.2rem',
                fontWeight: 'bold',
                fontFamily: 'NotoSansThai',
            },
            '& .MuiInputBase-root': {
                fontFamily: 'NotoSansThai',
                '&.Mui-focused fieldset': {
                    borderWidth: '2px',
                },
            },
        },
    };

    const modalBoxStyles = {
        container: {
            position: 'absolute',
            top: '157px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '851px',
            bgcolor: '#FFFFFF',
            boxShadow: '0px 3px 6px #00000029',
            opacity: 1,
            p: 4,
            borderRadius: '10px'
        }
    };

    const handleSelectAddress = (address) => {
        setSelectedAddress(address);
        setOpen(false);
        console.log(selectedAddress)
    };

    const handleSaveOrUpdate = async () => {
        dispatch(showLoading());
        try {
            const body = {
                custId: customerId,
                locationName,
                locationDesc,
                phone
            };
            console.log(body);
            await ProfileService.saveOrUpdateLocation(body).then((res) => {
            })
            setOpenNewAddress(false)
            setOpen(false)
            window.location.reload();
        } catch (err) {
            console.log(err);
        } finally {
            dispatch(unLoading());
        }
    }


    return (
        <Grid container lg={12} sx={{ minHeight: "100vh" }}>
            <Grid item lg={8}>
                <Box p={3}>
                    <Typography sx={{ color: '#254151', font: 'bold 24px NotoSansThai' }}>Cart</Typography>
                    <Grid item xs={12} md={12} lg={12} xl={12} mt={2}>
                        <OrderDetail carts={carts} onCartSelect={handleCartSelect} />
                    </Grid>
                </Box>
            </Grid>
            <Grid item lg={4} sx={{ borderLeft: '3px solid #68939F' }}>
                <Box p={3} sx={{
                    '& .MuiTextField-root': { mt: 4, width: '70ch' },
                }}>
                    <Typography sx={{ color: '#254151', font: 'bold 24px NotoSansThai' }}>Company</Typography>
                    <Typography sx={{ color: '#254151', font: 'bold 20px NotoSansThai', mt: 3 }}>{profile.nameEn}</Typography>
                    <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai', mt: 3 }}>{profile.location}</Typography>
                    <Typography sx={{ color: '#254151', font: 'normal bold 16px NotoSansThai', mt: 2 }}>{formatPhoneNumber(profile.phoneNo)}</Typography>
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
                    </RadioGroup>
                    {selectedOption === 'other' && (
                        <Box>
                            {selectedAddress && (
                                <Typography sx={{ color: '#254151', font: 'normal bold 16px NotoSansThai', mt: 2 }}>
                                    <Typography sx={{ color: '#254151', font: 'bold 20px NotoSansThai', mt: 2 }}>{selectedAddress.locationName}</Typography>
                                    <Typography sx={{ color: '#254151', font: 'normal 16px NotoSansThai', mt: 1 }}>{selectedAddress.locationDesc}</Typography>
                                    <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai', mt: 1 }}>{formatPhoneNumber(selectedAddress.phone)}</Typography>
                                </Typography>
                            )}
                            <Button variant="contained" color="primary" sx={{ mt: 4, width: '700px', font: 'bold 16px NotoSansThai' }} onClick={handleOpenShippingAddress} >
                                Select Address
                            </Button>
                            <Modal open={open} onClose={handleCloseShippingAddress}>
                            <Box sx={modalBoxStyles.container}>
                                    <Typography variant="h6" component="h2" sx={{ color: '#254151', font: 'bold 32px NotoSansThai' }}>
                                        Shipping Address
                                    </Typography>
                                    <Box sx={{ maxHeight: '500px', overflowY: 'auto', mt: 2 }}>
                                        {location.map((address, index) => (
                                            <Card key={address.id} sx={{ mb: 2 }}>
                                                <CardContent>
                                                    <Typography sx={{ color: '#254151', font: 'bold 20px NotoSansThai' }}>{address.locationName}</Typography>
                                                    <Typography sx={{ color: '#254151', font: 'normal 16px NotoSansThai', mt: 1 }}>{address.locationDesc}</Typography>
                                                    <Typography sx={{ color: '#254151', font: 'bold 16px NotoSansThai', mt: 1 }}>{formatPhoneNumber(address.phone)}</Typography>
                                                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                                                        <Button variant="outlined" color="primary" sx={{ width: '200px', ml: 2, font: 'bold 16px NotoSansThai' }}
                                                            onClick={() => handleEditAddress(address)}>Edit</Button>
                                                        <Button variant="contained" color="primary" sx={{ width: '200px', ml: 2, font: 'bold 16px NotoSansThai' }}
                                                            onClick={() => handleSelectAddress(address)} >Select</Button>
                                                    </Box>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </Box>
                                    <Box sx={{ mt: 5, textAlign: 'center' }}>
                                        <Button onClick={handleOpenNewAddress} variant="contained" color="primary" sx={{ width: '600px', font: 'bold 16px NotoSansThai' }}>
                                            Add New Address
                                        </Button>
                                    </Box>
                                </Box>
                            </Modal>
                            <Modal open={openNewAddress} onClose={handleCloseNewAddress}>
                                <Box sx={modalBoxStyles.container}>
                                    <Box
                                        p={4}
                                        component="form"
                                    >
                                        <Typography variant="h6" component="h2" sx={{ color: '#254151', font: 'bold 32px NotoSansThai' }}>
                                            {selectedAddress ? 'Edit Address' : 'Add New Address'}
                                        </Typography>

                                        <TextField
                                            sx={textFieldStyles.container}
                                            label="Name"
                                            color="secondary"
                                            fullWidth
                                            focused
                                            value={locationName}
                                            onChange={(e) => setLocationName(e.target.value)}
                                        />

                                        <TextField
                                            sx={textFieldStyles.container}
                                            multiline
                                            rows={4}
                                            label="Address"
                                            color="secondary"
                                            fullWidth
                                            focused
                                            value={locationDesc}
                                            onChange={(e) => setLocationDesc(e.target.value)}
                                        />

                                        <TextField
                                            sx={textFieldStyles.container}
                                            label="Phone"
                                            color="secondary"
                                            fullWidth
                                            focused
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                        />
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 5 }}>
                                        <Button onClick={handleCloseNewAddress} variant="contained" color="primary" sx={{ width: '200px', ml: 2, font: 'bold 16px NotoSansThai' }}>
                                            Cancel
                                        </Button>
                                        <Button onClick={handleSaveOrUpdate} variant="contained" color="primary" sx={{ width: '200px', ml: 2, font: 'bold 16px NotoSansThai' }}>
                                            Save
                                        </Button>
                                    </Box>
                                </Box>
                            </Modal>
                        </Box>
                    )}
                </Box>
                <Grid p={2} item xs={12} md={12} lg={12} xl={12}>
                    <OrderSummary carts={carts} selectedCartData={selectedCartData} />
                    <Box align="center" sx={{ mt: 4 }}>
                        <Button variant="contained"
                            color="primary"
                            sx={{
                                font: 'bold 18px NotoSansThai',
                                width: '600px',
                                height: '40px',
                            }}
                            onClick={comfirmOrder}
                        >
                            Comfirm Order</Button>
                    </Box>
                </Grid>
            </Grid>
        </Grid>
    )
}

export default ShoppingCart;