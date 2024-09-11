// // // // // //ปฏิทินภาษาไทย
// // // // // import React, { useEffect, useState } from "react";
// // // // // import {
// // // // //     Box,
// // // // //     Breadcrumbs,
// // // // //     Container,
// // // // //     Divider,
// // // // //     Grid,
// // // // //     Pagination,
// // // // //     PaginationItem,
// // // // //     Typography,
// // // // //     Card,
// // // // //     CardActionArea,
// // // // //     CardContent,
// // // // //     CardMedia,
// // // // //     Button,
// // // // //     Alert,
// // // // //     TextField,
// // // // //     LinearProgress,
// // // // //     MenuItem,
// // // // //     Select,
// // // // //     InputLabel,
// // // // //     FormControl
// // // // // } from "@mui/material";
// // // // // import { styled } from '@mui/material/styles';
// // // // // import Table from '@mui/material/Table';
// // // // // import TableBody from '@mui/material/TableBody';
// // // // // import TableCell, { tableCellClasses } from '@mui/material/TableCell';
// // // // // import TableContainer from '@mui/material/TableContainer';
// // // // // import TableHead from '@mui/material/TableHead';
// // // // // import TableRow from '@mui/material/TableRow';
// // // // // import Paper from '@mui/material/Paper';
// // // // // import FilePresentIcon from '@mui/icons-material/FilePresent';
// // // // // import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
// // // // // import DiscountIcon from '@mui/icons-material/Discount';

// // // // // import OrderHistoryService from "../../services/OrderHistoryService";
// // // // // import CloseIcon from '@mui/icons-material/Close';
// // // // // import AutorenewIcon from '@mui/icons-material/Autorenew';
// // // // // import OrderComplete from "../../components/StatusOrder/OrderComplete";
// // // // // import OrderService from "../../services/OrderSerivce";
// // // // // import ProfileService from "../../services/ProfileService";
// // // // // import Swal from "sweetalert2";


// // // // // const HistoryPage = () => {
// // // // //     const [filter, setFilter] = useState('All');
// // // // //     const [rows, setRows] = useState([]);
// // // // //     const [loading, setLoading] = useState(true);
// // // // //     //const customerId = "2";
// // // // //     const customerId = localStorage.getItem("id");
// // // // //     console.log("customerId:", customerId);

// // // // //     const [profile, setProfile] = useState([]);

// // // // //     const [pageNo, setPageNo] = useState(1);
// // // // //     // const pageSize = 10;
// // // // //     const [totalCount, setTotalCount] = useState(0);

// // // // //     // const [pages, setPages] = useState(1);
// // // // //     const [pageSize, setPageSize] = useState(5);
// // // // //     // const[currentPage, setCurrentPage] = useState(1);

// // // // //     //const [searchDate, setSearchDate] = useState('');
// // // // //     const [searchStartDate, setSearchStartDate] = useState('');
// // // // //     const [searchEndDate, setSearchEndDate] = useState('');
// // // // //     const [searchOrderNo, setSearchOrderNo] = useState('');

// // // // //     const handleFilterChange = (status) => {
// // // // //         setFilter(status);
// // // // //         setPageNo(1); // รีเซ็ตหน้าเป็นหน้าแรกเมื่อเปลี่ยนฟิลเตอร์
// // // // //     };

// // // // //     const handlePageChange = (event, value) => {
// // // // //         setPageNo(value);
// // // // //     }

// // // // //     const handlePageSizeChange = (event) => {
// // // // //         setPageSize(event.target.value);
// // // // //         setPageNo(1);
// // // // //     }

// // // // //     useEffect(() => {
// // // // //         console.log("Customer ID2:", customerId); // ตรวจสอบค่าของ customerId
// // // // //         fetchData2();
// // // // //     }, [customerId]);

// // // // //     const fetchData2 = async () => {
// // // // //         try {
// // // // //             const response = await ProfileService.getProfileByCustomerId(customerId);
// // // // //             if (response) {
// // // // //                 console.log("Fetched Profile Data:", response); // ดูข้อมูลที่ได้จาก API
// // // // //                 setProfile(response.data); // ตั้งค่า Profile
// // // // //                 // console.log("profile data:", profile);
// // // // //             } else {
// // // // //                 console.log("No profile data found for customerId:", customerId);
// // // // //             }
// // // // //         } catch (error) {
// // // // //             console.error("Error fetching profile data:", error);
// // // // //         } finally {
// // // // //             setLoading(false);
// // // // //         }
// // // // //     };

// // // // //     const fetchData = async () => {
// // // // //         try {
// // // // //             const response = await OrderHistoryService.findByCustomerId(customerId);
// // // // //             console.log("Fetched data:", response); // เพิ่มการ log ข้อมูลที่ได้
// // // // //             setRows(response);
// // // // //             setTotalCount(response.length);
// // // // //         } catch (error) {
// // // // //             console.error("Error fetching data:", error);
// // // // //         } finally {
// // // // //             setLoading(false);
// // // // //         }
// // // // //     };

// // // // //     useEffect(() => {
// // // // //         console.log("Customer ID1:", customerId); // ตรวจสอบค่าของ customerId
// // // // //         fetchData();
// // // // //     }, [customerId, filter, pageNo, pageSize]);

// // // // //     const flagDelete = async (orderNo) => {
// // // // //         try {
// // // // //             const result = await Swal.fire({
// // // // //                 title: "Are you sure?",
// // // // //                 text: "You won't be able to revert this!",
// // // // //                 icon: "warning",
// // // // //                 showCancelButton: true,
// // // // //                 confirmButtonColor: "#3085d6",
// // // // //                 cancelButtonColor: "#d33",
// // // // //                 confirmButtonText: "Yes, delete it!",
// // // // //             });

// // // // //             if (result.isConfirmed) {
// // // // //                 const response = await OrderService.flagDelete(orderNo);
// // // // //                 console.log(`response:`, response);

// // // // //                 if (response.status === 200) {
// // // // //                     Swal.fire("Deleted!", "Your order has been canceled.", "success");
// // // // //                     // Refresh data or update state here
// // // // //                     fetchData();
// // // // //                 } else {
// // // // //                     Swal.fire("Error", "Failed to cancel the order. Please try again.", "error");
// // // // //                 }
// // // // //                 //return response;

// // // // //             }
// // // // //         } catch (error) {
// // // // //             Swal.fire("Error", "An error occurred while canceling the order.", "error");
// // // // //             console.error(`Error flagging order ${orderNo} for deletion:`, error);
// // // // //         }
// // // // //     };

// // // // //     const pharse = [
// // // // //         { id: '1', point: 20000, disCount: 40, pointStat: 1, setPoint: 1 },
// // // // //         { id: '2', point: 25000, disCount: 50, pointStat: 20000, setPoint: 1 },
// // // // //         { id: '3', point: 20000, disCount: 40, pointStat: 1, setPoint: 2 },
// // // // //         { id: '4', point: 25000, disCount: 50, pointStat: 20000, setPoint: 2 },
// // // // //     ];
// // // // //     const value = 20001;

// // // // //     const getSortPointStat = (pharse, value) => {
// // // // //         const items = pharse
// // // // //             .filter(item => item.pointStat < value)
// // // // //             .sort((a, b) => b.pointStat - a.pointStat);

// // // // //         return items.length > 0 ? items[0] : null;
// // // // //     };

// // // // //     const item = getSortPointStat(pharse, value);
// // // // //     const totPoint = item.point;
// // // // //     const totDisCount = item.disCount;

// // // // //     const valuePoint = parseInt(value, 10);
// // // // //     const valueMaxPoint = parseInt(totPoint, 10);

// // // // //     let percenPoint = 0;

// // // // //     if (valueMaxPoint !== 0) {
// // // // //         percenPoint = (valuePoint / valueMaxPoint) * 100;
// // // // //     } if (valuePoint > valueMaxPoint) {
// // // // //         percenPoint = 100;
// // // // //     }
// // // // //     const percentagePoint = percenPoint;

// // // // //     if (searchStartDate && searchEndDate) {
// // // // //         const startDate = new Date(searchStartDate);
// // // // //         const endDate = new Date(searchEndDate);

// // // // //         if (startDate > endDate) {
// // // // //             alert("Start date must not be greater than End date.");
// // // // //             //return []; 
// // // // //         }
// // // // //     }

// // // // //     const filteredRows = rows.filter(row => {
// // // // //         const matchesFilter = filter === 'All' ||
// // // // //             (filter === 'Pending' && row.stepId === 10) ||
// // // // //             (filter === 'Received' && row.stepId === 20) ||
// // // // //             (filter === 'Approved' && row.stepId === 50) ||
// // // // //             (filter === 'Canceled' && row.stepId === 99);

// // // // //         const orderDate = new Date(row.createdDate.split(' ')[0]);
// // // // //         const matchesStartDate = searchStartDate === '' || orderDate >= new Date(searchStartDate);
// // // // //         const matchesEndDate = searchEndDate === '' || orderDate <= new Date(searchEndDate);
// // // // //         const matchesOrderNo = searchOrderNo === '' || row.orderNo.includes(searchOrderNo);

// // // // //         return matchesFilter && matchesStartDate && matchesEndDate && matchesOrderNo;
// // // // //     });

// // // // //     const paginatedRows = filteredRows.slice((pageNo - 1) * pageSize, pageNo * pageSize);

// // // // //     console.log("Rows data:", rows);

// // // // //     const formatDate = (dateString) => {
// // // // //         const [year, month, day] = dateString.split(' ')[0].split('-');
// // // // //         const time = dateString.split(' ')[1];
// // // // //         return `${day}-${month}-${year} ${time}`;
// // // // //     };

// // // // //     // ฟังก์ชันสำหรับจัดรูปแบบจำนวนเงิน
// // // // //     const formatCurrency = (amount) => {
// // // // //         return Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
// // // // //     };

// // // // //     const StyledTableCell = styled(TableCell)(({ theme }) => ({
// // // // //         [`&.${tableCellClasses.head}`]: {
// // // // //             backgroundColor: '#68939F',
// // // // //             color: theme.palette.common.white,
// // // // //             font: 'normal normal bold 18px NotoSansThai'
// // // // //         },
// // // // //         [`&.${tableCellClasses.body}`]: {
// // // // //             font: 'normal normal bold 16px NotoSansThai',
// // // // //             color: '#254151'
// // // // //         },
// // // // //     }));

// // // // //     const StyledTableRow = styled(TableRow)(({ theme }) => ({
// // // // //         '&:nth-of-type(odd)': {
// // // // //         },
// // // // //         '&:last-child td, &:last-child th': {
// // // // //             border: 0,
// // // // //         },
// // // // //     }));

// // // // //     return (
// // // // //         <Grid container lg={12} sx={{ minHeight: "100vh" }}>
// // // // //             <Grid item lg={2} mt={5} p={1}>
// // // // //                 <Box sx={{ display: "flex", margin: "auto", flexDirection: "column" }}>
// // // // //                     {profile && ( // Check if profile is not null before rendering
// // // // //                         <Box sx={{ position: 'relative' }}>
// // // // //                             <CardMedia
// // // // //                                 sx={{
// // // // //                                     width: '100%',
// // // // //                                     maxWidth: 200,
// // // // //                                     maxHeight: 200,
// // // // //                                     height: 'auto',


// // // // //                                     border: '11px solid #003F51',
// // // // //                                     opacity: 1,
// // // // //                                     borderRadius: 50,
// // // // //                                     display: 'flex',
// // // // //                                     alignItems: 'center',
// // // // //                                     justifyContent: 'center',
// // // // //                                     margin: '0 auto', // Center the image horizontally
// // // // //                                 }}
// // // // //                                 component="img"
// // // // //                                 image="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
// // // // //                             />
// // // // //                             <CardContent sx={{ my: 1 }}>
// // // // //                                 <Box sx={{ my: 1 }}>
// // // // //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} ><CardGiftcardIcon /> {value} / {totPoint}</Typography>
// // // // //                                     <Typography sx={{ color: 'red', font: 'normal normal bold 18px NotoSansThai' }} ><DiscountIcon /> Discount {totDisCount} %</Typography>
// // // // //                                     <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
// // // // //                                         <Box sx={{ my: 2, width: '100%', mr: 1, position: 'relative' }}>
// // // // //                                             <LinearProgress
// // // // //                                                 variant="determinate"
// // // // //                                                 value={percentagePoint}
// // // // //                                                 sx={{ height: '20px', borderRadius: 50 }}
// // // // //                                             />
// // // // //                                             <Box
// // // // //                                                 sx={{
// // // // //                                                     top: 0,
// // // // //                                                     left: 0,
// // // // //                                                     bottom: 0,
// // // // //                                                     right: 0,
// // // // //                                                     position: 'absolute',
// // // // //                                                     display: 'flex',
// // // // //                                                     alignItems: 'center',
// // // // //                                                     justifyContent: 'center',
// // // // //                                                 }}
// // // // //                                             >
// // // // //                                                 <Typography variant="body2" sx={{ color: 'white', font: 'normal normal bold 16px NotoSansThai' }} >{`${percentagePoint.toFixed(0)}%`}</Typography>
// // // // //                                             </Box>
// // // // //                                         </Box>
// // // // //                                     </Box>
// // // // //                                 </Box>
// // // // //                                 <Box sx={{ my: 5 }}>
// // // // //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{`${profile.custNameEn}`} {`${profile.custSurnameEn}`}</Typography>
// // // // //                                 </Box>
// // // // //                                 <Box sx={{ my: 3 }}>
// // // // //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.location}</Typography>
// // // // //                                 </Box>
// // // // //                                 <Box sx={{ my: 3 }}>
// // // // //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{profile.phoneNo}</Typography>
// // // // //                                 </Box>
// // // // //                             </CardContent>
// // // // //                         </Box>
// // // // //                     )}
// // // // //                 </Box>
// // // // //             </Grid>
// // // // //             <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />
// // // // //             <Grid item lg={9.7}>
// // // // //                 {/* ปกติ p=5 แต่ปรับ */}
// // // // //                 <Box p={1} sx={{ ml: 5, mt: 5 }}>
// // // // //                     <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
// // // // //                 </Box>

