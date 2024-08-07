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
import OrderComplete from "../../components/StatusOrder/OrderComplete";
import CartsService from "../../services/CartsService";
import ProfileService from "../../services/ProfileService";
import OrderSerivce from "../../services/OrderSerivce";
import { useDispatch } from "react-redux";
import { showLoading, unLoading } from "../../redux/action/loadingAction";
import Swal from "sweetalert2";
const ShoppingCart = () => {

    const [username, setUsername] = useState("");
    const [companyCode, setCompanyCode] = useState("");
    const [company, setCompany] = useState("");
    const [carts, setCarts] = useState('');
    const [open, setOpen] = useState(false);
    const [openNewAddress, setOpenNewAddress] = useState(false);
    const [profile, setProfile] = useState("");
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

    useEffect(() => {
        setUsername(localStorage.getItem("username"));
        setCompanyCode(localStorage.getItem("companyCode"));
      });

    useEffect(() => {
        if (username && companyCode) {
        getCartList(username,companyCode);
        getProfile(username,companyCode);
        getLocation(username,companyCode);
    }
    }, [username, companyCode]);

    const handleEditAddress = (address) => {
        setSelectedAddress(address);
        setLocationName(address.locationName);
        setLocationDesc(address.locationDesc);
        setPhone(address.phone);
        setOpenNewAddress(true);
    };

    const handleRadioChange = (event) => {
        setSelectedOption(event.target.value);
        setSelectedAddress(null);
    };

    const getCartList = async (username,companyCode) => {
        dispatch(showLoading());
        await CartsService.getCarts(
            username,companyCode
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

    const getProfile = async (username,companyCode) => {
        dispatch(showLoading());
        await ProfileService.getProfile(
            username,companyCode
        ).then((res) => {
            setProfile(res.data);
            setCompany(res.data.company)
            console.log(profile)
            dispatch(unLoading());
        }).catch((err) => {
            setProfile([]);
            dispatch(unLoading());
            console.log(err);
        });
    };

    const getLocation = async (username,companyCode) => {
        dispatch(showLoading());
        await ProfileService.getLocation(
            username,companyCode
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
                     await OrderSerivce.createOrder(carts).then(async (res) => {
                         const order = res.data;
                         console.log(res.data)
                      
                         await CartsService.updateCart(username, companyCode, carts.orderNo)

                         localStorage.setItem('orderDetails', JSON.stringify(order));
                         console.log('Order stored in localStorage:', order);
         
                         window.location.href = `/shoppingcart/confirm/status/${order.status}`;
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
    };

    const textFieldStyles = {
        container: {
            mt: 3,
            '& .MuiInputLabel-root': {
                fontSize: '1.2rem',
                fontWeight: 'bold',
            },
            '& .MuiInputBase-root': {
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
            borderRadius: '10px',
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
                locationName,
                locationDesc,
                phone
            };
            console.log(body);
            await ProfileService.saveOrUpdateLocation(username,companyCode,body).then((res) => {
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
                    <Typography fontSize={16} color="primary.main"  mt={3}>{profile.location}</Typography>
                    <Typography fontSize={16} color="primary.main" fontWeight={600} mt={2}>{formatPhoneNumber(profile.phoneNo)}</Typography>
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
                                <Typography sx={{ mt: 2, borderTop: '3px solid #68939F' }}>
                                    <Typography fontSize={18} color="primary.main" fontWeight={600} mt={2}>{selectedAddress.locationName}</Typography>
                                    <Typography fontSize={16} color="primary.main" mt={1}>{selectedAddress.locationDesc}</Typography>
                                    <Typography fontSize={16} color="primary.main" fontWeight={600} mt={1}>{formatPhoneNumber(selectedAddress.phone)}</Typography>
                                </Typography>
                            )}
                            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                <Button variant="contained" color="primary" fontWeight={600}  sx={{ mt: 4, width: '500px'}} onClick={handleOpenShippingAddress} >
                                    Select Address
                                </Button>
                            </Box>
                            <Modal open={open} onClose={handleCloseShippingAddress}>
                                <Box sx={modalBoxStyles.container} >
                                    <Typography fontSize={24} fontWeight={600} color="primary.main" component="h2">
                                        Shipping Address
                                    </Typography>
                                    <Box sx={{ maxHeight: '500px', overflowY: 'auto', mt: 2 }}>
                                        {location.map((address, index) => (
                                            <Card key={address.id} sx={{ mb: 2 }}>
                                                <CardContent>
                                                    <Typography fontSize={18} color="primary.main" fontWeight={600}>{address.locationName}</Typography>
                                                    <Typography fontSize={16} color="primary.main"  mt={1}>{address.locationDesc}</Typography>
                                                    <Typography fontSize={16} color="primary.main" fontWeight={600} mt={1}>{formatPhoneNumber(address.phone)}</Typography>
                                                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                                                        <Button variant="outlined" color="primary" sx={{ width: '200px', ml: 2}}
                                                            onClick={() => handleEditAddress(address)}>Edit</Button>
                                                        <Button variant="contained" color="primary" sx={{ width: '200px', ml: 2}}
                                                            onClick={() => handleSelectAddress(address)} >Select</Button>
                                                    </Box>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </Box>
                                    <Box sx={{ mt: 5, textAlign: 'center' }}>
                                        <Button onClick={handleOpenNewAddress} variant="contained" color="primary" sx={{ width: '600px'}}>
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
                                        <Typography variant="h6" component="h2" sx={{ color: '#254151', font: '500 32px NotoSansThai' }}>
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
                    <OrderSummary carts={carts} />
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2, mt: 3 }}>
                        <Button variant="contained"
                            color="primary"
                            fontSize={18} fontWeight={600}
                            sx={{width: '500px'}}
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