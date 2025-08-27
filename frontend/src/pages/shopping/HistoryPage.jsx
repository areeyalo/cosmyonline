import React, { useEffect, useState } from "react";
import {
    Box,
    Divider,
    Grid,
    Pagination,
    Typography,
    FormGroup,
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
    Tooltip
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
import AttachFileIcon from '@mui/icons-material/AttachFile';
import DiscountIcon from '@mui/icons-material/Discount';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import OrderHistoryService from "../../services/OrderHistoryService";
import CloseIcon from '@mui/icons-material/Close';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import DateRangeIcon from '@mui/icons-material/DateRange';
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
import moment from 'moment';
import authendService from "../../services/AuthenService";
import TokenService from "../../services/TokenService";
import AlertService from "../../services/AlertService";
import PrintReportService from "../../services/PrintReportService";

const HistoryPage = () => {
    const [filter, setFilter] = useState('All');
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const customerId = localStorage.getItem("id");

    const companyId = localStorage.getItem("companyId")
    const role = localStorage.getItem("role")
    const [profile, setProfile] = useState([]);
    const [addressData, setAddressData] = useState("");
    const [parentCompanyId, setParentCompanyId] = useState("");
    const [displayContract, setDisplayContract] = useState("none");
    const [pageNo, setPageNo] = useState(0);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");
    const [pageSize, setPageSize] = useState(20);

    const [progress, setProgress] = useState({});


    const [filterId_group, setFilterId_group] = useState("");

    let today = new Date();
    let oneMonthAgo = new Date();
    oneMonthAgo.setMonth(today.getMonth() - 1);
    const [startDate, setStartDate] = useState(oneMonthAgo);
    const [endDate, setEndDate] = useState(today);

    const cartQuantity = useSelector((state) => state.cart.quantity);
    const dispatch = useDispatch();

    const accessToken = TokenService.getAccessToken();

    const [stepIdGroupMap, setStepIdGroupMap] = useState({});

    useEffect(() => {
        const fetchStepIdGroups = async () => {
            try {
                const data = await OrderHistoryService.getStepIdGroup();

                const newStepIdGroupMap = data.reduce((acc, item) => {
                    if (item.show_stepId_group === 1) {  // ถ้าต้องการแสดง
                        acc[item.stepId_group_name] = item.stepId_group;
                    }
                    return acc;
                }, {});

                setStepIdGroupMap(newStepIdGroupMap);
            } catch (error) {
                console.error("Failed to fetch step ID groups", error);
            }
        };

        fetchStepIdGroups();
    }, []);

    const handleFilterChange = (status) => {
        setFilter(status);
        setPageNo(0);
        const newFilterIdGroup = stepIdGroupMap[status] || "";
        setFilterId_group(newFilterIdGroup);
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
        setPageNo(0);
    };

    const totalPages = Math.ceil(total / pageSize);

    useEffect(() => {
        //check session
        // authendService.checkSession(accessToken);
        fetchData2();
        fetchData(pageNo, pageSize, search, startDate, endDate, filterId_group);
    }, []);

    useEffect(() => {
        fetchData(pageNo, pageSize, search, startDate, endDate, filterId_group);
        fetchData2();
    }, [pageNo, pageSize, search, startDate, endDate, filterId_group]);


    const fetchData2 = async () => {
        try {
            const response = await ProfileService.getProfileByCustomerId(customerId);
            if (response) {
                setProfile(response.data);
                setAddressData(response.data.shippingAddress);

                let parentCompanyId = response.data.company.parentCompany == null ? "" : response.data.company.parentCompany;
                setParentCompanyId(parentCompanyId);
                setDisplayContract(parentCompanyId == '' ? "initial" : "none");
                //let companyId = parentCompanyId == null ? response.data.companyId : parentCompanyId;
                assignProgressData(response.data.companyId);
            } else {

            }
        } catch (error) {

        } finally {
            setLoading(false);
        }
    };

    const assignProgressData = async (companyId) => {
        let progress = await ProfileService.getProgressData(companyId).catch((error) => {
            console.log(error);
        })
        if (progress != null) setProgress(progress.data);
    }

    const fetchData = async (pageNo, pageSize, search, startDate, endDate, filterId_group) => {

        if (!customerId || !companyId) {
            return;
        }

        try {
            let response = await OrderHistoryService.findByCustomerId(pageNo, pageSize, search, customerId, companyId, moment(startDate).format('YYYY-MM-DD'), moment(endDate).format('YYYY-MM-DD'), filterId_group).catch((err) => {

                console.log(err);
            });

            setRows(response?.orderHistoryList || []);
            setTotal(response?.total || 0);


        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    const flagDelete = async (orderNo) => {
        try {
            const result = await Swal.fire({
                title: "Do you want to cancel order?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#d33",
                cancelButtonColor: "#3085d6",
                confirmButtonText: "OK",
            });

            if (result.isConfirmed) {
                dispatch(showLoading());
                const response = await OrderService.flagDelete(orderNo, customerId);

                if (response.status === 200) {
                    AlertService.showMessageSuccessAndRedirect("Order has been canceled.", "/history");
                } else {
                    Swal.fire("Error", "Failed to cancel the order. Please try again.", "error");
                }

                dispatch(unLoading());
            }
        } catch (error) {
            AlertService.showMessageErrorAndRedirect(error, "/history");
            console.error(`Error flagging order ${orderNo} for deletion:`, error);
            dispatch(unLoading());
        }
    };



    const formattedStartDate = startDate ? moment(startDate).format('YYYY-MM-DD') : null;
    const formattedEndDate = endDate ? moment(endDate).format('YYYY-MM-DD') : null;

    if (formattedStartDate && formattedEndDate) {
        const startDate = new Date(formattedStartDate);
        const endDate = new Date(formattedEndDate);

        if (startDate > endDate) {
            Swal.fire({
                title: "Warning!",
                text: "Order Date from must not be greater than Order Date to!",
                icon: "error"
            });

        }
    }

    const filteredRows = rows.filter(row => {
        const stepId = stepIdGroupMap[filter]; // ดึงค่าที่แมปไว้
        const matchesFilter = filter === 'All' || row.stepId_group === stepId;


        const matchesStartDate = moment(row.orderDate).format('YYYY-MM-DD') >= moment(startDate).format('YYYY-MM-DD');
        const matchesEndDate = moment(row.orderDate).format('YYYY-MM-DD') <= moment(endDate).format('YYYY-MM-DD');
        const matchesSearchData = search.trim() === '' ||
            row.orderNo?.toLowerCase().includes(search.trim().toLowerCase()) ||
            row.companyName?.toLowerCase().includes(search.trim().toLowerCase()) ||
            row.custName?.toLowerCase().includes(search.trim().toLowerCase());
        if (matchesFilter && matchesStartDate && matchesEndDate && matchesSearchData) {
            return rows;
        } else return null;

    });

    //ดั้งเดิม
    // const formatCurrency = (amount) => {
    //     return Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    // };

    const formatCurrency = (amount) => {
        return Math.round(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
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
                text: "Do you confirm cart!",
                confirmButtonText: "OK",
            }).then((result) => {
                if (result.isConfirmed) {
                }
            });
        } else {
            try {
                const result = await Swal.fire({
                    icon: "warning",
                    title: "Do you want to Re-Order?",
                    showCancelButton: true,
                    cancelButtonColor: "#d33",
                    confirmButtonColor: "#3085d6",
                    confirmButtonText: "Confirm"
                });
                if (result.isConfirmed) {
                    dispatch(showLoading());
                    let oldOrder;
                    dispatch(showLoading());
                    await OrderService.getOrderReorder(orderNo).then(async (res) => {
                        oldOrder = res.data;
                        await CartsService.reOrder(customerId, oldOrder).then((response) => {
                            dispatch(unLoading());

                            if (response != null) {
                                AlertService.showMessageSuccessAndRedirect("Reorder Successfully", "/shoppingcart");
                            } else {
                                Swal.fire("Error", "Failed to Reorder . Please try again.", "error");
                            }

                            dispatch(unLoading());
                        })
                    })
                }
            } catch (error) {
                AlertService.showMessageErrorAndRedirect(error, "/history");
                console.error(`Error Re-Order :`, error);
                dispatch(unLoading());
            }
        }
    }

    const formatDateTime = (dateString) => {
        const date = new Date(dateString);

        const formattedDate = date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });

        const formattedTime = date.toLocaleTimeString('th-TH', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
        });

        return {
            formattedDate,
            formattedTime: `${formattedTime} `,
        };
    };

  const handleDownloadQuotationReport = async (orderno) => {
    dispatch(showLoading());
    try {
      const response = await PrintReportService.downloadQuotationReport(orderno);
      const url = window.URL.createObjectURL(new Blob([response.data], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `QuotationReport_${orderno}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Download failed:", error);
      alert("ไม่สามารถดาวน์โหลดเอกสารได้");
    }
    dispatch(unLoading());
  };
  const handleDownloadQuotationReportNoItem = async (orderno) => {
    dispatch(showLoading());
    try {
      const response = await PrintReportService.downloadQuotationReportNoItem(orderno);
      const url = window.URL.createObjectURL(new Blob([response.data], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `QuotationReport_${orderno}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Download failed:", error);
      alert("ไม่สามารถดาวน์โหลดเอกสารได้");
    }
    dispatch(unLoading());
  };

    return (
        <Grid container lg={12} sx={{ minHeight: "100vh" }}>
            <Grid item lg={2} xs={10} sm={9} md={8.5} mt={5} p={1} sx={{ display: 'flex', justifyContent: 'center' }}>
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
                    {profile && (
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
                                    margin: '0 auto',
                                    objectFit: 'cover',
                                }}
                                component="img"
                                image="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
                            />
                            <CardContent sx={{ my: 1 }}>
                                <Box sx={{ display: displayContract }}>
                                    <Typography sx={{ fontWeight: "700", color: "primary.main", padding: "5px", alignItems: "center", display: "flex", flexWrap: "wrap" }}><DateRangeIcon sx={{ paddingRight: "5px", fontSize: "20px" }} /> Contract Period{parentCompanyId}</Typography>
                                    <Typography sx={{ color: "secondary.main", background: "#ededed", borderRadius: "18px", padding: "3px", textAlign: "center" }}>{progress.contractStart == null ? "" : progress.contractStart} - {progress.contractEnd == null ? "" : progress.contractEnd}</Typography>
                                </Box>
                                <Box sx={{ display: displayContract }}>
                                    <Typography sx={{ fontWeight: "700", color: "primary.main", padding: "5px", alignItems: "center", display: "flex", flexWrap: "wrap", color: "red", marginTop: "12px" }} ><DiscountIcon sx={{ paddingRight: "5px", fontSize: "20px" }} /> Discount {progress.currentDiscountrate == null ? 0 : progress.currentDiscountrate}%</Typography>

                                    <Typography sx={{ fontWeight: "700", color: "primary.main", padding: "5px", alignItems: "center", display: "flex", flexWrap: "wrap" }} ><CardGiftcardIcon sx={{ paddingRight: "5px", fontSize: "20px" }} /> Total Qty</Typography>
                                    <Typography sx={{ color: "orange", fontWeight: "700", borderRadius: "18px", padding: "3px", textAlign: "center" }}>{progress.currentQty == null ? 0 : progress.currentQty} / {progress.totalQty == null ? 0 : progress.totalQty}</Typography>

                                    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                        <Box sx={{ my: 1, width: '100%', position: 'relative' }}>
                                            <LinearProgress
                                                variant="determinate"
                                                value={progress.currentDiscountpercent == null ? 0 : progress.currentDiscountpercent}
                                                sx={{ height: '30px', borderRadius: 50 }}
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
                                                <Typography variant="body2" sx={{ color: 'white', font: 'normal normal bold 16px NotoSansThai' }} >{`${progress.currentDiscountpercent == null ? 0 : progress.currentDiscountpercent}%`}</Typography>

                                            </Box>

                                        </Box>

                                    </Box>

                                </Box>
                                <br></br>
                                <hr></hr>
                                <Box sx={{ my: 2 }}>
                                    <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{`${profile.custName}`} {`${profile.custSurname}`} </Typography>
                                </Box>
                                <Box sx={{ my: 1 }}>
                                    <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{addressData.shipAddress} {addressData.shipDistrict} {addressData.shipProvince} {addressData.shipPostcode}</Typography>
                                </Box>
                                <Box sx={{ my: 1 }}>
                                    <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{addressData.shipPhone}</Typography>
                                </Box>
                            </CardContent>
                        </Box>
                    )}
                </Box>
            </Grid>
            <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />

            <Grid item lg={9.7} xs={12} sm={12} md={12} >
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
                                        justifyContent: "center",
                                        alignItems: "center",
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
                                            When the order is in the   <Box component="span" sx={{ color: "#e08b0cff", fontWeight: "bold" }}>
                                            "Pending"
                                            </Box> stage, you must click the   <Box component="span" sx={{ color: "#f60d09ff", fontWeight: "bold" }}>
                                            "Cancel"
                                            </Box> button.
                                            <br></br>
                                            <br></br>
                                            2.The order status will change to <Box component="span" sx={{ color: "#f60d09ff", fontWeight: "bold" }}>
                                            "Cancelled"
                                            </Box> and there will be a <Box component="span" sx={{ color: "#3C8473", fontWeight: "bold" }}>
                                            "Reorder"
                                            </Box> button.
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
                                    key="All"
                                    variant={filter === 'All' ? 'contained' : 'text'}
                                    sx={{ font: 'normal normal bold 14px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 1 }}
                                    onClick={() => handleFilterChange('All')}
                                >
                                    All
                                </Button>

                                {Object.keys(stepIdGroupMap).map((status) => (
                                    <Button
                                        key={status}
                                        variant={filter === status ? 'contained' : 'text'}
                                        sx={{ font: 'normal normal bold 14px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 1 }}
                                        onClick={() => handleFilterChange(status)}
                                    >
                                        {status}
                                    </Button>
                                ))}

                            </Box>
                        </Box>
                    </Grid>
                </Grid>

                <Grid item lg={4} wrap="nowrap">
                </Grid>

                {/* ขยับ search box ให้อยู่บรรทัดเดียวกับ order date และขยับ total order ให้เท่ากับบรรทัด items per page */}
                <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml: 5 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
                        <FormGroup>
                            <InputLabel id="label-select-date" variant="subtitle1">Order Date from</InputLabel>
                            <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
                                <DatePicker
                                    value={startDate}
                                    onChange={(newDate) => setStartDate(newDate)}
                                    renderInput={(params) => <TextField {...params} fullWidth />}
                                    maxDate={endDate || undefined}
                                    sx={{ marginRight: '16px' }}
                                />
                            </LocalizationProvider>
                        </FormGroup>
                        <FormGroup>
                            <InputLabel id="label-select-date" variant="subtitle1">To</InputLabel>
                            <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
                                <DatePicker
                                    value={endDate}
                                    onChange={(newDate) => setEndDate(newDate)}
                                    renderInput={(params) => <TextField {...params} fullWidth />}
                                    minDate={startDate || undefined}
                                />
                            </LocalizationProvider>
                        </FormGroup>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', mr: 4, mt: 2.75 }}>
                        <TextField
                            label="Search Data"
                            value={search}
                            onChange={(e) => handleSearch(e.target.value)}
                            variant="outlined"
                        />
                    </Box>
                </Box>
                <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml: 5 }}>
                        <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 1 }}>
                            <InputLabel >Items per page</InputLabel>
                            <Select
                                label="Items per page"
                                value={pageSize}
                                onChange={handlePageSizeChange}
                            >
                                <MenuItem value={20}>20</MenuItem>
                                <MenuItem value={50}>50</MenuItem>
                                <MenuItem value={100}>100</MenuItem>
                            </Select>
                        </FormControl>

                    <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', mt: 1.75 }}>
                        <Typography sx={{
                            color: "#003F51",
                            font: "bold 18px NotoSansThai",
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                            alignItems: 'center',
                            mr: 6
                        }}>
                            Total order : {total}
                            <br></br>
                            <br></br>

                        </Typography>
                    </Box>
                </Box>



                <Box p={2}>
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 700 }} aria-label="customized table">
                            <TableHead>
                                <TableRow>
                                    <StyledTableCell align="center">#</StyledTableCell>
                                    <StyledTableCell align="left">Order No</StyledTableCell>
                                    <StyledTableCell align="left">Company name</StyledTableCell>
                                    <StyledTableCell align="left">Cust Name</StyledTableCell>
                                    <StyledTableCell align="center">Order Date</StyledTableCell>
                                    <StyledTableCell align="center">Total QTY</StyledTableCell>
                                    <StyledTableCell align="center">Total (฿)</StyledTableCell>
                                    <StyledTableCell align="center">Status</StyledTableCell>
                                    <StyledTableCell align="center">Action</StyledTableCell>
                                    {role == process.env.REACT_APP_ROLE_MODERATOR && ( 
                                    <StyledTableCell align="center">Detail / Quotation</StyledTableCell>
                                    )}
                                    {role != process.env.REACT_APP_ROLE_MODERATOR && ( 
                                    <StyledTableCell align="center">Detail</StyledTableCell>
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredRows.length > 0 ? (
                                    filteredRows.map((row, index) => {
                                        // let statusText = "";
                                        let statusColorClass = "";
                                        // let buttonColor = "primary";
                                        //let color = "";
                                        const { formattedDate, formattedTime } = formatDateTime(row.orderDate);

                                        const statusColors = {
                                            10: "#A4A4A4", // Pending (เทา)
                                            20: "#E6B100", // Received (เหลือง)
                                            22: "#E6B100", // Confirm Order (เหลือง)
                                            24: "#E6B100", // Calculate Order (เหลือง)
                                            30: "#E6B100", // Create Billing (เหลือง)
                                            50: "success.main", // Approved (เขียว)
                                            99: "error.main", // Cancelled (แดง)
                                        };
                                        const color = statusColors[row.stepId_group] || "#68939F"; // ถ้าไม่มีค่าใช้ฟ้า

                                        return (
                                            <StyledTableRow key={index}>
                                                <StyledTableCell align="center" className={statusColorClass}>
                                                    {/*{index + 1}*/}
                                                    {(pageNo * pageSize) + (index + 1)}
                                                </StyledTableCell>
                                                <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
                                                <StyledTableCell align="center">{row.companyName}</StyledTableCell>
                                                <StyledTableCell align="center">{row.custName}</StyledTableCell>
                                                <StyledTableCell align="center">{formattedDate}<br></br>{formattedTime}</StyledTableCell>
                                                <StyledTableCell align="right">{row.totalQTY?.toLocaleString()}</StyledTableCell>
                                                <StyledTableCell align="right">{formatCurrency(row.amount)}</StyledTableCell>

                                                <StyledTableCell align="center">
                                                    <Box
                                                        sx={{
                                                            bgcolor: color,
                                                            color: 'secondary.contrastText',
                                                            px: 2,
                                                            py: 1,
                                                            display: 'flex',
                                                            justifyContent: 'center',
                                                            alignItems: 'center',
                                                            borderRadius: 50,
                                                            width: 'auto'
                                                        }}
                                                    >
                                                        {row.stepId_group_name || "Unknown"}
                                                    </Box>
                                                </StyledTableCell>
                                                <StyledTableCell align="center">
                                                    {row.stepId_group === 10 && row.custId === customerId && (
                                                        <Tooltip title="Cancel Order">
                                                            <Box
                                                                onClick={() => flagDelete(row.orderNo)}
                                                                sx={{
                                                                    bgcolor: 'error.main',
                                                                    color: 'white',
                                                                    px: 2,
                                                                    py: 1,
                                                                    cursor: 'pointer',
                                                                    display: 'flex',
                                                                    justifyContent: 'center',
                                                                    alignItems: 'center',
                                                                    borderRadius: 50,
                                                                    width: 'auto',
                                                                    fontWeight: 'bold',
                                                                    fontFamily: 'NotoSansThai',
                                                                    '&:hover': {
                                                                        bgcolor: 'error.dark',
                                                                    },
                                                                }}
                                                            > <CloseIcon
                                                                    sx={{ color: "white", fontSize: "20px"}}
                                                                />
                                                                Cancel
                                                            </Box>
                                                        </Tooltip>
                                                    )}
                                                    {row.stepId_group === 99 && row.custId === customerId && (
                                                        <Tooltip title="Re-Order">
                                                            <Box
                                                                onClick={() => { handleReOrder(row.orderNo) }}
                                                                sx={{
                                                                    color: 'secondary.contrastText',
                                                                    backgroundColor: '#3C8473',
                                                                    px: 2,
                                                                    py: 1,
                                                                    cursor: 'pointer',
                                                                    display: 'flex',
                                                                    justifyContent: 'center',
                                                                    alignItems: 'center',
                                                                    borderRadius: 50,
                                                                    width: 'auto',
                                                                    fontWeight: 'bold',
                                                                    fontFamily: 'NotoSansThai',
                                                                    '&:hover': {
                                                                        bgcolor: '#1d3e36ff',
                                                                    },
                                                                }}
                                                            >
                                                                <AutorenewIcon
                                                                    sx={{ color: "white", fontSize: "20px"}}
                                                                />
                                                                Reorder
                                                            </Box>
                                                        </Tooltip>
                                                    )}
                                                </StyledTableCell>
                                                <StyledTableCell align="center">
                                                    {row.stepId_group === 50 ? (
                                                        <Box display="flex" gap={1} justifyContent="center">
                                                            <Tooltip title="Order Detail">
                                                                <Box
                                                                    onClick={() => {
                                                                        window.location.href = `history/${row.orderNo}`;
                                                                    }}
                                                                    sx={{
                                                                        color: 'secondary.contrastText',
                                                                        backgroundColor: '#A4BFC6',
                                                                        px: 2,
                                                                        py: 1,
                                                                        cursor: 'pointer',
                                                                        display: 'flex',
                                                                        justifyContent: 'center',
                                                                        alignItems: 'center',
                                                                        borderRadius: 50,
                                                                        width: '20px',
                                                                        fontWeight: 'bold',
                                                                        fontFamily: 'NotoSansThai',
                                                                        '&:hover': {
                                                                            bgcolor: '#455559ff',
                                                                        },
                                                                    }}
                                                                >
                                                                    <InsertDriveFileIcon
                                                                        sx={{ color: "white", fontSize: "20px"}}
                                                                    />
                                                                </Box>
                                                            </Tooltip>
                                                            {role == process.env.REACT_APP_ROLE_MODERATOR && (
                                                            <Tooltip title="Quotation">
                                                                <Box
                                                                    onClick={() => {
                                                                        if (row.stockShortage == 1) {
                                                                            handleDownloadQuotationReportNoItem(row.orderNo);
                                                                        }else if (row.stockShortage == 0){
                                                                            handleDownloadQuotationReport(row.orderNo);
                                                                        } else {
                                                                            AlertService.showMessageError("ไม่สามารถดาวน์โหลดเอกสารได้ เนื่องจากยังไม่ได้รับการอนุมัติ ");
                                                                        }
                                                                    }}
                                                                    sx={{
                                                                        color: 'secondary.contrastText',
                                                                        backgroundColor: '#9F7768',
                                                                        px: 2,
                                                                        py: 1,
                                                                        cursor: 'pointer',
                                                                        display: 'flex',
                                                                        justifyContent: 'center',
                                                                        alignItems: 'center',
                                                                        borderRadius: 50,
                                                                        width: '20px',
                                                                        fontWeight: 'bold',
                                                                        fontFamily: 'NotoSansThai',
                                                                        '&:hover': {
                                                                            bgcolor: '#664c42ff',
                                                                        },
                                                                    }}
                                                                >
                                                                    <AttachFileIcon
                                                                        sx={{ color: "white", fontSize: "20px"}}
                                                                    />
                                                                </Box>
                                                            </Tooltip>
                                                            )}
                                                        </Box>
                                                    ) : (
                                                        <Tooltip title="Order Detail">
                                                            <Box
                                                                onClick={() => {
                                                                    window.location.href = `history/${row.orderNo}`;
                                                                }}
                                                                sx={{
                                                                    color: 'secondary.contrastText',
                                                                    backgroundColor: '#A4BFC6',
                                                                    px: 2,
                                                                    py: 1,
                                                                    cursor: 'pointer',
                                                                    display: 'flex',
                                                                    justifyContent: 'center',
                                                                    alignItems: 'center',
                                                                    borderRadius: 50,
                                                                    width: '20px',
                                                                    fontWeight: 'bold',
                                                                    fontFamily: 'NotoSansThai',
                                                                    '&:hover': {
                                                                        bgcolor: '#455559ff',
                                                                    },
                                                                    margin: '0 auto', 
                                                                }}
                                                            >
                                                                <InsertDriveFileIcon
                                                                    sx={{ color: "white", fontSize: "20px"}}
                                                                />
                                                            </Box>
                                                        </Tooltip>
                                                    )}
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