// // // // //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', ml: 5, mb: 5 }}>
// // // // //                     <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
// // // // //                         <Button
// // // // //                             variant={filter === 'All' ? 'contained' : 'text'}
// // // // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // // // //                             onClick={() => handleFilterChange('All')}
// // // // //                         >
// // // // //                             All
// // // // //                         </Button>
// // // // //                         <Button
// // // // //                             variant={filter === 'Pending' ? 'contained' : 'text'}
// // // // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // // // //                             onClick={() => handleFilterChange('Pending')}
// // // // //                         >
// // // // //                             Pending
// // // // //                         </Button>
// // // // //                         <Button
// // // // //                             variant={filter === 'Received' ? 'contained' : 'text'}
// // // // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // // // //                             onClick={() => handleFilterChange('Received')}
// // // // //                         >
// // // // //                             Received
// // // // //                         </Button>
// // // // //                         <Button
// // // // //                             variant={filter === 'Approved' ? 'contained' : 'text'}
// // // // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // // // //                             onClick={() => handleFilterChange('Approved')}
// // // // //                         >
// // // // //                             Approved
// // // // //                         </Button>
// // // // //                         <Button
// // // // //                             variant={filter === 'Canceled' ? 'contained' : 'text'}
// // // // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // // // //                             onClick={() => handleFilterChange('Canceled')}
// // // // //                         >
// // // // //                             Cancelled
// // // // //                         </Button>
// // // // //                     </Box>
// // // // //                     <Box>
// // // // //                         <Alert
// // // // //                             icon={false}
// // // // //                             severity="info"
// // // // //                             sx={{
// // // // //                                 backgroundColor: "#F1F1F1",
// // // // //                                 borderRadius: "15px 15px 15px 15px",
// // // // //                                 display: "flex",
// // // // //                                 justifyContent: "center", //จัดแกน x
// // // // //                                 alignItems: "center", //จัดแกน y
// // // // //                                 mr: 5,
// // // // //                                 ml: 5,
// // // // //                             }}
// // // // //                         >
// // // // //                             <Typography
// // // // //                                 sx={{
// // // // //                                     color: "orange",
// // // // //                                     font: "bold 16px NotoSansThai",
// // // // //                                     mt: 1,
// // // // //                                     padding: "5px"

// // // // //                                 }}
// // // // //                                 align="left"
// // // // //                             >
// // // // //                                 NOTE <br></br>

// // // // //                                 <Typography sx={{
// // // // //                                     color: "#003F51",
// // // // //                                     font: "normal 14px NotoSansThai",
// // // // //                                     padding: "5px"

// // // // //                                 }}>
// // // // //                                     1.If you wish to change an order that has already been placed. <br></br>
// // // // //                                     When the order is in the "Pending" stage, you must click the "Cancel" button.
// // // // //                                     <br></br>
// // // // //                                     <br></br>
// // // // //                                     2.The order status will change to "Cancelled" and there will be a "Reorder" button. <br></br>
// // // // //                                     When you click this button, a new, equivalent order will be created using the order detail data.

// // // // //                                 </Typography>
// // // // //                             </Typography>
// // // // //                         </Alert>
// // // // //                     </Box>
// // // // //                 </Box>

// // // // //                 {/* Search Bar */}
// // // // //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml: 5 }}>
// // // // //                     {/* <Typography sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', border:2, borderColor:'grey', ml:5}}>Search by Date Created
// // // // //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', ml:5}}> */}
// // // // //                     <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
// // // // //                         <TextField
// // // // //                             label="Start Date"
// // // // //                             type="date"
// // // // //                             value={searchStartDate}
// // // // //                             onChange={(e) => setSearchStartDate(e.target.value)}
// // // // //                             variant="outlined"
// // // // //                             InputLabelProps={{
// // // // //                                 shrink: true,
// // // // //                             }}
// // // // //                             sx={{ marginRight: '16px' }}
// // // // //                         />
// // // // //                         <TextField
// // // // //                             label="End Date"
// // // // //                             type="date"
// // // // //                             value={searchEndDate}
// // // // //                             onChange={(e) => setSearchEndDate(e.target.value)}
// // // // //                             variant="outlined"
// // // // //                             InputLabelProps={{
// // // // //                                 shrink: true,
// // // // //                             }}
// // // // //                             sx={{ marginRight: '16px' }}
// // // // //                         />
// // // // //                     </Box>

// // // // //                 </Box>
// // // // //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml: 5 }}>
// // // // //                     <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
// // // // //                         <TextField
// // // // //                             label="Search by Order ID"
// // // // //                             value={searchOrderNo}
// // // // //                             onChange={(e) => setSearchOrderNo(e.target.value)}

// // // // //                             variant="outlined"
// // // // //                         />

// // // // //                     </Box>
// // // // //                     <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, ml: 5 }}>
// // // // //                         <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 1 }}>
// // // // //                             <InputLabel>Items per page</InputLabel>
// // // // //                             <Select
// // // // //                                 label="Items per page"
// // // // //                                 value={pageSize}
// // // // //                                 onChange={handlePageSizeChange}
// // // // //                             >
// // // // //                                 <MenuItem value={5}>5</MenuItem>
// // // // //                                 <MenuItem value={10}>10</MenuItem>
// // // // //                                 <MenuItem value={20}>20</MenuItem>
// // // // //                             </Select>
// // // // //                         </FormControl>
// // // // //                         <Pagination
// // // // //                             count={Math.ceil(filteredRows.length / pageSize)}
// // // // //                             page={pageNo}
// // // // //                             onChange={handlePageChange}
// // // // //                             color="primary"
// // // // //                             sx={{ mr: 3 }} 
// // // // //                         />
// // // // //                     </Box>

// // // // //                 </Box>


// // // // //                 <Box p={5}>
// // // // //                     {loading ? (
// // // // //                         <LinearProgress /> //ต้องแก้เป็น show loading
// // // // //                     ) : (
// // // // //                         <TableContainer component={Paper}>
// // // // //                             <Table sx={{ minWidth: 700 }} aria-label="customized table">
// // // // //                                 <TableHead>
// // // // //                                     <TableRow>
// // // // //                                         <StyledTableCell align="center">#</StyledTableCell>
// // // // //                                         <StyledTableCell align="left">Order ID</StyledTableCell>
// // // // //                                         <StyledTableCell align="left">Date Created</StyledTableCell>
// // // // //                                         <StyledTableCell align="left">Total (฿)</StyledTableCell>
// // // // //                                         <StyledTableCell align="center">Total QTY</StyledTableCell>
// // // // //                                         <StyledTableCell align="center">Status</StyledTableCell>
// // // // //                                         <StyledTableCell align="center">Action</StyledTableCell>
// // // // //                                         <StyledTableCell align="center">Detail</StyledTableCell>
// // // // //                                     </TableRow>
// // // // //                                 </TableHead>
// // // // //                                 <TableBody>
// // // // //                                     {filteredRows.length > 0 ? (
// // // // //                                         paginatedRows.map((row, index) => {
// // // // //                                             let statusText = "";
// // // // //                                             let statusColorClass = "";
// // // // //                                             let buttonColor = "primary";
// // // // //                                             let color = "";

// // // // //                                             switch (row.stepId) { // ใช้ stepId ในการ map สถานะ
// // // // //                                                 case 10:
// // // // //                                                     statusText = "Pending";
// // // // //                                                     buttonColor = "#68939F";
// // // // //                                                     color = "#A4A4A4";
// // // // //                                                     break;
// // // // //                                                 case 20:
// // // // //                                                     statusText = "Received";
// // // // //                                                     buttonColor = "#68939F";
// // // // //                                                     color = "#E6B100";
// // // // //                                                     break;
// // // // //                                                 case 50:
// // // // //                                                     statusText = "Approved";
// // // // //                                                     buttonColor = "success";
// // // // //                                                     color = "success.main";
// // // // //                                                     break;
// // // // //                                                 case 99:
// // // // //                                                     statusText = "Cancelled";
// // // // //                                                     buttonColor = "error";
// // // // //                                                     color = "error.main";
// // // // //                                                     break;
// // // // //                                                 default:
// // // // //                                                     statusText = "Unknown";
// // // // //                                                     buttonColor = "#68939F";
// // // // //                                                     color = "#68939F";
// // // // //                                             }

// // // // //                                             return (
// // // // //                                                 <StyledTableRow key={index}>
// // // // //                                                     <StyledTableCell align="center" className={statusColorClass}>
// // // // //                                                         {index + 1}
// // // // //                                                     </StyledTableCell>
// // // // //                                                     <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
// // // // //                                                     <StyledTableCell align="left">{formatDate(row.createdDate)}</StyledTableCell>
// // // // //                                                     <StyledTableCell align="right">{formatCurrency(row.amount)}</StyledTableCell>
// // // // //                                                     <StyledTableCell align="right">{row.totalQTY}</StyledTableCell>
// // // // //                                                     <StyledTableCell align="center">
// // // // //                                                         <Box
// // // // //                                                             sx={{
// // // // //                                                                 borderRadius: 1,
// // // // //                                                                 bgcolor: color,
// // // // //                                                                 color: 'secondary.contrastText',
// // // // //                                                                 px: 2,
// // // // //                                                                 py: 1,
// // // // //                                                                 display: 'flex',
// // // // //                                                                 justifyContent: 'center',
// // // // //                                                                 alignItems: 'center',
// // // // //                                                                 width: 'auto',
// // // // //                                                                 borderRadius: 50,
// // // // //                                                             }}
// // // // //                                                         >
// // // // //                                                             {statusText}
// // // // //                                                         </Box>
// // // // //                                                     </StyledTableCell>
// // // // //                                                     <StyledTableCell align="center">

// // // // //                                                         {row.stepId === 10 && row.custId === customerId && (
// // // // //                                                             <Button
// // // // //                                                                 variant="contained"
// // // // //                                                                 color="primary"
// // // // //                                                                 sx={{
// // // // //                                                                     width: '135px',
// // // // //                                                                     height: '40px',
// // // // //                                                                     font: 'normal normal bold 15px NotoSansThai',
// // // // //                                                                     backgroundColor: '#68939F'
// // // // //                                                                 }}
// // // // //                                                                 onClick={() => {

// // // // //                                                                     flagDelete(row.orderNo);

// // // // //                                                                     console.log("row.custId:", row.custId);

// // // // //                                                                     console.log("Row data:", row);
// // // // //                                                                 }}
// // // // //                                                             >
// // // // //                                                                 <CloseIcon
// // // // //                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
// // // // //                                                                 />
// // // // //                                                                 Cancel
// // // // //                                                             </Button>
// // // // //                                                         )}
// // // // //                                                         {row.stepId === 99 && (
// // // // //                                                             <Button
// // // // //                                                                 variant="contained"
// // // // //                                                                 color="primary"
// // // // //                                                                 sx={{
// // // // //                                                                     width: '135px',
// // // // //                                                                     height: '40px',
// // // // //                                                                     font: 'normal normal bold 15px NotoSansThai',
// // // // //                                                                     backgroundColor: '#68939F'
// // // // //                                                                 }}
// // // // //                                                                 onClick={() => {
// // // // //                                                                     // Add your reorder logic here
// // // // //                                                                     console.log("Reorder:", row.orderNo);
// // // // //                                                                 }}
// // // // //                                                             >
// // // // //                                                                 <AutorenewIcon
// // // // //                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
// // // // //                                                                 />
// // // // //                                                                 Reorder
// // // // //                                                             </Button>
// // // // //                                                         )}
// // // // //                                                     </StyledTableCell>
// // // // //                                                     <StyledTableCell align="center">
// // // // //                                                         <Button
// // // // //                                                             variant="contained"
// // // // //                                                             color="warning"
// // // // //                                                             sx={{
// // // // //                                                                 width: '10',
// // // // //                                                                 height: '40px',
// // // // //                                                             }}
// // // // //                                                             href={`/orderComplete/${row.orderNo}`}
// // // // //                                                         >
// // // // //                                                             <FilePresentIcon />
// // // // //                                                         </Button>
// // // // //                                                     </StyledTableCell>
// // // // //                                                 </StyledTableRow>
// // // // //                                             );
// // // // //                                         })
// // // // //                                     ) : (
// // // // //                                         <Alert key="warning" variant="warning" className="text-center">
// // // // //                                             Order Not Found.
// // // // //                                         </Alert>
// // // // //                                     )}

// // // // //                                 </TableBody>
// // // // //                             </Table>
// // // // //                         </TableContainer>
// // // // //                     )}
// // // // //                 </Box>

// // // // //                 <Box p={5} align="center">
// // // // //                     <Button variant="contained"
// // // // //                         color="primary"
// // // // //                         sx={{
// // // // //                             font: 'normal normal bold 18px NotoSansThai',
// // // // //                             width: '500px',
// // // // //                             height: '40px',
// // // // //                         }} href="/main">New Order</Button>
// // // // //                 </Box>
// // // // //             </Grid>
// // // // //         </Grid>
// // // // //     );
// // // // // };

// // // // // export default HistoryPage;


// // // // //company drop down
// // // // import React, { useEffect, useState } from "react";
// // // // import {
// // // //     Box,
// // // //     Breadcrumbs,
// // // //     Container,
// // // //     Divider,
// // // //     Grid,
// // // //     Pagination,
// // // //     Typography,
// // // //     Card,
// // // //     CardActionArea,
// // // //     CardContent,
// // // //     CardMedia,
// // // //     Button,
// // // //     Alert,
// // // //     TextField,
// // // //     LinearProgress,
// // // //     MenuItem,
// // // //     Select,
// // // //     InputLabel,
// // // //     FormControl
// // // // } from "@mui/material";
// // // // import { styled } from '@mui/material/styles';
// // // // import Table from '@mui/material/Table';
// // // // import TableBody from '@mui/material/TableBody';
// // // // import TableCell, { tableCellClasses } from '@mui/material/TableCell';
// // // // import TableContainer from '@mui/material/TableContainer';
// // // // import TableHead from '@mui/material/TableHead';
// // // // import TableRow from '@mui/material/TableRow';
// // // // import Paper from '@mui/material/Paper';
// // // // import FilePresentIcon from '@mui/icons-material/FilePresent';
// // // // import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
// // // // import DiscountIcon from '@mui/icons-material/Discount';

// // // // import OrderHistoryService from "../../services/OrderHistoryService";
// // // // import CloseIcon from '@mui/icons-material/Close';
// // // // import AutorenewIcon from '@mui/icons-material/Autorenew';
// // // // import OrderComplete from "../../components/StatusOrder/OrderComplete";
// // // // import OrderService from "../../services/OrderService";
// // // // import ProfileService from "../../services/ProfileService";
// // // // import Swal from "sweetalert2";
// // // // import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// // // // import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// // // // import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// // // // import { enGB } from 'date-fns/locale';

// // // // const HistoryPage = () => {
// // // //     const [filter, setFilter] = useState('All');
// // // //     const [rows, setRows] = useState([]);
// // // //     const [loading, setLoading] = useState(true);
// // // //     //const customerId = "2";
// // // //     const customerId = localStorage.getItem("id");
// // // //     console.log("customerId:", customerId);

// // // //     const [profile, setProfile] = useState([]);

// // // //     const [pageNo, setPageNo] = useState(1);
// // // //     // const pageSize = 10;
// // // //     const [totalCount, setTotalCount] = useState(0);

// // // //     // const [pages, setPages] = useState(1);
// // // //     const [pageSize, setPageSize] = useState(5);
// // // //     // const[currentPage, setCurrentPage] = useState(1);

