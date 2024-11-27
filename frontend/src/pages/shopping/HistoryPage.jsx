import React, { useEffect, useState } from "react";
import {
    Box,
    Breadcrumbs,
    Container,
    Divider,
    Grid,
    Pagination,
    Typography,
    FormGroup,
    Card,
    CardActionArea,
    CardContent,
    CardMedia,
    Button,
    Alert,
    TextField,
    LinearProgress,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
} from "@mui/material";
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import FilePresentIcon from '@mui/icons-material/FilePresent';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import DiscountIcon from '@mui/icons-material/Discount';

import OrderHistoryService from "../../services/OrderHistoryService";
import CloseIcon from '@mui/icons-material/Close';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import OrderComplete from "../../components/StatusOrder/OrderComplete";
import OrderService from "../../services/OrderService";
import ProfileService from "../../services/ProfileService";
import Swal from "sweetalert2";
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { enGB } from 'date-fns/locale';
import CartsService from "../../services/CartsService";
import { useDispatch, useSelector } from "react-redux";
import { unLoading, showLoading } from "../../redux/action/loadingAction";
import { updateOrderCount } from "../../redux/action/updateOrder";
import moment from 'moment';
const HistoryPage = () => {
    const [filter, setFilter] = useState('All');
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const customerId = localStorage.getItem("id");
    console.log("customerId:", customerId);

    const companyId = localStorage.getItem("companyId")
    console.log("companyId :", companyId);
    //const [companyId, setCompanyId] = useState('');
    const [profile, setProfile] = useState([]);

    const [pageNo, setPageNo] = useState(0);
    //const [pageSize, setPageSize] = useState(5);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");
    // const [pageNo, setPageNo] = useState(1);
    // const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(5);
    // const [searchStartDate, setSearchStartDate] = useState('');
    // const [searchEndDate, setSearchEndDate] = useState('');
    const [searchStartDate, setSearchStartDate] = useState(new Date());  // ค่าที่ถูกต้องเป็น Date object
    const [searchEndDate, setSearchEndDate] = useState(new Date());  // Date object
    let today = new Date();
    let oneMonthAgo = new Date();
    oneMonthAgo.setMonth(today.getMonth() - 1);
    const [startDate, setStartDate] = useState(oneMonthAgo);
    const [endDate, setEndDate] = useState(today);

    //const [search, setSearch] = useState('');
    const cartQuantity = useSelector((state) => state.cart.quantity);
    const dispatch = useDispatch();

    const handleFilterChange = (status) => {
        setFilter(status);
        setPageNo(0); // รีเซ็ตหน้าเป็นหน้าแรกเมื่อเปลี่ยนฟิลเตอร์
    };

    const handlePageChange = (event, value) => {
        setPageNo(value - 1);
    }

    const handlePageSizeChange = (event) => {
        setPageSize(event.target.value);
        setPageNo(0);
    }

    const handleSearch = (searchValue) => {
        setSearch(searchValue);
        setPageNo(0); // รีเซ็ตไปที่หน้าแรก
    };

    const totalPages = Math.ceil(total / pageSize);
    console.log("Total pages:", totalPages);

    useEffect(() => {
       
        console.log("Customer ID1:", customerId); // ตรวจสอบค่าของ customerId
        console.log("Company Id: ", companyId);
        fetchData(pageNo, pageSize, search, startDate, endDate);
        fetchData2();
        console.log("startDate, endDate", startDate, endDate);
        console.log("Fetching data for page:", pageNo, "pageSize:", pageSize);
        //setPageNo(0); // รีเซ็ตให้แสดงหน้าแรก
        
    }, [pageNo, pageSize, search, startDate, endDate]);

    // useEffect(() => {

    // }, [search]);
    // useEffect(() => {
    //     console.log("Customer ID2:", customerId); // ตรวจสอบค่าของ customerId
    //     fetchData2();
    // }, [customerId]);

    // useEffect(() => {
    //     // Set default date range when component is mounted

    // }, []);

    // const setDate = async () => {
    //     let today = new Date();
    //     let oneMonthAgo = new Date();
    //     oneMonthAgo.setMonth(today.getMonth() - 1);

    //     // Set start and end date to 1 month range
    //     setStartDate(oneMonthAgo);
    //     setEndDate(today);
    // }
    const fetchData2 = async () => {
        try {
            const response = await ProfileService.getProfileByCustomerId(customerId);
            if (response) {
                console.log("Fetched Profile Data:", response); // ดูข้อมูลที่ได้จาก API
                setProfile(response.data); // ตั้งค่า Profile
            } else {
                console.log("No profile data found for customerId:", customerId);
            }
        } catch (error) {
            console.error("Error fetching profile data:", error);
        } finally {
            setLoading(false);
        }
    };

    
    const fetchData = async (pageNo, pageSize, search, startDate, endDate) => {
        console.log("Fetching Data for Customer ID:", customerId, "Company ID:", companyId);

        if (!customerId || !companyId) {
            console.error("Missing customerId or companyId!");
            return;
        }

        try {
            let response = await OrderHistoryService.findByCustomerId(pageNo, pageSize, search, customerId, companyId, moment(startDate).format('YYYY-MM-DD'), moment(endDate).format('YYYY-MM-DD')).catch((err) => {

                console.log(err);
            });

            console.log("Fetched data:", response);
            setRows(response?.orderHistoryList || []); // แก้ตรงนี้
            setTotal(response?.total || 0);
            console.log("total= ", total);
            console.log("Rows updated:", rows);
            console.log("Updated rows:", response?.orderHistoryList);
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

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
                    fetchData();
                } else {
                    Swal.fire("Error", "Failed to cancel the order. Please try again.", "error");
                }

            }
        } catch (error) {
            Swal.fire("Error", "An error occurred while canceling the order.", "error");
            console.error(`Error flagging order ${orderNo} for deletion:`, error);
        }
    };

    const pharse = [
        { id: '1', point: 20000, disCount: 40, pointStat: 1, setPoint: 1 },
        { id: '2', point: 25000, disCount: 50, pointStat: 20000, setPoint: 1 },
        { id: '3', point: 20000, disCount: 40, pointStat: 1, setPoint: 2 },
        { id: '4', point: 25000, disCount: 50, pointStat: 20000, setPoint: 2 },
    ];
    const value = 20001;

    const getSortPointStat = (pharse, value) => {
        const items = pharse
            .filter(item => item.pointStat < value)
            .sort((a, b) => b.pointStat - a.pointStat);

        return items.length > 0 ? items[0] : null;
    };

    const item = getSortPointStat(pharse, value);
    const totPoint = item.point;
    const totDisCount = item.disCount;

    const valuePoint = parseInt(value, 10);
    const valueMaxPoint = parseInt(totPoint, 10);

    let percenPoint = 0;

    if (valueMaxPoint !== 0) {
        percenPoint = (valuePoint / valueMaxPoint) * 100;
    } if (valuePoint > valueMaxPoint) {
        percenPoint = 100;
    }
    const percentagePoint = percenPoint;

    // if (searchStartDate && searchEndDate) {
    //     const startDate = new Date(searchStartDate);
    //     const endDate = new Date(searchEndDate);

    //     if (startDate > endDate) {
    //         Swal.fire({
    //             title: "Warning!",
    //             text: "Start date must not be greater than end date!",
    //             icon: "error"
    //         });
    //         // alert("Start date must not be greater than end date.");

    //     }
    // }

    const formattedStartDate = startDate ? moment(startDate).format('YYYY-MM-DD') : null;
    const formattedEndDate = endDate ? moment(endDate).format('YYYY-MM-DD') : null;

    console.log("format start date:", moment(startDate).format('YYYY-MM-DD'));
    console.log("formatt end date:", formattedEndDate);

    console.log("Start date:", startDate);
    console.log("End date:", endDate);
    if (formattedStartDate && formattedEndDate) {
        const startDate = new Date(formattedStartDate);
        const endDate = new Date(formattedEndDate);

        if (startDate > endDate) {
            Swal.fire({
                title: "Warning!",
                text: "Start date must not be greater than end date!",
                icon: "error"
            });
            // alert("Start date must not be greater than end date.");

        }
    }

    // useEffect(() => {
    //     // Set default date range when component is mounted
    //     const today = new Date();
    //     const oneMonthAgo = new Date();
    //     oneMonthAgo.setMonth(today.getMonth() - 1);

    //     // Set start and end date to 1 month range
    //     setSearchStartDate(oneMonthAgo);
    //     setSearchEndDate(today);
    // }, []);

    // useEffect(() => {
    //     // Set default date range when component is mounted
    //     const today = new Date();
    //     const oneMonthAgo = new Date();
    //     oneMonthAgo.setMonth(today.getMonth() - 1);

    //     // Set start and end date to 1 month range
    //     setStartDate(oneMonthAgo);
    //     setEndDate(today);
    // }, [startDate, endDate]);

    const filteredRows = rows.filter(row => {
        const matchesFilter = filter == 'All' ||
            (filter == 'Pending' && row.stepId_group == 10) ||
            (filter == 'Received' && row.stepId_group == 20) ||
            (filter == 'Approved' && row.stepId_group == 50) ||
            (filter == 'Canceled' && row.stepId_group == 99);

        //orig
        // (filter === 'Pending' && row.stepId === 10) ||
        // (filter === 'Received' && row.stepId === 20) ||
        // (filter === 'Approved' && row.stepId === 50) ||
        // (filter === 'Canceled' && row.stepId === 99);



        // แปลง orderDate เป็นรูปแบบ YYYY-MM-DD
        const [year, month, day] = row.createdDate.split(' ')[0].split('-');
        const orderDate = new Date(year, month, day);

        // // แปลง searchStartDate และ searchEndDate เป็น Date object
        // const startDate = searchStartDate ? new Date(searchStartDate) : null;
        // const endDate = searchEndDate ? new Date(searchEndDate) : null;

        // const matchesStartDate = moment(!startDate).format('YYYY-MM-DD') || moment(row.orderDate).format('YYYY-MM-DD') >=  moment(startDate).format('YYYY-MM-DD');
        // const matchesEndDate = moment(!endDate).format('YYYY-MM-DD') || moment(row.orderDate).format('YYYY-MM-DD') <= moment(endDate).format('YYYY-MM-DD');
        const matchesStartDate = moment(row.createdDate).format('YYYY-MM-DD') >= moment(startDate).format('YYYY-MM-DD');
        const matchesEndDate = moment(row.createdDate).format('YYYY-MM-DD') <= moment(endDate).format('YYYY-MM-DD');
        const matchesSearchData = search.trim() === '' ||
            row.orderNo?.toLowerCase().includes(search.trim().toLowerCase()) ||
            row.companyName?.toLowerCase().includes(search.trim().toLowerCase()) ||
            row.custName?.toLowerCase().includes(search.trim().toLowerCase());
        if (matchesFilter && matchesStartDate && matchesEndDate && matchesSearchData) {
            return rows;//matchesFilter && matchesStartDate && matchesEndDate && matchesSearchData;
        } else return null;

    });



    // const paginatedRows = filteredRows.slice(pageNo * pageSize, (pageNo * pageSize) + pageSize);
    // console.log("filteredRows: ", filteredRows.length);


    // console.log("Rows data:", filteredRows);

    const formatDate = (dateString) => {
        const [year, month, day] = dateString.split(' ')[0].split('-');
        const time = dateString.split(' ')[1];
        return `${day}-${month}-${year} ${time}`;
    };

    // ฟังก์ชันสำหรับจัดรูปแบบจำนวนเงิน
    const formatCurrency = (amount) => {
        return Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    };

    const StyledTableCell = styled(TableCell)(({ theme }) => ({
        [`&.${tableCellClasses.head}`]: {
            backgroundColor: '#68939F',
            color: theme.palette.common.white,
            font: 'normal normal bold 14px NotoSansThai'
        },
        [`&.${tableCellClasses.body}`]: {
            font: 'normal normal bold 14px NotoSansThai',
            color: '#254151'
        },
    }));

    const StyledTableRow = styled(TableRow)(({ theme }) => ({
        '&:nth-of-type(odd)': {
        },
        '&:last-child td, &:last-child th': {
            border: 0,
        },
    }));

    const handleReOrder = async (orderNo) => {
        if (cartQuantity > 0) {
            Swal.fire({
                icon: "warning",
                title: "Warning",
                text: "กรุณายืนยันสินค้าในตะกร้าก่อน!",
                confirmButtonText: "OK",
            }).then((result) => {
                if (result.isConfirmed) {
                }
            });
        } else {
            try {
                const result = await Swal.fire({
                    title: "Do you want to Re-Order?",
                    showDenyButton: true,
                    showCancelButton: true,
                    confirmButtonText: "Confirm",
                    denyButtonText: `Don't Confirm`
                });
                if (result.isConfirmed) {
                    let oldOrder;
                    dispatch(showLoading());
                    await OrderService.getOrderByOrderNo(customerId, orderNo).then(async (res) => {
                        oldOrder = res.data;
                        console.log("Old Order : ", oldOrder);
                        await CartsService.reOrder(customerId, oldOrder).then((res) => {
                            dispatch(unLoading());
                            Swal.fire({
                                icon: "success",
                                title: "Success",
                                text: "ดำเนินการเสร็จสิ้น!",
                                confirmButtonText: "OK",
                            }).then((result) => {
                                if (result.isConfirmed) {
                                    window.location.href = `/shoppingcart`;
                                }
                            });
                        })
                    }).catch((err) => {
                        dispatch(unLoading());
                        console.log(err);
                    });
                } else if (result.isDenied) {
                    dispatch(unLoading());
                    Swal.fire("Changes are not Re-Order", "", "info");
                }
            } catch (error) {
                dispatch(unLoading());
                console.error('Error Re-Order item:', error);
                Swal.fire('Failed to Re-Order item', '', 'error');
            }
        }
    }

    console.log(cartQuantity)

    return (
        <Grid container lg={12} sx={{ minHeight: "100vh" }}>
            <Grid item lg={2} xs={10} sm={9} md={8.5} mt={5} p={1} sx={{ display: 'flex', justifyContent: 'center' }}>
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
                    {profile && ( // Check if profile is not null before rendering
                        <Box sx={{ position: 'relative', width: '100%', justifyContent: 'center' }}>
                            <CardMedia
                                item lg={2}
                                sx={{
                                    width: '100%',
                                    maxWidth: '50%',

                                    height: 'auto',

                                    border: '11px solid #003F51',
                                    opacity: 1,
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto', // Center the image horizontally
                                    objectFit: 'cover',
                                }}
                                component="img"
                                image="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
                            />
                            <CardContent sx={{ my: 1 }}>
                                <Box sx={{ my: 1 }}>
                                    <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} ><CardGiftcardIcon /> {value} / {totPoint}</Typography>
                                    <Typography sx={{ color: 'red', font: 'normal normal bold 18px NotoSansThai' }} ><DiscountIcon /> Discount {totDisCount} %</Typography>
                                    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                        <Box sx={{ my: 2, width: '100%', mr: 1, position: 'relative' }}>
                                            <LinearProgress
                                                variant="determinate"
                                                value={percentagePoint}
                                                sx={{ height: '20px', borderRadius: 50 }}
                                            />
                                            <Box
                                                sx={{
                                                    top: 0,
                                                    left: 0,
                                                    bottom: 0,
                                                    right: 0,
                                                    position: 'absolute',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                }}
                                            >
                                                <Typography variant="body2" sx={{ color: 'white', font: 'normal normal bold 16px NotoSansThai' }} >{`${percentagePoint.toFixed(0)}%`}</Typography>
                                            </Box>
                                        </Box>
                                    </Box>
                                </Box>
                                <Box sx={{ my: 2 }}>
                                    <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{`${profile.custName}`} {`${profile.custSurname}`} </Typography>
                                </Box>
                                <Box sx={{ my: 1 }}>
                                    <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.location}</Typography>
                                    <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.district}</Typography>
                                    <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.province}</Typography>
                                    <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.postCode}</Typography>
                                </Box>
                                <Box sx={{ my: 1 }}>
                                    <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{profile.phoneNo}</Typography>
                                </Box>
                            </CardContent>
                        </Box>
                    )}
                </Box>
            </Grid>
            <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />


            <Grid item lg={9.7} xs={12} sm={12} md={12} >
                {/* ปกติ p=5 แต่ปรับ */}
                <Box p={1} sx={{ ml: 5, mt: 5 }}>
                    <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
                </Box>

                <Grid container sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-end' }}>

                    <Grid item lg={12} xs={12} sm={12} md={11} >
                        <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', mb: 2 }}>
                            <Box>
                                <Alert
                                    icon={false}
                                    severity="info"
                                    sx={{
                                        backgroundColor: "#F1F1F1",
                                        borderRadius: "15px 15px 15px 15px",
                                        display: "flex",
                                        justifyContent: "center", //จัดแกน x
                                        alignItems: "center", //จัดแกน y
                                        mr: 5,
                                        ml: 5,
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            color: "orange",
                                            font: "bold 14px NotoSansThai",
                                            mt: 1,
                                            padding: "5px"

                                        }}
                                        align="left"
                                    >
                                        NOTE <br></br>

                                        <Typography sx={{
                                            color: "#003F51",
                                            font: "normal 14px NotoSansThai",
                                            padding: "5px"

                                        }}>
                                            1.If you wish to change an order that has already been placed.
                                            When the order is in the "Pending" stage, you must click the "Cancel" button.
                                            <br></br>
                                            <br></br>
                                            2.The order status will change to "Cancelled" and there will be a "Reorder" button.
                                            When you click this button, a new, equivalent order will be created using the order detail data.

                                        </Typography>
                                    </Typography>
                                </Alert>
                            </Box>


                        </Box>
                    </Grid>

                    <Grid item lg={6} xs={12} sm={12} md={11} >
                        <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', ml: 5, mb: 2 }}>
                            <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <Button
                                    variant={filter === 'All' ? 'contained' : 'text'}
                                    sx={{ font: 'normal normal bold 14px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 1 }}
                                    onClick={() => handleFilterChange('All')}
                                >
                                    All
                                </Button>
                                <Button
                                    variant={filter === 'Pending' ? 'contained' : 'text'}
                                    sx={{ font: 'normal normal bold 14px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 1 }}
                                    onClick={() => handleFilterChange('Pending')}
                                >
                                    Pending
                                </Button>
                                <Button
                                    variant={filter === 'Received' ? 'contained' : 'text'}
                                    sx={{ font: 'normal normal bold 14px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 1 }}
                                    onClick={() => handleFilterChange('Received')}
                                >
                                    Received
                                </Button>
                                <Button
                                    variant={filter === 'Approved' ? 'contained' : 'text'}
                                    sx={{ font: 'normal normal bold 14px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 1 }}
                                    onClick={() => handleFilterChange('Approved')}
                                >
                                    Approved
                                </Button>
                                <Button
                                    variant={filter === 'Canceled' ? 'contained' : 'text'}
                                    sx={{ font: 'normal normal bold 14px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 1 }}
                                    onClick={() => handleFilterChange('Canceled')}
                                >
                                    Cancelled
                                </Button>
                            </Box>
                        </Box>
                    </Grid>

                </Grid>


                {/*Orig */}
                {/* <Grid container sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-end'}}>
                <Grid item lg={6} xs={12} sm={12} md={11} >
            <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', ml: 5, mb: 5 }}>
                        <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <Button
                                variant={filter === 'All' ? 'contained' : 'text'}
                                sx={{ font: 'normal normal bold 16px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 1 }}
                                onClick={() => handleFilterChange('All')}
                            >
                                All
                            </Button>
                            <Button
                                variant={filter === 'Pending' ? 'contained' : 'text'}
                                sx={{ font: 'normal normal bold 16px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 1 }}
                                onClick={() => handleFilterChange('Pending')}
                            >
                                Pending
                            </Button>
                            <Button
                                variant={filter === 'Received' ? 'contained' : 'text'}
                                sx={{ font: 'normal normal bold 16px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 1 }}
                                onClick={() => handleFilterChange('Received')}
                            >
                                Received
                            </Button>
                            <Button
                                variant={filter === 'Approved' ? 'contained' : 'text'}
                                sx={{ font: 'normal normal bold 16px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 1 }}
                                onClick={() => handleFilterChange('Approved')}
                            >
                                Approved
                            </Button>
                            <Button
                                variant={filter === 'Canceled' ? 'contained' : 'text'}
                                sx={{ font: 'normal normal bold 16px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 1 }}
                                onClick={() => handleFilterChange('Canceled')}
                            >
                                Cancelled
                            </Button>
                        </Box>
                    </Box>
            </Grid>
            <Grid item lg={6} xs={12} sm={12} md={11} >
            <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', mb: 3 }}>
                        <Box>
                            <Alert
                                icon={false}
                                severity="info"
                                sx={{
                                    backgroundColor: "#F1F1F1",
                                    borderRadius: "15px 15px 15px 15px",
                                    display: "flex",
                                    justifyContent: "center", //จัดแกน x
                                    alignItems: "center", //จัดแกน y
                                    mr: 5,
                                    ml: 5,
                                }}
                            >
                                <Typography
                                    sx={{
                                        color: "orange",
                                        font: "bold 16px NotoSansThai",
                                        mt: 1,
                                        padding: "5px"

                                    }}
                                    align="left"
                                >
                                    NOTE <br></br>

                                    <Typography sx={{
                                        color: "#003F51",
                                        font: "normal 14px NotoSansThai",
                                        padding: "5px"

                                    }}>
                                        1.If you wish to change an order that has already been placed. <br></br>
                                        When the order is in the "Pending" stage, you must click the "Cancel" button.
                                        <br></br>
                                        <br></br>
                                        2.The order status will change to "Cancelled" and there will be a "Reorder" button. <br></br>
                                        When you click this button, a new, equivalent order will be created using the order detail data.

                                    </Typography>
                                </Typography>
                            </Alert>
                        </Box>


                    </Box>
            </Grid>
            </Grid> */}
                <Grid item lg={4} wrap="nowrap">
                </Grid>

                {/* Search Bar */}
                <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml: 5 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
                        <FormGroup>
                            <InputLabel id="label-select-date" variant="subtitle1">Start Date</InputLabel>
                            <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
                                <DatePicker
                                    value={startDate}
                                    onChange={(newDate) => setStartDate(newDate)}
                                    renderInput={(params) => <TextField {...params} fullWidth />}
                                    sx={{ marginRight: '16px' }}
                                />
                            </LocalizationProvider>
                        </FormGroup>
                        <FormGroup>
                            <InputLabel id="label-select-date" variant="subtitle1">End Date</InputLabel>
                            <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
                                <DatePicker
                                    value={endDate}
                                    onChange={(newDate) => setEndDate(newDate)}
                                    renderInput={(params) => <TextField {...params} fullWidth />}

                                />
                            </LocalizationProvider>
                        </FormGroup>

                        {/* <DatePicker
                                label="Start Date"
                                value={searchStartDate}
                                onChange={(newDate) => setSearchStartDate(newDate)}
                                inputFormat="dd/MM/yyyy"
                                renderInput={(params) => <TextField {...params} fullWidth />}
                                sx={{ marginRight: '16px' }}
                            />
                            <DatePicker
                                label="End Date"
                                value={searchEndDate}
                                onChange={(newDate) => setSearchEndDate(newDate)}
                                inputFormat="dd/MM/yyyy"
                                renderInput={(params) => <TextField {...params} fullWidth />}
                            /> */}


                    </Box>
                </Box>
                <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml: 5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-start', mt: 3, ml: 1 }}>
                        <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 1 }}>
                            <InputLabel>Items per page</InputLabel>
                            <Select
                                label="Items per page"
                                value={pageSize}
                                onChange={handlePageSizeChange}
                            >
                                <MenuItem value={5}>5</MenuItem>
                                <MenuItem value={10}>10</MenuItem>
                                <MenuItem value={20}>20</MenuItem>
                            </Select>
                        </FormControl>

                    </Box>

                    <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', mr: 4 }}>
                            <TextField
                                label="Search Data"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                variant="outlined"
                            />

                        </Box>
                    </Box>
                </Box>

                {/* <Box>
                    {filteredRows.length > 0 ? (<Typography>Filter Row = {filteredRows.length}</Typography>) : (<Typography>Filter Row = 0</Typography>)}
                </Box><Box>
                    {paginatedRows.length > 0 ? (<Typography>Pagination Row = {paginatedRows.length}</Typography>) : (<Typography>Pagination Row = 0</Typography>)}
                </Box> */}
                <Box p={2}>
                    {/* {loading ? (
                        <LinearProgress /> //ต้องแก้เป็น show loading
                    ) : ( */}
                        <TableContainer component={Paper}>
                            <Table sx={{ minWidth: 700 }} aria-label="customized table">
                                <TableHead>
                                    <TableRow>
                                        <StyledTableCell align="center">#</StyledTableCell>
                                        <StyledTableCell align="left">Order ID</StyledTableCell>
                                        <StyledTableCell align="left">Company name</StyledTableCell>
                                        <StyledTableCell align="left">User name</StyledTableCell>
                                        <StyledTableCell align="left">Date Created</StyledTableCell>
                                        <StyledTableCell align="left">Total (฿)</StyledTableCell>
                                        <StyledTableCell align="center">Total QTY</StyledTableCell>
                                        <StyledTableCell align="center">Status</StyledTableCell>
                                        <StyledTableCell align="center">Action</StyledTableCell>
                                        <StyledTableCell align="center">Detail</StyledTableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {filteredRows.length > 0 ?(
                                        filteredRows.map((row, index) => {
                                            let statusText = "";
                                            let statusColorClass = "";
                                            let buttonColor = "primary";
                                            let color = "";

                                            switch (row.stepId_group) { // ใช้ stepId ในการ map สถานะ
                                                case 10:
                                                    statusText = "Pending";
                                                    buttonColor = "#68939F";
                                                    color = "#A4A4A4";
                                                    break;
                                                case 20:
                                                    statusText = "Received";
                                                    buttonColor = "#68939F";
                                                    color = "#E6B100";
                                                    break;
                                                case 50:
                                                    statusText = "Approved";
                                                    buttonColor = "success";
                                                    color = "success.main";
                                                    break;
                                                case 99:
                                                    statusText = "Cancelled";
                                                    buttonColor = "error";
                                                    color = "error.main";
                                                    break;
                                                default:
                                                    statusText = "Unknown";
                                                    buttonColor = "#68939F";
                                                    color = "#68939F";

                                                //orig
                                                // switch (row.stepId) { // ใช้ stepId ในการ map สถานะ
                                                //     case 10:
                                                //         statusText = "Pending";
                                                //         buttonColor = "#68939F";
                                                //         color = "#A4A4A4";
                                                //         break;
                                                //     case 20:
                                                //         statusText = "Received";
                                                //         buttonColor = "#68939F";
                                                //         color = "#E6B100";
                                                //         break;
                                                //     case 50:
                                                //         statusText = "Approved";
                                                //         buttonColor = "success";
                                                //         color = "success.main";
                                                //         break;
                                                //     case 99:
                                                //         statusText = "Cancelled";
                                                //         buttonColor = "error";
                                                //         color = "error.main";
                                                //         break;
                                                //     default:
                                                //         statusText = "Unknown";
                                                //         buttonColor = "#68939F";
                                                //         color = "#68939F";
                                            }

                                            return (
                                                <StyledTableRow key={index}>
                                                    <StyledTableCell align="center" className={statusColorClass}>
                                                        {index + 1}
                                                    </StyledTableCell>
                                                    <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
                                                    <StyledTableCell align="left">{row.companyName}</StyledTableCell>
                                                    <StyledTableCell align="left">{row.custName}</StyledTableCell>
                                                    <StyledTableCell align="left">{formatDate(row.createdDate)}</StyledTableCell>
                                                    <StyledTableCell align="right">{formatCurrency(row.amount)}</StyledTableCell>
                                                    <StyledTableCell align="right">{row.totalQTY}</StyledTableCell>
                                                    <StyledTableCell align="center">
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
                                                    </StyledTableCell>
                                                    <StyledTableCell align="center">
                                                        {/* {row.stepId === 10 && row.custId === customerId && ( */}
                                                        {row.stepId_group === 10 && row.custId === customerId && (
                                                            <Button
                                                                variant="contained"
                                                                color="primary"
                                                                sx={{
                                                                    width: '135px',
                                                                    height: '40px',
                                                                    font: 'normal normal bold 15px NotoSansThai',
                                                                    backgroundColor: '#68939F'
                                                                }}
                                                                onClick={() => {

                                                                    flagDelete(row.orderNo);

                                                                    console.log("row.custId:", row.custId);

                                                                    console.log("Row data:", row);
                                                                }}
                                                            >
                                                                <CloseIcon
                                                                    sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
                                                                />
                                                                Cancel
                                                            </Button>
                                                        )}
                                                        {/* {row.stepId === 99 && row.custId === customerId && ( */}
                                                        {row.stepId_group === 99 && row.custId === customerId && (
                                                            <Button
                                                                variant="contained"
                                                                color="primary"
                                                                sx={{
                                                                    width: '135px',
                                                                    height: '40px',
                                                                    font: 'normal normal bold 15px NotoSansThai',
                                                                    backgroundColor: '#68939F'
                                                                }}
                                                                onClick={() => {
                                                                    handleReOrder(row.orderNo);
                                                                    console.log("Reorder:", row.orderNo);
                                                                }}
                                                            >
                                                                <AutorenewIcon
                                                                    sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
                                                                />
                                                                Reorder
                                                            </Button>
                                                        )}
                                                    </StyledTableCell>
                                                    <StyledTableCell align="center">
                                                        <Button
                                                            variant="contained"
                                                            color="warning"
                                                            sx={{
                                                                width: '10',
                                                                height: '40px',
                                                            }}
                                                            href={`history/${row.orderNo}`}
                                                        >
                                                            <FilePresentIcon />
                                                        </Button>
                                                    </StyledTableCell>
                                                </StyledTableRow>
                                            );
                                        })
                                    ) : (
                                        <Alert key="warning" variant="warning" className="text-center">
                                            Order Not Found.
                                        </Alert>
                                    )}

                                </TableBody>
                            </Table>
                        </TableContainer>
                    {/* )} */}
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1, ml: 5 }}>

                    <Pagination
                        count={totalPages}
                        page={pageNo + 1}
                        onChange={handlePageChange}
                        color="primary"
                        sx={{ mr: 3 }}
                    />
                </Box>


                <Box p={3} align="center">
                    <Button variant="contained"
                        color="primary"
                        sx={{
                            font: 'normal normal bold 14px NotoSansThai',
                            width: '490px',
                            height: '38px',
                            mb: 1,
                        }} href="/main">New Order</Button>
                </Box>
            </Grid>
        </Grid>
    );
};

export default HistoryPage;