// // // //     //const [searchDate, setSearchDate] = useState('');
// // // //     const [searchStartDate, setSearchStartDate] = useState('');
// // // //     const [searchEndDate, setSearchEndDate] = useState('');
// // // //     const [searchOrderNo, setSearchOrderNo] = useState('');
// // // //     const [searchCompany, setSearchCompany] = useState('');

// // // //     const handleFilterChange = (status) => {
// // // //         setFilter(status);
// // // //         setPageNo(1); // รีเซ็ตหน้าเป็นหน้าแรกเมื่อเปลี่ยนฟิลเตอร์
// // // //     };

// // // //     const handlePageChange = (event, value) => {
// // // //         setPageNo(value);
// // // //     }

// // // //     const handlePageSizeChange = (event) => {
// // // //         setPageSize(event.target.value);
// // // //         setPageNo(1);
// // // //     }

// // // //     useEffect(() => {
// // // //         console.log("Customer ID2:", customerId); // ตรวจสอบค่าของ customerId
// // // //         fetchData2();
// // // //     }, [customerId]);

// // // //     const fetchData2 = async () => {
// // // //         try {
// // // //             const response = await ProfileService.getProfileByCustomerId(customerId);
// // // //             if (response) {
// // // //                 console.log("Fetched Profile Data:", response); // ดูข้อมูลที่ได้จาก API
// // // //                 setProfile(response.data); // ตั้งค่า Profile
// // // //                 // console.log("profile data:", profile);
// // // //             } else {
// // // //                 console.log("No profile data found for customerId:", customerId);
// // // //             }
// // // //         } catch (error) {
// // // //             console.error("Error fetching profile data:", error);
// // // //         } finally {
// // // //             setLoading(false);
// // // //         }
// // // //     };

// // // //     const fetchData = async () => {
// // // //         try {
// // // //             const response = await OrderHistoryService.findByCustomerId(customerId);
// // // //             console.log("Fetched data:", response); // เพิ่มการ log ข้อมูลที่ได้
// // // //             setRows(response);
// // // //             setTotalCount(response.length);
// // // //         } catch (error) {
// // // //             console.error("Error fetching data:", error);
// // // //         } finally {
// // // //             setLoading(false);
// // // //         }
// // // //     };

// // // //     useEffect(() => {
// // // //         console.log("Customer ID1:", customerId); // ตรวจสอบค่าของ customerId
// // // //         fetchData();
// // // //     }, [customerId, filter, pageNo, pageSize]);

// // // //     // const fetchCompanies = async () => {
// // // //     //     try {
// // // //     //         const response = await fetch('http://localhost:3000/api/companies'); // Update with your backend API URL
// // // //     //         const data = await response.json();
// // // //     //         setSearchCompany(data);
// // // //     //     } catch (error) {
// // // //     //         console.error("Error fetching companies:", error);
// // // //     //     }
// // // //     // };

// // // //     // useEffect(() => {
// // // //     //     fetchCompanies();
// // // //     // }, []);
    
// // // //         const handleCompanyChange = (event) => {
// // // //             setSearchCompany(event.target.value);
// // // //         };

// // // //     const flagDelete = async (orderNo) => {
// // // //         try {
// // // //             const result = await Swal.fire({
// // // //                 title: "Are you sure?",
// // // //                 text: "You won't be able to revert this!",
// // // //                 icon: "warning",
// // // //                 showCancelButton: true,
// // // //                 confirmButtonColor: "#3085d6",
// // // //                 cancelButtonColor: "#d33",
// // // //                 confirmButtonText: "Yes, delete it!",
// // // //             });

// // // //             if (result.isConfirmed) {
// // // //                 const response = await OrderService.flagDelete(orderNo);
// // // //                 console.log(`response:`, response);

// // // //                 if (response.status === 200) {
// // // //                     Swal.fire("Deleted!", "Your order has been canceled.", "success");
// // // //                     // Refresh data or update state here
// // // //                     fetchData();
// // // //                 } else {
// // // //                     Swal.fire("Error", "Failed to cancel the order. Please try again.", "error");
// // // //                 }
// // // //                 //return response;

// // // //             }
// // // //         } catch (error) {
// // // //             Swal.fire("Error", "An error occurred while canceling the order.", "error");
// // // //             console.error(`Error flagging order ${orderNo} for deletion:`, error);
// // // //         }
// // // //     };

// // // //     const pharse = [
// // // //         { id: '1', point: 20000, disCount: 40, pointStat: 1, setPoint: 1 },
// // // //         { id: '2', point: 25000, disCount: 50, pointStat: 20000, setPoint: 1 },
// // // //         { id: '3', point: 20000, disCount: 40, pointStat: 1, setPoint: 2 },
// // // //         { id: '4', point: 25000, disCount: 50, pointStat: 20000, setPoint: 2 },
// // // //     ];
// // // //     const value = 20001;

// // // //     const getSortPointStat = (pharse, value) => {
// // // //         const items = pharse
// // // //             .filter(item => item.pointStat < value)
// // // //             .sort((a, b) => b.pointStat - a.pointStat);

// // // //         return items.length > 0 ? items[0] : null;
// // // //     };

// // // //     const item = getSortPointStat(pharse, value);
// // // //     const totPoint = item.point;
// // // //     const totDisCount = item.disCount;

// // // //     const valuePoint = parseInt(value, 10);
// // // //     const valueMaxPoint = parseInt(totPoint, 10);

// // // //     let percenPoint = 0;

// // // //     if (valueMaxPoint !== 0) {
// // // //         percenPoint = (valuePoint / valueMaxPoint) * 100;
// // // //     } if (valuePoint > valueMaxPoint) {
// // // //         percenPoint = 100;
// // // //     }
// // // //     const percentagePoint = percenPoint;

// // // //     if (searchStartDate && searchEndDate) {
// // // //         const startDate = new Date(searchStartDate);
// // // //         const endDate = new Date(searchEndDate);

// // // //         if (startDate > endDate) {
// // // //             alert("Start date must not be greater than End date.");
// // // //             //return []; 
// // // //         }
// // // //     }

// // // //     const filteredRows = rows.filter(row => {
// // // //         const matchesFilter = filter === 'All' ||
// // // //             (filter === 'Pending' && row.stepId === 10) ||
// // // //             (filter === 'Received' && row.stepId === 20) ||
// // // //             (filter === 'Approved' && row.stepId === 50) ||
// // // //             (filter === 'Canceled' && row.stepId === 99);

// // // //         // แปลง orderDate เป็นรูปแบบ YYYY-MM-DD
// // // //         const [year, month, day] = row.createdDate.split(' ')[0].split('-');
// // // //         const orderDate = new Date(year, month - 1, day);

// // // //         // แปลง searchStartDate และ searchEndDate เป็น Date object
// // // //         const startDate = searchStartDate ? new Date(searchStartDate) : null;
// // // //         const endDate = searchEndDate ? new Date(searchEndDate) : null;

// // // //         const matchesStartDate = !startDate || orderDate >= startDate;
// // // //         const matchesEndDate = !endDate || orderDate <= endDate;
// // // //         const matchesOrderNo = searchOrderNo === '' || row.orderNo.includes(searchOrderNo);
// // // //         const matchesCompany = searchCompany === '' || row.companyName.includes(searchCompany);

// // // //         return matchesFilter && matchesStartDate && matchesEndDate && matchesOrderNo && matchesCompany;
// // // //     });
// // // //     const paginatedRows = filteredRows.slice((pageNo - 1) * pageSize, pageNo * pageSize);

// // // //     console.log("Rows data:", rows);

// // // //     const formatDate = (dateString) => {
// // // //         const [year, month, day] = dateString.split(' ')[0].split('-');
// // // //         const time = dateString.split(' ')[1];
// // // //         return `${day}-${month}-${year} ${time}`;
// // // //     };

// // // //     // ฟังก์ชันสำหรับจัดรูปแบบจำนวนเงิน
// // // //     const formatCurrency = (amount) => {
// // // //         return Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
// // // //     };

// // // //     const StyledTableCell = styled(TableCell)(({ theme }) => ({
// // // //         [`&.${tableCellClasses.head}`]: {
// // // //             backgroundColor: '#68939F',
// // // //             color: theme.palette.common.white,
// // // //             font: 'normal normal bold 18px NotoSansThai'
// // // //         },
// // // //         [`&.${tableCellClasses.body}`]: {
// // // //             font: 'normal normal bold 16px NotoSansThai',
// // // //             color: '#254151'
// // // //         },
// // // //     }));

// // // //     const StyledTableRow = styled(TableRow)(({ theme }) => ({
// // // //         '&:nth-of-type(odd)': {
// // // //         },
// // // //         '&:last-child td, &:last-child th': {
// // // //             border: 0,
// // // //         },
// // // //     }));

// // // //     return (
// // // //         <Grid container lg={12} sx={{ minHeight: "100vh" }}>
// // // //             <Grid item lg={2} mt={5} p={1}>
// // // //                 <Box sx={{ display: "flex", margin: "auto", flexDirection: "column" }}>
// // // //                     {profile && ( // Check if profile is not null before rendering
// // // //                         <Box sx={{ position: 'relative' }}>
// // // //                             <CardMedia
// // // //                                 sx={{
// // // //                                     width: '100%',
// // // //                                     maxWidth: 200,
// // // //                                     maxHeight: 200,
// // // //                                     height: 'auto',


// // // //                                     border: '11px solid #003F51',
// // // //                                     opacity: 1,
// // // //                                     borderRadius: 50,
// // // //                                     display: 'flex',
// // // //                                     alignItems: 'center',
// // // //                                     justifyContent: 'center',
// // // //                                     margin: '0 auto', // Center the image horizontally
// // // //                                 }}
// // // //                                 component="img"
// // // //                                 image="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
// // // //                             />
// // // //                             <CardContent sx={{ my: 1 }}>
// // // //                                 <Box sx={{ my: 1 }}>
// // // //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} ><CardGiftcardIcon /> {value} / {totPoint}</Typography>
// // // //                                     <Typography sx={{ color: 'red', font: 'normal normal bold 18px NotoSansThai' }} ><DiscountIcon /> Discount {totDisCount} %</Typography>
// // // //                                     <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
// // // //                                         <Box sx={{ my: 2, width: '100%', mr: 1, position: 'relative' }}>
// // // //                                             <LinearProgress
// // // //                                                 variant="determinate"
// // // //                                                 value={percentagePoint}
// // // //                                                 sx={{ height: '20px', borderRadius: 50 }}
// // // //                                             />
// // // //                                             <Box
// // // //                                                 sx={{
// // // //                                                     top: 0,
// // // //                                                     left: 0,
// // // //                                                     bottom: 0,
// // // //                                                     right: 0,
// // // //                                                     position: 'absolute',
// // // //                                                     display: 'flex',
// // // //                                                     alignItems: 'center',
// // // //                                                     justifyContent: 'center',
// // // //                                                 }}
// // // //                                             >
// // // //                                                 <Typography variant="body2" sx={{ color: 'white', font: 'normal normal bold 16px NotoSansThai' }} >{`${percentagePoint.toFixed(0)}%`}</Typography>
// // // //                                             </Box>
// // // //                                         </Box>
// // // //                                     </Box>
// // // //                                 </Box>
// // // //                                 <Box sx={{ my: 5 }}>
// // // //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{`${profile.custNameEn}`} {`${profile.custSurnameEn}`}</Typography>
// // // //                                 </Box>
// // // //                                 <Box sx={{ my: 3 }}>
// // // //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.location}</Typography>
// // // //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.district}</Typography>
// // // //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.province}</Typography>
// // // //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.postCode}</Typography>
// // // //                                 </Box>
// // // //                                 <Box sx={{ my: 3 }}>
// // // //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{profile.phoneNo}</Typography>
// // // //                                 </Box>
// // // //                             </CardContent>
// // // //                         </Box>
// // // //                     )}
// // // //                 </Box>
// // // //             </Grid>
// // // //             <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />
// // // //             <Grid item lg={9.7}>
// // // //                 {/* ปกติ p=5 แต่ปรับ */}
// // // //                 <Box p={1} sx={{ ml: 5, mt: 5 }}>
// // // //                     <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
// // // //                 </Box>

// // // //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', ml: 5, mb: 5 }}>
// // // //                     <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
// // // //                         <Button
// // // //                             variant={filter === 'All' ? 'contained' : 'text'}
// // // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // // //                             onClick={() => handleFilterChange('All')}
// // // //                         >
// // // //                             All
// // // //                         </Button>
// // // //                         <Button
// // // //                             variant={filter === 'Pending' ? 'contained' : 'text'}
// // // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // // //                             onClick={() => handleFilterChange('Pending')}
// // // //                         >
// // // //                             Pending
// // // //                         </Button>
// // // //                         <Button
// // // //                             variant={filter === 'Received' ? 'contained' : 'text'}
// // // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // // //                             onClick={() => handleFilterChange('Received')}
// // // //                         >
// // // //                             Received
// // // //                         </Button>
// // // //                         <Button
// // // //                             variant={filter === 'Approved' ? 'contained' : 'text'}
// // // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // // //                             onClick={() => handleFilterChange('Approved')}
// // // //                         >
// // // //                             Approved
// // // //                         </Button>
// // // //                         <Button
// // // //                             variant={filter === 'Canceled' ? 'contained' : 'text'}
// // // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // // //                             onClick={() => handleFilterChange('Canceled')}
// // // //                         >
// // // //                             Cancelled
// // // //                         </Button>
// // // //                     </Box>
// // // //                     <Box>
// // // //                         <Alert
// // // //                             icon={false}
// // // //                             severity="info"
// // // //                             sx={{
// // // //                                 backgroundColor: "#F1F1F1",
// // // //                                 borderRadius: "15px 15px 15px 15px",
// // // //                                 display: "flex",
// // // //                                 justifyContent: "center", //จัดแกน x
// // // //                                 alignItems: "center", //จัดแกน y
// // // //                                 mr: 5,
// // // //                                 ml: 5,
// // // //                             }}
// // // //                         >
// // // //                             <Typography
// // // //                                 sx={{
// // // //                                     color: "orange",
// // // //                                     font: "bold 16px NotoSansThai",
// // // //                                     mt: 1,
// // // //                                     padding: "5px"

// // // //                                 }}
// // // //                                 align="left"
// // // //                             >
// // // //                                 NOTE <br></br>

// // // //                                 <Typography sx={{
// // // //                                     color: "#003F51",
// // // //                                     font: "normal 14px NotoSansThai",
// // // //                                     padding: "5px"

// // // //                                 }}>
// // // //                                     1.If you wish to change an order that has already been placed. <br></br>
// // // //                                     When the order is in the "Pending" stage, you must click the "Cancel" button.
// // // //                                     <br></br>
// // // //                                     <br></br>
// // // //                                     2.The order status will change to "Cancelled" and there will be a "Reorder" button. <br></br>
// // // //                                     When you click this button, a new, equivalent order will be created using the order detail data.

// // // //                                 </Typography>
// // // //                             </Typography>
// // // //                         </Alert>
// // // //                     </Box>
// // // //                 </Box>

// // // //                 {/* Search Bar */}
// // // //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml: 5 }}>
// // // //                     {/* <Typography sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', border:2, borderColor:'grey', ml:5}}>Search by Date Created
// // // //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', ml:5}}> */}
// // // //                     <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
// // // //                         <LocalizationProvider dateAdapter={AdapterDateFns} locale={enGB}>
// // // //                             <DatePicker
// // // //                                 label="Start Date"
// // // //                                 value={searchStartDate}
// // // //                                 onChange={(newDate) => setSearchStartDate(newDate)}
// // // //                                 renderInput={(params) => <TextField {...params} />}
// // // //                                 sx={{ marginRight: '16px' }}
// // // //                             />
// // // //                             <DatePicker
// // // //                                 label="End Date"
// // // //                                 value={searchEndDate}
// // // //                                 onChange={(newDate) => setSearchEndDate(newDate)}
// // // //                                 renderInput={(params) => <TextField {...params} />}
// // // //                             />
// // // //                         </LocalizationProvider>
// // // //                     </Box>
// // // //                     {/* <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', mr: 5 }}>
// // // //                         <TextField
// // // //                             label="Search by Order ID"
// // // //                             value={searchOrderNo}
// // // //                             onChange={(e) => setSearchOrderNo(e.target.value)}

// // // //                             variant="outlined"
// // // //                         />

// // // //                     </Box> */}

// // // //                 </Box>
// // // //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml: 5 }}>
// // // //                     {/* <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
// // // //                         <TextField
// // // //                             label="Search by Order ID"
// // // //                             value={searchOrderNo}
// // // //                             onChange={(e) => setSearchOrderNo(e.target.value)}

// // // //                             variant="outlined"
// // // //                         />

// // // //                     </Box>
// // // //                     <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, ml: 5 }}>
// // // //                         <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 5 }}>
// // // //                             <InputLabel>Items per page</InputLabel>
// // // //                             <Select
// // // //                                 label="Items per page"
// // // //                                 value={pageSize}
// // // //                                 onChange={handlePageSizeChange}
// // // //                             >
// // // //                                 <MenuItem value={5}>5</MenuItem>
// // // //                                 <MenuItem value={10}>10</MenuItem>
// // // //                                 <MenuItem value={20}>20</MenuItem>
// // // //                             </Select>
// // // //                         </FormControl>
// // // //                         {/* <Pagination
// // // //                             count={Math.ceil(filteredRows.length / pageSize)}
// // // //                             page={pageNo}
// // // //                             onChange={handlePageChange}
// // // //                             color="primary"
// // // //                             sx={{ mr: 3 }}
// // // //                         />
// // // //                         </box> */}
                    

// // // //                     <Box sx={{ display: 'flex', justifyContent: 'flex-start', mt: 3, ml: 1 }}>
// // // //                         <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 1 }}>
// // // //                             <InputLabel>Items per page</InputLabel>
// // // //                             <Select
// // // //                                 label="Items per page"
// // // //                                 value={pageSize}
// // // //                                 onChange={handlePageSizeChange}
// // // //                             >
// // // //                                 <MenuItem value={5}>5</MenuItem>
// // // //                                 <MenuItem value={10}>10</MenuItem>
// // // //                                 <MenuItem value={20}>20</MenuItem>
// // // //                             </Select>
// // // //                         </FormControl>

// // // //                     </Box>

// // // //                     <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
// // // //                         <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
// // // //                         <TextField
// // // //                             label="Search by Order ID"
// // // //                             value={searchOrderNo}
// // // //                             onChange={(e) => setSearchOrderNo(e.target.value)}

// // // //                             variant="outlined"
// // // //                         />

// // // //                     </Box>
// // // //                     <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', mr: 5 }}>
// // // //                     {/* <FormControl variant="outlined" fullWidth>
// // // //                 <InputLabel>Search by Company name</InputLabel>
// // // //                 <Select
// // // //                     value={searchCompany}
// // // //                     onChange={handleCompanyChange}
// // // //                     label="Search by Company name"
// // // //                     disabled={loading} // Disable dropdown while loading
// // // //                 >
// // // //                     <MenuItem value="">
// // // //                         <em>All Companies</em>
// // // //                     </MenuItem>
// // // //                     {companies.map((company) => (
// // // //                         <MenuItem key={company.id} value={company.name}>
// // // //                             {company.name}
// // // //                         </MenuItem>
// // // //                     ))}
// // // //                 </Select>
// // // //             </FormControl> */}

// // // // <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 1 }}>
// // // //   <InputLabel id="company-select-label">Company</InputLabel>
// // // //   <Select
// // // //     labelId="company-select-label"
// // // //     id="company-select"
// // // //     value={searchCompany}
// // // //     label="company"
// // // //     onChange={handleCompanyChange}
// // // //   >
// // // //     {/* <MenuItem value="">
// // // //                     <em>All Companies</em>
// // // //                 </MenuItem>
// // // //                 {company.map((company) => (
// // // //                     <MenuItem key={company.id} value={company.name}>
// // // //                         {company.name}
// // // //                     </MenuItem>
// // // //                 ))} */}
// // // //                 <MenuItem value={5}>A</MenuItem>
// // // //                                 <MenuItem value={10}>B</MenuItem>
// // // //                                 <MenuItem value={20}>C</MenuItem>
// // // //   </Select>
// // // // </FormControl>

// // // //                     </Box>
// // // //                     </Box>
                    

// // // //                 </Box>


// // // //                 <Box p={5}>
// // // //                     {loading ? (
// // // //                         <LinearProgress /> //ต้องแก้เป็น show loading
// // // //                     ) : (
// // // //                         <TableContainer component={Paper}>
// // // //                             <Table sx={{ minWidth: 700 }} aria-label="customized table">
// // // //                                 <TableHead>
// // // //                                     <TableRow>
// // // //                                         <StyledTableCell align="center">#</StyledTableCell>
// // // //                                         <StyledTableCell align="left">Order ID</StyledTableCell>
// // // //                                         <StyledTableCell align="left">Company name</StyledTableCell>
// // // //                                         <StyledTableCell align="left">User name</StyledTableCell>
// // // //                                         <StyledTableCell align="left">Date Created</StyledTableCell>
// // // //                                         <StyledTableCell align="left">Total (฿)</StyledTableCell>
// // // //                                         <StyledTableCell align="center">Total QTY</StyledTableCell>
// // // //                                         <StyledTableCell align="center">Status</StyledTableCell>
// // // //                                         <StyledTableCell align="center">Action</StyledTableCell>
// // // //                                         <StyledTableCell align="center">Detail</StyledTableCell>
// // // //                                     </TableRow>
// // // //                                 </TableHead>
// // // //                                 <TableBody>
// // // //                                     {filteredRows.length > 0 ? (
// // // //                                         paginatedRows.map((row, index) => {
// // // //                                             let statusText = "";
// // // //                                             let statusColorClass = "";
// // // //                                             let buttonColor = "primary";
// // // //                                             let color = "";

// // // //                                             switch (row.stepId) { // ใช้ stepId ในการ map สถานะ
// // // //                                                 case 10:
// // // //                                                     statusText = "Pending";
// // // //                                                     buttonColor = "#68939F";
// // // //                                                     color = "#A4A4A4";
// // // //                                                     break;
// // // //                                                 case 20:
// // // //                                                     statusText = "Received";
// // // //                                                     buttonColor = "#68939F";
// // // //                                                     color = "#E6B100";
// // // //                                                     break;
// // // //                                                 case 50:
// // // //                                                     statusText = "Approved";
// // // //                                                     buttonColor = "success";
// // // //                                                     color = "success.main";
// // // //                                                     break;
// // // //                                                 case 99:
// // // //                                                     statusText = "Cancelled";
// // // //                                                     buttonColor = "error";
// // // //                                                     color = "error.main";
// // // //                                                     break;
// // // //                                                 default:
// // // //                                                     statusText = "Unknown";
// // // //                                                     buttonColor = "#68939F";
// // // //                                                     color = "#68939F";
// // // //                                             }

// // // //                                             return (
// // // //                                                 <StyledTableRow key={index}>
// // // //                                                     <StyledTableCell align="center" className={statusColorClass}>
// // // //                                                         {index + 1}
// // // //                                                     </StyledTableCell>
// // // //                                                     <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
// // // //                                                     <StyledTableCell align="left">{row.companyName}</StyledTableCell>
// // // //                                                     <StyledTableCell align="left">{row.custNameEn}</StyledTableCell>
// // // //                                                     <StyledTableCell align="left">{formatDate(row.createdDate)}</StyledTableCell>
// // // //                                                     <StyledTableCell align="right">{formatCurrency(row.amount)}</StyledTableCell>
// // // //                                                     <StyledTableCell align="right">{row.totalQTY}</StyledTableCell>
// // // //                                                     <StyledTableCell align="center">
// // // //                                                         <Box
// // // //                                                             sx={{
// // // //                                                                 borderRadius: 1,
// // // //                                                                 bgcolor: color,
// // // //                                                                 color: 'secondary.contrastText',
// // // //                                                                 px: 2,
// // // //                                                                 py: 1,
// // // //                                                                 display: 'flex',
// // // //                                                                 justifyContent: 'center',
// // // //                                                                 alignItems: 'center',
// // // //                                                                 width: 'auto',
// // // //                                                                 borderRadius: 50,
// // // //                                                             }}
// // // //                                                         >
// // // //                                                             {statusText}
// // // //                                                         </Box>
// // // //                                                     </StyledTableCell>
// // // //                                                     <StyledTableCell align="center">

// // // //                                                         {row.stepId === 10 && row.custId === customerId && (
// // // //                                                             <Button
// // // //                                                                 variant="contained"
// // // //                                                                 color="primary"
// // // //                                                                 sx={{
// // // //                                                                     width: '135px',
// // // //                                                                     height: '40px',
// // // //                                                                     font: 'normal normal bold 15px NotoSansThai',
// // // //                                                                     backgroundColor: '#68939F'
// // // //                                                                 }}
// // // //                                                                 onClick={() => {

// // // //                                                                     flagDelete(row.orderNo);

// // // //                                                                     console.log("row.custId:", row.custId);

// // // //                                                                     console.log("Row data:", row);
// // // //                                                                 }}
// // // //                                                             >
// // // //                                                                 <CloseIcon
// // // //                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
// // // //                                                                 />
// // // //                                                                 Cancel
// // // //                                                             </Button>
// // // //                                                         )}
// // // //                                                         {row.stepId === 99 && row.custId === customerId && (
// // // //                                                             <Button
// // // //                                                                 variant="contained"
// // // //                                                                 color="primary"
// // // //                                                                 sx={{
// // // //                                                                     width: '135px',
// // // //                                                                     height: '40px',
// // // //                                                                     font: 'normal normal bold 15px NotoSansThai',
// // // //                                                                     backgroundColor: '#68939F'
// // // //                                                                 }}
// // // //                                                                 onClick={() => {
// // // //                                                                     // Add your reorder logic here
// // // //                                                                     console.log("Reorder:", row.orderNo);
// // // //                                                                 }}
// // // //                                                             >
// // // //                                                                 <AutorenewIcon
// // // //                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
// // // //                                                                 />
// // // //                                                                 Reorder
// // // //                                                             </Button>
// // // //                                                         )}
// // // //                                                     </StyledTableCell>
// // // //                                                     <StyledTableCell align="center">
// // // //                                                         <Button
// // // //                                                             variant="contained"
// // // //                                                             color="warning"
// // // //                                                             sx={{
// // // //                                                                 width: '10',
// // // //                                                                 height: '40px',
// // // //                                                             }}
// // // //                                                             href={`/orderComplete/${row.orderNo}`}
// // // //                                                         >
// // // //                                                             <FilePresentIcon />
// // // //                                                         </Button>
// // // //                                                     </StyledTableCell>
// // // //                                                 </StyledTableRow>
// // // //                                             );
// // // //                                         })
// // // //                                     ) : (
// // // //                                         <Alert key="warning" variant="warning" className="text-center">
// // // //                                             Order Not Found.
// // // //                                         </Alert>
// // // //                                     )}

// // // //                                 </TableBody>
// // // //                             </Table>
// // // //                         </TableContainer>
// // // //                     )}
// // // //                 </Box>

// // // //                 <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1, ml: 5 }}>
// // // //                     {/* <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 1 }}>
// // // //                         <InputLabel>Items per page</InputLabel>
// // // //                         <Select
// // // //                             label="Items per page"
// // // //                             value={pageSize}
// // // //                             onChange={handlePageSizeChange}
// // // //                         >
// // // //                             <MenuItem value={5}>5</MenuItem>
// // // //                             <MenuItem value={10}>10</MenuItem>
// // // //                             <MenuItem value={20}>20</MenuItem>
// // // //                         </Select>
// // // //                     </FormControl> */}
// // // //                     <Pagination
// // // //                         count={Math.ceil(filteredRows.length / pageSize)}
// // // //                         page={pageNo}
// // // //                         onChange={handlePageChange}
// // // //                         color="primary"
// // // //                         sx={{ mr: 3 }}
// // // //                     />
// // // //                 </Box>


// // // //                 <Box p={5} align="center">
// // // //                     <Button variant="contained"
// // // //                         color="primary"
// // // //                         sx={{
// // // //                             font: 'normal normal bold 18px NotoSansThai',
// // // //                             width: '500px',
// // // //                             height: '40px',
// // // //                         }} href="/main">New Order</Button>
// // // //                 </Box>
// // // //             </Grid>
// // // //         </Grid>
// // // //     );
// // // // };

// // // // export default HistoryPage;

// // // //สำรอง
// // // import React, { useEffect, useState } from "react";
// // // import {
// // //     Box,
// // //     Breadcrumbs,
// // //     Container,
// // //     Divider,
// // //     Grid,
// // //     Pagination,
// // //     Typography,
// // //     Card,
// // //     CardActionArea,
// // //     CardContent,
// // //     CardMedia,
// // //     Button,
// // //     Alert,
// // //     TextField,
// // //     LinearProgress,
// // //     MenuItem,
// // //     Select,
// // //     InputLabel,
// // //     FormControl
// // // } from "@mui/material";
// // // import { styled } from '@mui/material/styles';
// // // import Table from '@mui/material/Table';
// // // import TableBody from '@mui/material/TableBody';
// // // import TableCell, { tableCellClasses } from '@mui/material/TableCell';
// // // import TableContainer from '@mui/material/TableContainer';
// // // import TableHead from '@mui/material/TableHead';
// // // import TableRow from '@mui/material/TableRow';
// // // import Paper from '@mui/material/Paper';
// // // import FilePresentIcon from '@mui/icons-material/FilePresent';
// // // import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
// // // import DiscountIcon from '@mui/icons-material/Discount';

// // // import OrderHistoryService from "../../services/OrderHistoryService";
// // // import CloseIcon from '@mui/icons-material/Close';
// // // import AutorenewIcon from '@mui/icons-material/Autorenew';
// // // import OrderComplete from "../../components/StatusOrder/OrderComplete";
// // // import OrderService from "../../services/OrderService";
// // // import ProfileService from "../../services/ProfileService";
// // // import Swal from "sweetalert2";
// // // import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// // // import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// // // import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// // // import { enGB } from 'date-fns/locale';
// // // import CartsService from "../../services/CartsService";
// // // import { useDispatch, useSelector } from "react-redux";
// // // import { unLoading, showLoading } from "../../redux/action/loadingAction";

// // // const HistoryPage = () => {
// // //     const [filter, setFilter] = useState('All');
// // //     const [rows, setRows] = useState([]);
// // //     const [loading, setLoading] = useState(true);
// // //     //const customerId = "2";
// // //     const customerId = localStorage.getItem("id");
// // //     console.log("customerId:", customerId);

// // //     const [profile, setProfile] = useState([]);

// // //     const [pageNo, setPageNo] = useState(1);
// // //     // const pageSize = 10;
// // //     const [totalCount, setTotalCount] = useState(0);

// // //     // const [pages, setPages] = useState(1);
// // //     const [pageSize, setPageSize] = useState(5);
// // //     // const[currentPage, setCurrentPage] = useState(1);

// // //     //const [searchDate, setSearchDate] = useState('');
// // //     const [searchStartDate, setSearchStartDate] = useState('');
// // //     const [searchEndDate, setSearchEndDate] = useState('');
// // //     const [searchOrderNo, setSearchOrderNo] = useState('');

// // //     const handleFilterChange = (status) => {
// // //         setFilter(status);
// // //         setPageNo(1); // รีเซ็ตหน้าเป็นหน้าแรกเมื่อเปลี่ยนฟิลเตอร์
// // //     };

// // //     const handlePageChange = (event, value) => {
// // //         setPageNo(value);
// // //     }

// // //     const handlePageSizeChange = (event) => {
// // //         setPageSize(event.target.value);
// // //         setPageNo(1);
// // //     }

// // //     useEffect(() => {
// // //         console.log("Customer ID2:", customerId); // ตรวจสอบค่าของ customerId
// // //         fetchData2();
// // //     }, [customerId]);

// // //     const fetchData2 = async () => {
// // //         try {
// // //             const response = await ProfileService.getProfileByCustomerId(customerId);
// // //             if (response) {
// // //                 console.log("Fetched Profile Data:", response); // ดูข้อมูลที่ได้จาก API
// // //                 setProfile(response.data); // ตั้งค่า Profile
// // //                 // console.log("profile data:", profile);
// // //             } else {
// // //                 console.log("No profile data found for customerId:", customerId);
// // //             }
// // //         } catch (error) {
// // //             console.error("Error fetching profile data:", error);
// // //         } finally {
// // //             setLoading(false);
// // //         }
// // //     };

// // //     const fetchData = async () => {
// // //         try {
// // //             const response = await OrderHistoryService.findByCustomerId(customerId);
// // //             console.log("Fetched data:", response); // เพิ่มการ log ข้อมูลที่ได้
// // //             setRows(response);
// // //             setTotalCount(response.length);
// // //         } catch (error) {
// // //             console.error("Error fetching data:", error);
// // //         } finally {
// // //             setLoading(false);
// // //         }
// // //     };

// // //     useEffect(() => {
// // //         console.log("Customer ID1:", customerId); // ตรวจสอบค่าของ customerId
// // //         fetchData();
// // //     }, [customerId, filter, pageNo, pageSize]);

// // //     const flagDelete = async (orderNo) => {
// // //         try {
// // //             const result = await Swal.fire({
// // //                 title: "Are you sure?",
// // //                 text: "You won't be able to revert this!",
// // //                 icon: "warning",
// // //                 showCancelButton: true,
// // //                 confirmButtonColor: "#3085d6",
// // //                 cancelButtonColor: "#d33",
// // //                 confirmButtonText: "Yes, delete it!",
// // //             });

// // //             if (result.isConfirmed) {
// // //                 const response = await OrderService.flagDelete(orderNo);
// // //                 console.log(`response:`, response);

// // //                 if (response.status === 200) {
// // //                     Swal.fire("Deleted!", "Your order has been canceled.", "success");
// // //                     // Refresh data or update state here
// // //                     fetchData();
// // //                 } else {
// // //                     Swal.fire("Error", "Failed to cancel the order. Please try again.", "error");
// // //                 }
// // //                 //return response;

// // //             }
// // //         } catch (error) {
// // //             Swal.fire("Error", "An error occurred while canceling the order.", "error");
// // //             console.error(`Error flagging order ${orderNo} for deletion:`, error);
// // //         }
// // //     };

// // //     const pharse = [
// // //         { id: '1', point: 20000, disCount: 40, pointStat: 1, setPoint: 1 },
// // //         { id: '2', point: 25000, disCount: 50, pointStat: 20000, setPoint: 1 },
// // //         { id: '3', point: 20000, disCount: 40, pointStat: 1, setPoint: 2 },
// // //         { id: '4', point: 25000, disCount: 50, pointStat: 20000, setPoint: 2 },
// // //     ];
// // //     const value = 20001;

// // //     const getSortPointStat = (pharse, value) => {
// // //         const items = pharse
// // //             .filter(item => item.pointStat < value)
// // //             .sort((a, b) => b.pointStat - a.pointStat);

// // //         return items.length > 0 ? items[0] : null;
// // //     };

// // //     const item = getSortPointStat(pharse, value);
// // //     const totPoint = item.point;
// // //     const totDisCount = item.disCount;

// // //     const valuePoint = parseInt(value, 10);
// // //     const valueMaxPoint = parseInt(totPoint, 10);

// // //     let percenPoint = 0;

// // //     if (valueMaxPoint !== 0) {
// // //         percenPoint = (valuePoint / valueMaxPoint) * 100;
// // //     } if (valuePoint > valueMaxPoint) {
// // //         percenPoint = 100;
// // //     }
// // //     const percentagePoint = percenPoint;

// // //     if (searchStartDate && searchEndDate) {
// // //         const startDate = new Date(searchStartDate);
// // //         const endDate = new Date(searchEndDate);

// // //         if (startDate > endDate) {
// // //             alert("Start date must not be greater than End date.");
// // //             //return []; 
// // //         }
// // //     }

// // //     const filteredRows = rows.filter(row => {
// // //         const matchesFilter = filter === 'All' ||
// // //             (filter === 'Pending' && row.stepId === 10) ||
// // //             (filter === 'Received' && row.stepId === 20) ||
// // //             (filter === 'Approved' && row.stepId === 50) ||
// // //             (filter === 'Canceled' && row.stepId === 99);

// // //         // แปลง orderDate เป็นรูปแบบ YYYY-MM-DD
// // //         const [year, month, day] = row.createdDate.split(' ')[0].split('-');
// // //         const orderDate = new Date(year, month - 1, day);

// // //         // แปลง searchStartDate และ searchEndDate เป็น Date object
// // //         const startDate = searchStartDate ? new Date(searchStartDate) : null;
// // //         const endDate = searchEndDate ? new Date(searchEndDate) : null;

// // //         const matchesStartDate = !startDate || orderDate >= startDate;
// // //         const matchesEndDate = !endDate || orderDate <= endDate;
// // //         const matchesOrderNo = searchOrderNo === '' || row.orderNo.includes(searchOrderNo);
// // //         const matchesCompany = searchCompany === '' || row.companyName.includes(searchCompany);

// // //         return matchesFilter && matchesStartDate && matchesEndDate && matchesOrderNo && matchesCompany;
// // //     });
// // //     const paginatedRows = filteredRows.slice((pageNo - 1) * pageSize, pageNo * pageSize);

// // //     console.log("Rows data:", rows);

// // //     const formatDate = (dateString) => {
// // //         const [year, month, day] = dateString.split(' ')[0].split('-');
// // //         const time = dateString.split(' ')[1];
// // //         return `${day}-${month}-${year} ${time}`;
// // //     };

// // //     // ฟังก์ชันสำหรับจัดรูปแบบจำนวนเงิน
// // //     const formatCurrency = (amount) => {
// // //         return Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
// // //     };

// // //     const StyledTableCell = styled(TableCell)(({ theme }) => ({
// // //         [`&.${tableCellClasses.head}`]: {
// // //             backgroundColor: '#68939F',
// // //             color: theme.palette.common.white,
// // //             font: 'normal normal bold 18px NotoSansThai'
// // //         },
// // //         [`&.${tableCellClasses.body}`]: {
// // //             font: 'normal normal bold 16px NotoSansThai',
// // //             color: '#254151'
// // //         },
// // //     }));

// // //     const StyledTableRow = styled(TableRow)(({ theme }) => ({
// // //         '&:nth-of-type(odd)': {
// // //         },
// // //         '&:last-child td, &:last-child th': {
// // //             border: 0,
// // //         },
// // //     }));

// // //     const handleReOrder = async (orderNo) => {
// // //         if (cartQuantity > 0) {
// // //             Swal.fire({
// // //                 icon: "warning",
// // //                 title: "Warning",
// // //                 text: "กรุณายืนยันสินค้าในตะกร้าก่อน!",
// // //                 confirmButtonText: "OK",
// // //             }).then((result) => {
// // //                 if (result.isConfirmed) {
// // //                 }
// // //             });
// // //         } else {
// // //             try {
// // //                 const result = await Swal.fire({
// // //                     title: "Do you want to Re-Order?",
// // //                     showDenyButton: true,
// // //                     showCancelButton: true,
// // //                     confirmButtonText: "Confirm",
// // //                     denyButtonText: `Don't Confirm`
// // //                 });
// // //                 if (result.isConfirmed) {
// // //                     let oldOrder;
// // //                     dispatch(showLoading());
// // //                     await OrderService.getOrderByOrderNo(customerId, orderNo).then(async (res) => {
// // //                         oldOrder = res.data;
// // //                         console.log("Old Order : ", oldOrder);
// // //                         await CartsService.reOrder(customerId, oldOrder).then((res) => {
// // //                             dispatch(unLoading());
// // //                             Swal.fire({
// // //                                 icon: "success",
// // //                                 title: "Success",
// // //                                 text: "ดำเนินการเสร็จสิ้น!",
// // //                                 confirmButtonText: "OK",
// // //                             }).then((result) => {
// // //                                 if (result.isConfirmed) {      
// // //                                     window.location.href = `/shoppingcart`;
// // //                                 }
// // //                             });
// // //                         })
// // //                     }).catch((err) => {
// // //                         dispatch(unLoading());
// // //                         console.log(err);
// // //                     });
// // //                 } else if (result.isDenied) {
// // //                     dispatch(unLoading());
// // //                     Swal.fire("Changes are not Re-Order", "", "info");
// // //                 }
// // //             } catch (error) {
// // //                 dispatch(unLoading());
// // //                 console.error('Error Re-Order item:', error);
// // //                 Swal.fire('Failed to Re-Order item', '', 'error');
// // //             }
// // //         }
// // //     }

// // //     console.log(cartQuantity)

// // //     return (
// // //         <Grid container lg={12} sx={{ minHeight: "100vh" }}>
// // //             <Grid item lg={2} mt={5} p={1}>
// // //                 <Box sx={{ display: "flex", margin: "auto", flexDirection: "column" }}>
// // //                     {profile && ( // Check if profile is not null before rendering
// // //                         <Box sx={{ position: 'relative' }}>
// // //                             <CardMedia
// // //                                 sx={{
// // //                                     width: '100%',
// // //                                     maxWidth: 200,
// // //                                     maxHeight: 200,
// // //                                     height: 'auto',


// // //                                     border: '11px solid #003F51',
// // //                                     opacity: 1,
// // //                                     borderRadius: 50,
// // //                                     display: 'flex',
// // //                                     alignItems: 'center',
// // //                                     justifyContent: 'center',
// // //                                     margin: '0 auto', // Center the image horizontally
// // //                                 }}
// // //                                 component="img"
// // //                                 image="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
// // //                             />
// // //                             <CardContent sx={{ my: 1 }}>
// // //                                 <Box sx={{ my: 1 }}>
// // //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} ><CardGiftcardIcon /> {value} / {totPoint}</Typography>
// // //                                     <Typography sx={{ color: 'red', font: 'normal normal bold 18px NotoSansThai' }} ><DiscountIcon /> Discount {totDisCount} %</Typography>
// // //                                     <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
// // //                                         <Box sx={{ my: 2, width: '100%', mr: 1, position: 'relative' }}>
// // //                                             <LinearProgress
// // //                                                 variant="determinate"
// // //                                                 value={percentagePoint}
// // //                                                 sx={{ height: '20px', borderRadius: 50 }}
// // //                                             />
// // //                                             <Box
// // //                                                 sx={{
// // //                                                     top: 0,
// // //                                                     left: 0,
// // //                                                     bottom: 0,
// // //                                                     right: 0,
// // //                                                     position: 'absolute',
// // //                                                     display: 'flex',
// // //                                                     alignItems: 'center',
// // //                                                     justifyContent: 'center',
// // //                                                 }}
// // //                                             >
// // //                                                 <Typography variant="body2" sx={{ color: 'white', font: 'normal normal bold 16px NotoSansThai' }} >{`${percentagePoint.toFixed(0)}%`}</Typography>
// // //                                             </Box>
// // //                                         </Box>
// // //                                     </Box>
// // //                                 </Box>
// // //                                 <Box sx={{ my: 5 }}>
// // //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{`${profile.custNameEn}`} {`${profile.custSurnameEn}`}</Typography>
// // //                                 </Box>
// // //                                 <Box sx={{ my: 3 }}>
// // //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.location}</Typography>
// // //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.district}</Typography>
// // //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.province}</Typography>
// // //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.postCode}</Typography>
// // //                                 </Box>
// // //                                 <Box sx={{ my: 3 }}>
// // //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{profile.phoneNo}</Typography>
// // //                                 </Box>
// // //                             </CardContent>
// // //                         </Box>
// // //                     )}
// // //                 </Box>
// // //             </Grid>
// // //             <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />
// // //             <Grid item lg={9.7}>
// // //                 {/* ปกติ p=5 แต่ปรับ */}
// // //                 <Box p={1} sx={{ ml: 5, mt: 5 }}>
// // //                     <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
// // //                 </Box>

// // //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', ml: 5, mb: 5 }}>
// // //                     <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
// // //                         <Button
// // //                             variant={filter === 'All' ? 'contained' : 'text'}
// // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // //                             onClick={() => handleFilterChange('All')}
// // //                         >
// // //                             All
// // //                         </Button>
// // //                         <Button
// // //                             variant={filter === 'Pending' ? 'contained' : 'text'}
// // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // //                             onClick={() => handleFilterChange('Pending')}
// // //                         >
// // //                             Pending
// // //                         </Button>
// // //                         <Button
// // //                             variant={filter === 'Received' ? 'contained' : 'text'}
// // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // //                             onClick={() => handleFilterChange('Received')}
// // //                         >
// // //                             Received
// // //                         </Button>
// // //                         <Button
// // //                             variant={filter === 'Approved' ? 'contained' : 'text'}
// // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // //                             onClick={() => handleFilterChange('Approved')}
// // //                         >
// // //                             Approved
// // //                         </Button>
// // //                         <Button
// // //                             variant={filter === 'Canceled' ? 'contained' : 'text'}
// // //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// // //                             onClick={() => handleFilterChange('Canceled')}
// // //                         >
// // //                             Cancelled
// // //                         </Button>
// // //                     </Box>
// // //                     <Box>
// // //                         <Alert
// // //                             icon={false}
// // //                             severity="info"
// // //                             sx={{
// // //                                 backgroundColor: "#F1F1F1",
// // //                                 borderRadius: "15px 15px 15px 15px",
// // //                                 display: "flex",
// // //                                 justifyContent: "center", //จัดแกน x
// // //                                 alignItems: "center", //จัดแกน y
// // //                                 mr: 5,
// // //                                 ml: 5,
// // //                             }}
// // //                         >
// // //                             <Typography
// // //                                 sx={{
// // //                                     color: "orange",
// // //                                     font: "bold 16px NotoSansThai",
// // //                                     mt: 1,
// // //                                     padding: "5px"

// // //                                 }}
// // //                                 align="left"
// // //                             >
// // //                                 NOTE <br></br>

// // //                                 <Typography sx={{
// // //                                     color: "#003F51",
// // //                                     font: "normal 14px NotoSansThai",
// // //                                     padding: "5px"

// // //                                 }}>
// // //                                     1.If you wish to change an order that has already been placed. <br></br>
// // //                                     When the order is in the "Pending" stage, you must click the "Cancel" button.
// // //                                     <br></br>
// // //                                     <br></br>
// // //                                     2.The order status will change to "Cancelled" and there will be a "Reorder" button. <br></br>
// // //                                     When you click this button, a new, equivalent order will be created using the order detail data.

// // //                                 </Typography>
// // //                             </Typography>
// // //                         </Alert>
// // //                     </Box>
// // //                 </Box>

// // //                 {/* Search Bar */}
// // //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml: 5 }}>
// // //                     {/* <Typography sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', border:2, borderColor:'grey', ml:5}}>Search by Date Created
// // //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', ml:5}}> */}
// // //                     <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
// // //                         <LocalizationProvider dateAdapter={AdapterDateFns} locale={enGB}>
// // //                             <DatePicker
// // //                                 label="Start Date"
// // //                                 value={searchStartDate}
// // //                                 onChange={(newDate) => setSearchStartDate(newDate)}
// // //                                 renderInput={(params) => <TextField {...params} />}
// // //                                 sx={{ marginRight: '16px' }}
// // //                             />
// // //                             <DatePicker
// // //                                 label="End Date"
// // //                                 value={searchEndDate}
// // //                                 onChange={(newDate) => setSearchEndDate(newDate)}
// // //                                 renderInput={(params) => <TextField {...params} />}
// // //                             />
// // //                         </LocalizationProvider>
// // //                     </Box>
// // //                     {/* <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', mr: 5 }}>
// // //                         <TextField
// // //                             label="Search by Order ID"
// // //                             value={searchOrderNo}
// // //                             onChange={(e) => setSearchOrderNo(e.target.value)}

// // //                             variant="outlined"
// // //                         />

// // //                     </Box> */}

// // //                 </Box>
// // //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml: 5 }}>
// // //                     {/* <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
// // //                         <TextField
// // //                             label="Search by Order ID"
// // //                             value={searchOrderNo}
// // //                             onChange={(e) => setSearchOrderNo(e.target.value)}

// // //                             variant="outlined"
// // //                         />

// // //                     </Box>
// // //                     <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, ml: 5 }}>
// // //                         <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 5 }}>
// // //                             <InputLabel>Items per page</InputLabel>
// // //                             <Select
// // //                                 label="Items per page"
// // //                                 value={pageSize}
// // //                                 onChange={handlePageSizeChange}
// // //                             >
// // //                                 <MenuItem value={5}>5</MenuItem>
// // //                                 <MenuItem value={10}>10</MenuItem>
// // //                                 <MenuItem value={20}>20</MenuItem>
// // //                             </Select>
// // //                         </FormControl>
// // //                         {/* <Pagination
// // //                             count={Math.ceil(filteredRows.length / pageSize)}
// // //                             page={pageNo}
// // //                             onChange={handlePageChange}
// // //                             color="primary"
// // //                             sx={{ mr: 3 }}
// // //                         />
// // //                         </box> */}


// // //                     <Box sx={{ display: 'flex', justifyContent: 'flex-start', mt: 3, ml: 1 }}>
// // //                         <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 1 }}>
// // //                             <InputLabel>Items per page</InputLabel>
// // //                             <Select
// // //                                 label="Items per page"
// // //                                 value={pageSize}
// // //                                 onChange={handlePageSizeChange}
// // //                             >
// // //                                 <MenuItem value={5}>5</MenuItem>
// // //                                 <MenuItem value={10}>10</MenuItem>
// // //                                 <MenuItem value={20}>20</MenuItem>
// // //                             </Select>
// // //                         </FormControl>

// // //                     </Box>

// // //                     <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
// // //                         <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
// // //                         <TextField
// // //                             label="Search by Order ID"
// // //                             value={searchOrderNo}
// // //                             onChange={(e) => setSearchOrderNo(e.target.value)}

// // //                             variant="outlined"
// // //                         />

// // //                     </Box>
// // //                     <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', mr: 5 }}>
// // //                         <TextField
// // //                             label="Search by Company name"
// // //                             value={searchCompany}
// // //                             onChange={(e) => setSearchCompany(e.target.value)}

// // //                             variant="outlined"
// // //                         />

// // //                     </Box>
// // //                     </Box>
                    

// // //                 </Box>


// // //                 <Box p={5}>
// // //                     {loading ? (
// // //                         <LinearProgress /> //ต้องแก้เป็น show loading
// // //                     ) : (
// // //                         <TableContainer component={Paper}>
// // //                             <Table sx={{ minWidth: 700 }} aria-label="customized table">
// // //                                 <TableHead>
// // //                                     <TableRow>
// // //                                         <StyledTableCell align="center">#</StyledTableCell>
// // //                                         <StyledTableCell align="left">Order ID</StyledTableCell>
// // //                                         <StyledTableCell align="left">Company name</StyledTableCell>
// // //                                         <StyledTableCell align="left">User name</StyledTableCell>
// // //                                         <StyledTableCell align="left">Date Created</StyledTableCell>
// // //                                         <StyledTableCell align="left">Total (฿)</StyledTableCell>
// // //                                         <StyledTableCell align="center">Total QTY</StyledTableCell>
// // //                                         <StyledTableCell align="center">Status</StyledTableCell>
// // //                                         <StyledTableCell align="center">Action</StyledTableCell>
// // //                                         <StyledTableCell align="center">Detail</StyledTableCell>
// // //                                     </TableRow>
// // //                                 </TableHead>
// // //                                 <TableBody>
// // //                                     {filteredRows.length > 0 ? (
// // //                                         paginatedRows.map((row, index) => {
// // //                                             let statusText = "";
// // //                                             let statusColorClass = "";
// // //                                             let buttonColor = "primary";
// // //                                             let color = "";

// // //                                             switch (row.stepId) { // ใช้ stepId ในการ map สถานะ
// // //                                                 case 10:
// // //                                                     statusText = "Pending";
// // //                                                     buttonColor = "#68939F";
// // //                                                     color = "#A4A4A4";
// // //                                                     break;
// // //                                                 case 20:
// // //                                                     statusText = "Received";
// // //                                                     buttonColor = "#68939F";
// // //                                                     color = "#E6B100";
// // //                                                     break;
// // //                                                 case 50:
// // //                                                     statusText = "Approved";
// // //                                                     buttonColor = "success";
// // //                                                     color = "success.main";
// // //                                                     break;
// // //                                                 case 99:
// // //                                                     statusText = "Cancelled";
// // //                                                     buttonColor = "error";
// // //                                                     color = "error.main";
// // //                                                     break;
// // //                                                 default:
// // //                                                     statusText = "Unknown";
// // //                                                     buttonColor = "#68939F";
// // //                                                     color = "#68939F";
// // //                                             }

// // //                                             return (
// // //                                                 <StyledTableRow key={index}>
// // //                                                     <StyledTableCell align="center" className={statusColorClass}>
// // //                                                         {index + 1}
// // //                                                     </StyledTableCell>
// // //                                                     <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
// // //                                                     <StyledTableCell align="left">{row.companyName}</StyledTableCell>
// // //                                                     <StyledTableCell align="left">{row.custNameEn}</StyledTableCell>
// // //                                                     <StyledTableCell align="left">{formatDate(row.createdDate)}</StyledTableCell>
// // //                                                     <StyledTableCell align="right">{formatCurrency(row.amount)}</StyledTableCell>
// // //                                                     <StyledTableCell align="right">{row.totalQTY}</StyledTableCell>
// // //                                                     <StyledTableCell align="center">
// // //                                                         <Box
// // //                                                             sx={{
// // //                                                                 borderRadius: 1,
// // //                                                                 bgcolor: color,
// // //                                                                 color: 'secondary.contrastText',
// // //                                                                 px: 2,
// // //                                                                 py: 1,
// // //                                                                 display: 'flex',
// // //                                                                 justifyContent: 'center',
// // //                                                                 alignItems: 'center',
// // //                                                                 width: 'auto',
// // //                                                                 borderRadius: 50,
// // //                                                             }}
// // //                                                         >
// // //                                                             {statusText}
// // //                                                         </Box>
// // //                                                     </StyledTableCell>
// // //                                                     <StyledTableCell align="center">

// // //                                                         {row.stepId === 10 && row.custId === customerId && (
// // //                                                             <Button
// // //                                                                 variant="contained"
// // //                                                                 color="primary"
// // //                                                                 sx={{
// // //                                                                     width: '135px',
// // //                                                                     height: '40px',
// // //                                                                     font: 'normal normal bold 15px NotoSansThai',
// // //                                                                     backgroundColor: '#68939F'
// // //                                                                 }}
// // //                                                                 onClick={() => {

// // //                                                                     flagDelete(row.orderNo);

// // //                                                                     console.log("row.custId:", row.custId);

// // //                                                                     console.log("Row data:", row);
// // //                                                                 }}
// // //                                                             >
// // //                                                                 <CloseIcon
// // //                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
// // //                                                                 />
// // //                                                                 Cancel
// // //                                                             </Button>
// // //                                                         )}
// // //                                                         {row.stepId === 99 && row.custId === customerId && (
// // //                                                             <Button
// // //                                                                 variant="contained"
// // //                                                                 color="primary"
// // //                                                                 sx={{
// // //                                                                     width: '135px',
// // //                                                                     height: '40px',
// // //                                                                     font: 'normal normal bold 15px NotoSansThai',
// // //                                                                     backgroundColor: '#68939F'
// // //                                                                 }}
// // //                                                                 onClick={() => {
// // //                                                                     handleReOrder(row.orderNo);
// // //                                                                     console.log("Reorder:", row.orderNo);
// // //                                                                 }}
// // //                                                             >
// // //                                                                 <AutorenewIcon
// // //                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
// // //                                                                 />
// // //                                                                 Reorder
// // //                                                             </Button>
// // //                                                         )}
// // //                                                     </StyledTableCell>
// // //                                                     <StyledTableCell align="center">
// // //                                                         <Button
// // //                                                             variant="contained"
// // //                                                             color="warning"
// // //                                                             sx={{
// // //                                                                 width: '10',
// // //                                                                 height: '40px',
// // //                                                             }}
// // //                                                             href={`history/${row.orderNo}`}
// // //                                                         >
// // //                                                             <FilePresentIcon />
// // //                                                         </Button>
// // //                                                     </StyledTableCell>
// // //                                                 </StyledTableRow>
// // //                                             );
// // //                                         })
// // //                                     ) : (
// // //                                         <Alert key="warning" variant="warning" className="text-center">
// // //                                             Order Not Found.
// // //                                         </Alert>
// // //                                     )}

// // //                                 </TableBody>
// // //                             </Table>
// // //                         </TableContainer>
// // //                     )}
// // //                 </Box>

// // //                 <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1, ml: 5 }}>
// // //                     {/* <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 1 }}>
// // //                         <InputLabel>Items per page</InputLabel>
// // //                         <Select
// // //                             label="Items per page"
// // //                             value={pageSize}
// // //                             onChange={handlePageSizeChange}
// // //                         >
// // //                             <MenuItem value={5}>5</MenuItem>
// // //                             <MenuItem value={10}>10</MenuItem>
// // //                             <MenuItem value={20}>20</MenuItem>
// // //                         </Select>
// // //                     </FormControl> */}
// // //                     <Pagination
// // //                         count={Math.ceil(filteredRows.length / pageSize)}
// // //                         page={pageNo}
// // //                         onChange={handlePageChange}
// // //                         color="primary"
// // //                         sx={{ mr: 3 }}
// // //                     />
// // //                 </Box>


// // //                 <Box p={5} align="center">
// // //                     <Button variant="contained"
// // //                         color="primary"
// // //                         sx={{
// // //                             font: 'normal normal bold 18px NotoSansThai',
// // //                             width: '500px',
// // //                             height: '40px',
// // //                         }} href="/main">New Order</Button>
// // //                 </Box>
// // //             </Grid>
// // //         </Grid>
// // //     );
// // // };

// // // export default HistoryPage;
// // //สำรองแบบรวมค้นหา
// // import React, { useEffect, useState } from "react";
// // import {
// //     Box,
// //     Breadcrumbs,
// //     Container,
// //     Divider,
// //     Grid,
// //     Pagination,
// //     Typography,
// //     Card,
// //     CardActionArea,
// //     CardContent,
// //     CardMedia,
// //     Button,
// //     Alert,
// //     TextField,
// //     LinearProgress,
// //     MenuItem,
// //     Select,
// //     InputLabel,
// //     FormControl,
// //     CircularProgress,
// //     Autocomplete
// // } from "@mui/material";
// // import { styled } from '@mui/material/styles';
// // import Table from '@mui/material/Table';
// // import TableBody from '@mui/material/TableBody';
// // import TableCell, { tableCellClasses } from '@mui/material/TableCell';
// // import TableContainer from '@mui/material/TableContainer';
// // import TableHead from '@mui/material/TableHead';
// // import TableRow from '@mui/material/TableRow';
// // import Paper from '@mui/material/Paper';
// // import FilePresentIcon from '@mui/icons-material/FilePresent';
// // import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
// // import DiscountIcon from '@mui/icons-material/Discount';

// // import OrderHistoryService from "../../services/OrderHistoryService";
// // import CloseIcon from '@mui/icons-material/Close';
// // import AutorenewIcon from '@mui/icons-material/Autorenew';
// // import OrderComplete from "../../components/StatusOrder/OrderComplete";
// // import OrderService from "../../services/OrderService";
// // import ProfileService from "../../services/ProfileService";
// // import Swal from "sweetalert2";
// // import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// // import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// // import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// // import { enGB } from 'date-fns/locale';
// // import CartsService from "../../services/CartsService";
// // import { useDispatch, useSelector } from "react-redux";
// // import { unLoading, showLoading } from "../../redux/action/loadingAction";

// // const HistoryPage = () => {
// //     const [filter, setFilter] = useState('All');
// //     const [rows, setRows] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     //const customerId = "2";
// //     const customerId = localStorage.getItem("id");
// //     console.log("customerId:", customerId);

// //     const [profile, setProfile] = useState([]);

// //     const [pageNo, setPageNo] = useState(1);
// //     // const pageSize = 10;
// //     const [totalCount, setTotalCount] = useState(0);

// //     // const [pages, setPages] = useState(1);
// //     const [pageSize, setPageSize] = useState(5);
// //     // const[currentPage, setCurrentPage] = useState(1);

// //     //const [searchDate, setSearchDate] = useState('');
// //     const [searchStartDate, setSearchStartDate] = useState('');
// //     const [searchEndDate, setSearchEndDate] = useState('');
// //     const [searchOrderNo, setSearchOrderNo] = useState('');
// //     const [searchCompany, setSearchCompany] = useState('');
// //     const [companies, setCompanies] = useState([]);
// //     const [searchCustnameEn, setSearchCustnameEn] = useState('');
// //     const [searchData, setSearchData] = useState('');
// //     const cartQuantity = useSelector((state) => state.cart.quantity);
// //     const dispatch = useDispatch();

// //     const handleFilterChange = (status) => {
// //         setFilter(status);
// //         setPageNo(1); // รีเซ็ตหน้าเป็นหน้าแรกเมื่อเปลี่ยนฟิลเตอร์
// //     };

// //     const handlePageChange = (event, value) => {
// //         setPageNo(value);
// //     }

// //     const handlePageSizeChange = (event) => {
// //         setPageSize(event.target.value);
// //         setPageNo(1);
// //     }

// //     const handleCompanyChange = (event) => {
// //         setSearchCompany(event.target.value);
// //     }

// //     const fetchCompanies = async () => {
// //         setLoading(true);
// //         try {
// //             const response = await fetch('http://localhost:3007/api/companies'); // Update with your backend API URL
// //             const data = await response.json();
// //             setCompanies(data);
// //         } catch (error) {
// //             console.error("Error fetching companies:", error);
// //         } finally {
// //             setLoading(false);
// //         }
// //     };

// //     useEffect(() => {
// //         fetchCompanies();
// //     }, []);


// //     useEffect(() => {
// //         console.log("Customer ID2:", customerId); // ตรวจสอบค่าของ customerId
// //         fetchData2();
// //     }, [customerId]);

// //     const fetchData2 = async () => {
// //         try {
// //             const response = await ProfileService.getProfileByCustomerId(customerId);
// //             if (response) {
// //                 console.log("Fetched Profile Data:", response); // ดูข้อมูลที่ได้จาก API
// //                 setProfile(response.data); // ตั้งค่า Profile
// //                 // console.log("profile data:", profile);
// //             } else {
// //                 console.log("No profile data found for customerId:", customerId);
// //             }
// //         } catch (error) {
// //             console.error("Error fetching profile data:", error);
// //         } finally {
// //             setLoading(false);
// //         }
// //     };

// //     const fetchData = async () => {
// //         try {
// //             const response = await OrderHistoryService.findByCustomerId(customerId);
// //             console.log("Fetched data:", response); // เพิ่มการ log ข้อมูลที่ได้
// //             setRows(response);
// //             setTotalCount(response.length);
// //         } catch (error) {
// //             console.error("Error fetching data:", error);
// //         } finally {
// //             setLoading(false);
// //         }
// //     };

// //     useEffect(() => {
// //         console.log("Customer ID1:", customerId); // ตรวจสอบค่าของ customerId
// //         fetchData();
// //     }, [customerId, filter, pageNo, pageSize]);

// //     const flagDelete = async (orderNo) => {
// //         try {
// //             const result = await Swal.fire({
// //                 title: "Are you sure?",
// //                 text: "You won't be able to revert this!",
// //                 icon: "warning",
// //                 showCancelButton: true,
// //                 confirmButtonColor: "#3085d6",
// //                 cancelButtonColor: "#d33",
// //                 confirmButtonText: "Yes, delete it!",
// //             });

// //             if (result.isConfirmed) {
// //                 const response = await OrderService.flagDelete(orderNo);
// //                 console.log(`response:`, response);

// //                 if (response.status === 200) {
// //                     Swal.fire("Deleted!", "Your order has been canceled.", "success");
// //                     // Refresh data or update state here
// //                     fetchData();
// //                 } else {
// //                     Swal.fire("Error", "Failed to cancel the order. Please try again.", "error");
// //                 }
// //                 //return response;

// //             }
// //         } catch (error) {
// //             Swal.fire("Error", "An error occurred while canceling the order.", "error");
// //             console.error(`Error flagging order ${orderNo} for deletion:`, error);
// //         }
// //     };

// //     const pharse = [
// //         { id: '1', point: 20000, disCount: 40, pointStat: 1, setPoint: 1 },
// //         { id: '2', point: 25000, disCount: 50, pointStat: 20000, setPoint: 1 },
// //         { id: '3', point: 20000, disCount: 40, pointStat: 1, setPoint: 2 },
// //         { id: '4', point: 25000, disCount: 50, pointStat: 20000, setPoint: 2 },
// //     ];
// //     const value = 20001;

// //     const getSortPointStat = (pharse, value) => {
// //         const items = pharse
// //             .filter(item => item.pointStat < value)
// //             .sort((a, b) => b.pointStat - a.pointStat);

// //         return items.length > 0 ? items[0] : null;
// //     };

// //     const item = getSortPointStat(pharse, value);
// //     const totPoint = item.point;
// //     const totDisCount = item.disCount;

// //     const valuePoint = parseInt(value, 10);
// //     const valueMaxPoint = parseInt(totPoint, 10);

// //     let percenPoint = 0;

// //     if (valueMaxPoint !== 0) {
// //         percenPoint = (valuePoint / valueMaxPoint) * 100;
// //     } if (valuePoint > valueMaxPoint) {
// //         percenPoint = 100;
// //     }
// //     const percentagePoint = percenPoint;

// //     if (searchStartDate && searchEndDate) {
// //         const startDate = new Date(searchStartDate);
// //         const endDate = new Date(searchEndDate);

// //         if (startDate > endDate) {
// //             alert("Start date must not be greater than End date.");
// //             //return []; 
// //         }
// //     }

// //     const filteredRows = rows.filter(row => {
// //         const matchesFilter = filter === 'All' ||
// //             (filter === 'Pending' && row.stepId === 10) ||
// //             (filter === 'Received' && row.stepId === 20) ||
// //             (filter === 'Approved' && row.stepId === 50) ||
// //             (filter === 'Canceled' && row.stepId === 99);

// //         // แปลง orderDate เป็นรูปแบบ YYYY-MM-DD
// //         const [year, month, day] = row.createdDate.split(' ')[0].split('-');
// //         const orderDate = new Date(year, month - 1, day);

// //         // แปลง searchStartDate และ searchEndDate เป็น Date object
// //         const startDate = searchStartDate ? new Date(searchStartDate) : null;
// //         const endDate = searchEndDate ? new Date(searchEndDate) : null;

// //         const matchesStartDate = !startDate || orderDate >= startDate;
// //         const matchesEndDate = !endDate || orderDate <= endDate;

// //         // const matchesOrderNo = searchOrderNo === '' || row.orderNo.includes(searchOrderNo) ;
// //         // //|| searchCompany === '' || row.companyName.includes(searchCompany) || searchCustnameEn === '' || row.custNameEn.includes(searchCustnameEn);
// //         // const matchesCompany = searchCompany === '' || row.companyName.includes(searchCompany);

// //         // Check if the search query matches any of the relevant fields
// //         const matchesSearchData = searchData === '' ||
// //             row.orderNo.includes(searchData) ||
// //             row.companyName.includes(searchData) ||
// //             row.custNameEn.includes(searchData);

// //         return matchesFilter && matchesStartDate && matchesEndDate && matchesSearchData;
// //     });
// //     const paginatedRows = filteredRows.slice((pageNo - 1) * pageSize, pageNo * pageSize);

// //     console.log("Rows data:", rows);

// //     const formatDate = (dateString) => {
// //         const [year, month, day] = dateString.split(' ')[0].split('-');
// //         const time = dateString.split(' ')[1];
// //         return `${day}-${month}-${year} ${time}`;
// //     };

// //     // ฟังก์ชันสำหรับจัดรูปแบบจำนวนเงิน
// //     const formatCurrency = (amount) => {
// //         return Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
// //     };

// //     const StyledTableCell = styled(TableCell)(({ theme }) => ({
// //         [`&.${tableCellClasses.head}`]: {
// //             backgroundColor: '#68939F',
// //             color: theme.palette.common.white,
// //             font: 'normal normal bold 18px NotoSansThai'
// //         },
// //         [`&.${tableCellClasses.body}`]: {
// //             font: 'normal normal bold 16px NotoSansThai',
// //             color: '#254151'
// //         },
// //     }));

// //     const StyledTableRow = styled(TableRow)(({ theme }) => ({
// //         '&:nth-of-type(odd)': {
// //         },
// //         '&:last-child td, &:last-child th': {
// //             border: 0,
// //         },
// //     }));

// //     const handleReOrder = async (orderNo) => {
// //         if (cartQuantity > 0) {
// //             Swal.fire({
// //                 icon: "warning",
// //                 title: "Warning",
// //                 text: "กรุณายืนยันสินค้าในตะกร้าก่อน!",
// //                 confirmButtonText: "OK",
// //             }).then((result) => {
// //                 if (result.isConfirmed) {
// //                 }
// //             });
// //         } else {
// //             try {
// //                 const result = await Swal.fire({
// //                     title: "Do you want to Re-Order?",
// //                     showDenyButton: true,
// //                     showCancelButton: true,
// //                     confirmButtonText: "Confirm",
// //                     denyButtonText: `Don't Confirm`
// //                 });
// //                 if (result.isConfirmed) {
// //                     let oldOrder;
// //                     dispatch(showLoading());
// //                     await OrderService.getOrderByOrderNo(customerId, orderNo).then(async (res) => {
// //                         oldOrder = res.data;
// //                         console.log("Old Order : ", oldOrder);
// //                         await CartsService.reOrder(customerId, oldOrder).then((res) => {
// //                             dispatch(unLoading());
// //                             Swal.fire({
// //                                 icon: "success",
// //                                 title: "Success",
// //                                 text: "ดำเนินการเสร็จสิ้น!",
// //                                 confirmButtonText: "OK",
// //                             }).then((result) => {
// //                                 if (result.isConfirmed) {
// //                                     window.location.href = `/shoppingcart`;
// //                                 }
// //                             });
// //                         })
// //                     }).catch((err) => {
// //                         dispatch(unLoading());
// //                         console.log(err);
// //                     });
// //                 } else if (result.isDenied) {
// //                     dispatch(unLoading());
// //                     Swal.fire("Changes are not Re-Order", "", "info");
// //                 }
// //             } catch (error) {
// //                 dispatch(unLoading());
// //                 console.error('Error Re-Order item:', error);
// //                 Swal.fire('Failed to Re-Order item', '', 'error');
// //             }
// //         }
// //     }

// //     console.log(cartQuantity)

// //     return (
// //         <Grid container lg={12} sx={{ minHeight: "100vh" }}>
// //             <Grid item lg={2} mt={5} p={1}>
// //                 <Box sx={{ display: "flex", margin: "auto", flexDirection: "column" }}>
// //                     {profile && ( // Check if profile is not null before rendering
// //                         <Box sx={{ position: 'relative' }}>
// //                             <CardMedia
// //                                 sx={{
// //                                     width: '100%',
// //                                     maxWidth: 200,
// //                                     maxHeight: 200,
// //                                     height: 'auto',


// //                                     border: '11px solid #003F51',
// //                                     opacity: 1,
// //                                     borderRadius: 50,
// //                                     display: 'flex',
// //                                     alignItems: 'center',
// //                                     justifyContent: 'center',
// //                                     margin: '0 auto', // Center the image horizontally
// //                                 }}
// //                                 component="img"
// //                                 image="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
// //                             />
// //                             <CardContent sx={{ my: 1 }}>
// //                                 <Box sx={{ my: 1 }}>
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} ><CardGiftcardIcon /> {value} / {totPoint}</Typography>
// //                                     <Typography sx={{ color: 'red', font: 'normal normal bold 18px NotoSansThai' }} ><DiscountIcon /> Discount {totDisCount} %</Typography>
// //                                     <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
// //                                         <Box sx={{ my: 2, width: '100%', mr: 1, position: 'relative' }}>
// //                                             <LinearProgress
// //                                                 variant="determinate"
// //                                                 value={percentagePoint}
// //                                                 sx={{ height: '20px', borderRadius: 50 }}
// //                                             />
// //                                             <Box
// //                                                 sx={{
// //                                                     top: 0,
// //                                                     left: 0,
// //                                                     bottom: 0,
// //                                                     right: 0,
// //                                                     position: 'absolute',
// //                                                     display: 'flex',
// //                                                     alignItems: 'center',
// //                                                     justifyContent: 'center',
// //                                                 }}
// //                                             >
// //                                                 <Typography variant="body2" sx={{ color: 'white', font: 'normal normal bold 16px NotoSansThai' }} >{`${percentagePoint.toFixed(0)}%`}</Typography>
// //                                             </Box>
// //                                         </Box>
// //                                     </Box>
// //                                 </Box>
// //                                 <Box sx={{ my: 5 }}>
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{`${profile.custNameEn}`} {`${profile.custSurnameEn}`}</Typography>
// //                                 </Box>
// //                                 <Box sx={{ my: 3 }}>
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.location}</Typography>
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.district}</Typography>
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.province}</Typography>
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{profile.postCode}</Typography>
// //                                 </Box>
// //                                 <Box sx={{ my: 3 }}>
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{profile.phoneNo}</Typography>
// //                                 </Box>
// //                             </CardContent>
// //                         </Box>
// //                     )}
// //                 </Box>
// //             </Grid>
// //             <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />
// //             <Grid item lg={9.7}>
// //                 {/* ปกติ p=5 แต่ปรับ */}
// //                 <Box p={1} sx={{ ml: 5, mt: 5 }}>
// //                     <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
// //                 </Box>

// //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', ml: 5, mb: 5 }}>
// //                     <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
// //                         <Button
// //                             variant={filter === 'All' ? 'contained' : 'text'}
// //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// //                             onClick={() => handleFilterChange('All')}
// //                         >
// //                             All
// //                         </Button>
// //                         <Button
// //                             variant={filter === 'Pending' ? 'contained' : 'text'}
// //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// //                             onClick={() => handleFilterChange('Pending')}
// //                         >
// //                             Pending
// //                         </Button>
// //                         <Button
// //                             variant={filter === 'Received' ? 'contained' : 'text'}
// //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// //                             onClick={() => handleFilterChange('Received')}
// //                         >
// //                             Received
// //                         </Button>
// //                         <Button
// //                             variant={filter === 'Approved' ? 'contained' : 'text'}
// //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// //                             onClick={() => handleFilterChange('Approved')}
// //                         >
// //                             Approved
// //                         </Button>
// //                         <Button
// //                             variant={filter === 'Canceled' ? 'contained' : 'text'}
// //                             sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
// //                             onClick={() => handleFilterChange('Canceled')}
// //                         >
// //                             Cancelled
// //                         </Button>
// //                     </Box>
// //                     <Box>
// //                         <Alert
// //                             icon={false}
// //                             severity="info"
// //                             sx={{
// //                                 backgroundColor: "#F1F1F1",
// //                                 borderRadius: "15px 15px 15px 15px",
// //                                 display: "flex",
// //                                 justifyContent: "center", //จัดแกน x
// //                                 alignItems: "center", //จัดแกน y
// //                                 mr: 5,
// //                                 ml: 5,
// //                             }}
// //                         >
// //                             <Typography
// //                                 sx={{
// //                                     color: "orange",
// //                                     font: "bold 16px NotoSansThai",
// //                                     mt: 1,
// //                                     padding: "5px"

// //                                 }}
// //                                 align="left"
// //                             >
// //                                 NOTE <br></br>

// //                                 <Typography sx={{
// //                                     color: "#003F51",
// //                                     font: "normal 14px NotoSansThai",
// //                                     padding: "5px"

// //                                 }}>
// //                                     1.If you wish to change an order that has already been placed. <br></br>
// //                                     When the order is in the "Pending" stage, you must click the "Cancel" button.
// //                                     <br></br>
// //                                     <br></br>
// //                                     2.The order status will change to "Cancelled" and there will be a "Reorder" button. <br></br>
// //                                     When you click this button, a new, equivalent order will be created using the order detail data.

// //                                 </Typography>
// //                             </Typography>
// //                         </Alert>
// //                     </Box>
// //                 </Box>

// //                 {/* Search Bar */}
// //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml: 5 }}>
// //                     {/* <Typography sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', border:2, borderColor:'grey', ml:5}}>Search by Date Created
// //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', ml:5}}> */}
// //                     <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
// //                         <LocalizationProvider dateAdapter={AdapterDateFns} locale={enGB}>
// //                             <DatePicker
// //                                 label="Start Date"
// //                                 value={searchStartDate}
// //                                 onChange={(newDate) => setSearchStartDate(newDate)}
// //                                 renderInput={(params) => <TextField {...params} />}
// //                                 sx={{ marginRight: '16px' }}
// //                             />
// //                             <DatePicker
// //                                 label="End Date"
// //                                 value={searchEndDate}
// //                                 onChange={(newDate) => setSearchEndDate(newDate)}
// //                                 renderInput={(params) => <TextField {...params} />}
// //                             />
// //                         </LocalizationProvider>
// //                     </Box>
// //                     {/* <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', mr: 5 }}>
// //                         <TextField
// //                             label="Search by Order ID"
// //                             value={searchOrderNo}
// //                             onChange={(e) => setSearchOrderNo(e.target.value)}

// //                             variant="outlined"
// //                         />

// //                     </Box> */}

// //                 </Box>
// //                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml: 5 }}>
// //                     {/* <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
// //                         <TextField
// //                             label="Search by Order ID"
// //                             value={searchOrderNo}
// //                             onChange={(e) => setSearchOrderNo(e.target.value)}

// //                             variant="outlined"
// //                         />

// //                     </Box>
// //                     <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, ml: 5 }}>
// //                         <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 5 }}>
// //                             <InputLabel>Items per page</InputLabel>
// //                             <Select
// //                                 label="Items per page"
// //                                 value={pageSize}
// //                                 onChange={handlePageSizeChange}
// //                             >
// //                                 <MenuItem value={5}>5</MenuItem>
// //                                 <MenuItem value={10}>10</MenuItem>
// //                                 <MenuItem value={20}>20</MenuItem>
// //                             </Select>
// //                         </FormControl>
// //                         {/* <Pagination
// //                             count={Math.ceil(filteredRows.length / pageSize)}
// //                             page={pageNo}
// //                             onChange={handlePageChange}
// //                             color="primary"
// //                             sx={{ mr: 3 }}
// //                         />
// //                         </box> */}


// //                     <Box sx={{ display: 'flex', justifyContent: 'flex-start', mt: 3, ml: 1 }}>
// //                         <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 1 }}>
// //                             <InputLabel>Items per page</InputLabel>
// //                             <Select
// //                                 label="Items per page"
// //                                 value={pageSize}
// //                                 onChange={handlePageSizeChange}
// //                             >
// //                                 <MenuItem value={5}>5</MenuItem>
// //                                 <MenuItem value={10}>10</MenuItem>
// //                                 <MenuItem value={20}>20</MenuItem>
// //                             </Select>
// //                         </FormControl>

// //                     </Box>

// //                     <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
// //                         <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' }}>
// //                             <TextField
// //                                 label="Search"
// //                                 value={searchData}
// //                                 onChange={(e) => setSearchData(e.target.value)}
// //                                 variant="outlined"
// //                             />

// //                         </Box>
// //                         {/* <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', mr: 4 }}>
// //                         <TextField
// //                             label="Search by Company name"
// //                             value={searchCompany}
// //                             onChange={(e) => setSearchCompany(e.target.value)}

// //                             variant="outlined"
// //                         /> */}

// //                         {/* <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 1 }}>
// //                             <InputLabel>Company</InputLabel>
// //                             <Select
// //                                 label="Company"
// //                                 value={searchCompany}
// //                                 onChange={handleCompanyChange}
// //                             >
// //                                 <MenuItem value={5}>A</MenuItem>
// //                                 <MenuItem value={10}>B</MenuItem>
// //                                 <MenuItem value={20}>C</MenuItem>
// //                             </Select>
// //                         </FormControl> */}

// //                         {/* <Autocomplete sx={{ width: '170px', mr: 1 }}
// //                 id="company-autocomplete"
// //                 options={companies}
// //                 getOptionLabel={(option) => option.name || ''}
// //                 loading={loading}
// //                 onChange={(event, newValue) => {
// //                     setSearchCompany(newValue ? newValue.name : '');
// //                 }}
// //                 renderInput={(params) => (
// //                     <TextField
// //                         {...params}
// //                         label="Company name"
// //                         variant="outlined"
// //                         size="small"
// //                         InputProps={{
// //                             ...params.InputProps,
// //                             endAdornment: (
// //                                 <>
// //                                     {loading ? <CircularProgress color="inherit" size={20} /> : null}
// //                                     {params.InputProps.endAdornment}
// //                                 </>
// //                             ),
// //                         }}
// //                     />
// //                 )}
// //             /> */}

// //                     </Box>
// //                 </Box>





// //                 <Box p={5}>
// //                     {loading ? (
// //                         <LinearProgress /> //ต้องแก้เป็น show loading
// //                     ) : (
// //                         <TableContainer component={Paper}>
// //                             <Table sx={{ minWidth: 700 }} aria-label="customized table">
// //                                 <TableHead>
// //                                     <TableRow>
// //                                         <StyledTableCell align="center">#</StyledTableCell>
// //                                         <StyledTableCell align="left">Order ID</StyledTableCell>
// //                                         <StyledTableCell align="left">Company name</StyledTableCell>
// //                                         <StyledTableCell align="left">User name</StyledTableCell>
// //                                         <StyledTableCell align="left">Date Created</StyledTableCell>
// //                                         <StyledTableCell align="left">Total (฿)</StyledTableCell>
// //                                         <StyledTableCell align="center">Total QTY</StyledTableCell>
// //                                         <StyledTableCell align="center">Status</StyledTableCell>
// //                                         <StyledTableCell align="center">Action</StyledTableCell>
// //                                         <StyledTableCell align="center">Detail</StyledTableCell>
// //                                     </TableRow>
// //                                 </TableHead>
// //                                 <TableBody>
// //                                     {filteredRows.length > 0 ? (
// //                                         paginatedRows.map((row, index) => {
// //                                             let statusText = "";
// //                                             let statusColorClass = "";
// //                                             let buttonColor = "primary";
// //                                             let color = "";

// //                                             switch (row.stepId) { // ใช้ stepId ในการ map สถานะ
// //                                                 case 10:
// //                                                     statusText = "Pending";
// //                                                     buttonColor = "#68939F";
// //                                                     color = "#A4A4A4";
// //                                                     break;
// //                                                 case 20:
// //                                                     statusText = "Received";
// //                                                     buttonColor = "#68939F";
// //                                                     color = "#E6B100";
// //                                                     break;
// //                                                 case 50:
// //                                                     statusText = "Approved";
// //                                                     buttonColor = "success";
// //                                                     color = "success.main";
// //                                                     break;
// //                                                 case 99:
// //                                                     statusText = "Cancelled";
// //                                                     buttonColor = "error";
// //                                                     color = "error.main";
// //                                                     break;
// //                                                 default:
// //                                                     statusText = "Unknown";
// //                                                     buttonColor = "#68939F";
// //                                                     color = "#68939F";
// //                                             }

// //                                             return (
// //                                                 <StyledTableRow key={index}>
// //                                                     <StyledTableCell align="center" className={statusColorClass}>
// //                                                         {index + 1}
// //                                                     </StyledTableCell>
// //                                                     <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
// //                                                     <StyledTableCell align="left">{row.companyName}</StyledTableCell>
// //                                                     <StyledTableCell align="left">{row.custNameEn}</StyledTableCell>
// //                                                     <StyledTableCell align="left">{formatDate(row.createdDate)}</StyledTableCell>
// //                                                     <StyledTableCell align="right">{formatCurrency(row.amount)}</StyledTableCell>
// //                                                     <StyledTableCell align="right">{row.totalQTY}</StyledTableCell>
// //                                                     <StyledTableCell align="center">
// //                                                         <Box
// //                                                             sx={{
// //                                                                 borderRadius: 1,
// //                                                                 bgcolor: color,
// //                                                                 color: 'secondary.contrastText',
// //                                                                 px: 2,
// //                                                                 py: 1,
// //                                                                 display: 'flex',
// //                                                                 justifyContent: 'center',
// //                                                                 alignItems: 'center',
// //                                                                 width: 'auto',
// //                                                                 borderRadius: 50,
// //                                                             }}
// //                                                         >
// //                                                             {statusText}
// //                                                         </Box>
// //                                                     </StyledTableCell>
// //                                                     <StyledTableCell align="center">

// //                                                         {row.stepId === 10 && row.custId === customerId && (
// //                                                             <Button
// //                                                                 variant="contained"
// //                                                                 color="primary"
// //                                                                 sx={{
// //                                                                     width: '135px',
// //                                                                     height: '40px',
// //                                                                     font: 'normal normal bold 15px NotoSansThai',
// //                                                                     backgroundColor: '#68939F'
// //                                                                 }}
// //                                                                 onClick={() => {

// //                                                                     flagDelete(row.orderNo);

// //                                                                     console.log("row.custId:", row.custId);

// //                                                                     console.log("Row data:", row);
// //                                                                 }}
// //                                                             >
// //                                                                 <CloseIcon
// //                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
// //                                                                 />
// //                                                                 Cancel
// //                                                             </Button>
// //                                                         )}
// //                                                         {row.stepId === 99 && row.custId === customerId && (
// //                                                             <Button
// //                                                                 variant="contained"
// //                                                                 color="primary"
// //                                                                 sx={{
// //                                                                     width: '135px',
// //                                                                     height: '40px',
// //                                                                     font: 'normal normal bold 15px NotoSansThai',
// //                                                                     backgroundColor: '#68939F'
// //                                                                 }}
// //                                                                 onClick={() => {
// //                                                                     handleReOrder(row.orderNo);
// //                                                                     console.log("Reorder:", row.orderNo);
// //                                                                 }}
// //                                                             >
// //                                                                 <AutorenewIcon
// //                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
// //                                                                 />
// //                                                                 Reorder
// //                                                             </Button>
// //                                                         )}
// //                                                     </StyledTableCell>
// //                                                     <StyledTableCell align="center">
// //                                                         <Button
// //                                                             variant="contained"
// //                                                             color="warning"
// //                                                             sx={{
// //                                                                 width: '10',
// //                                                                 height: '40px',
// //                                                             }}
// //                                                             href={`history/${row.orderNo}`}
// //                                                         >
// //                                                             <FilePresentIcon />
// //                                                         </Button>
// //                                                     </StyledTableCell>
// //                                                 </StyledTableRow>
// //                                             );
// //                                         })
// //                                     ) : (
// //                                         <Alert key="warning" variant="warning" className="text-center">
// //                                             Order Not Found.
// //                                         </Alert>
// //                                     )}

// //                                 </TableBody>
// //                             </Table>
// //                         </TableContainer>
// //                     )}
// //                 </Box>

// //                 <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1, ml: 5 }}>
// //                     {/* <FormControl variant="outlined" size="small" sx={{ width: '120px', mr: 1 }}>
// //                         <InputLabel>Items per page</InputLabel>
// //                         <Select
// //                             label="Items per page"
// //                             value={pageSize}
// //                             onChange={handlePageSizeChange}
// //                         >
// //                             <MenuItem value={5}>5</MenuItem>
// //                             <MenuItem value={10}>10</MenuItem>
// //                             <MenuItem value={20}>20</MenuItem>
// //                         </Select>
// //                     </FormControl> */}
// //                     <Pagination
// //                         count={Math.ceil(filteredRows.length / pageSize)}
// //                         page={pageNo}
// //                         onChange={handlePageChange}
// //                         color="primary"
// //                         sx={{ mr: 3 }}
// //                     />
// //                 </Box>


// //                 <Box p={5} align="center">
// //                     <Button variant="contained"
// //                         color="primary"
// //                         sx={{
// //                             font: 'normal normal bold 18px NotoSansThai',
// //                             width: '500px',
// //                             height: '40px',
// //                         }} href="/main">New Order</Button>
// //                 </Box>
// //             </Grid>
// //         </Grid>
// //     );
// // };

// // export default HistoryPage;

