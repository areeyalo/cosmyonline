

// //สำรอง page ล่าสุดด
// import React, { useEffect, useState } from "react";
// // import Pagination from "react-js-pagination";
// import {
//     Box,
//     Breadcrumbs,
//     Container,
//     Divider,
//     Grid,
//     Pagination,
//     Typography,
//     Card,
//     CardActionArea,
//     CardContent,
//     CardMedia,
//     Button,
//     Alert,
//     TextField,
//     LinearProgress,
//     MenuItem,
//     Select,
//     InputLabel,
//     FormControl
// } from "@mui/material";
// import { styled } from '@mui/material/styles';
// import Table from '@mui/material/Table';
// import TableBody from '@mui/material/TableBody';
// import TableCell, { tableCellClasses } from '@mui/material/TableCell';
// import TableContainer from '@mui/material/TableContainer';
// import TableHead from '@mui/material/TableHead';
// import TableRow from '@mui/material/TableRow';
// import Paper from '@mui/material/Paper';
// import FilePresentIcon from '@mui/icons-material/FilePresent';
// import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
// import DiscountIcon from '@mui/icons-material/Discount';

// import OrderHistoryService from "../../services/OrderHistoryService";
// import CloseIcon from '@mui/icons-material/Close';
// import AutorenewIcon from '@mui/icons-material/Autorenew';

// //import { showLoading, unLoading } from "../../redux/action/loadingAction";


// const HistoryPage = () => {
//     const [filter, setFilter] = useState('All');
//     const [rows, setRows] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const customerId = "2";

//     const [pageNo, setPageNo] = useState(1);
//     // const pageSize = 10;
//     const [totalCount, setTotalCount] = useState(0);

//     // const [pages, setPages] = useState(1);
//     const [pageSize, setPageSize] = useState(5);
//     // const[currentPage, setCurrentPage] = useState(1);

//     const [searchDate, setSearchDate] = useState('');
//     const [searchOrderNo, setSearchOrderNo] = useState('');

//     const handleFilterChange = (status) => {
//         setFilter(status);
//         setPageNo(1); // รีเซ็ตหน้าเป็นหน้าแรกเมื่อเปลี่ยนฟิลเตอร์
//     };


//     // handlePageChange(pageNumber) {
//     //     dispatch(showLoading());
//     //     setPageNo(pageNumber - 1);
//     //     dispatch(unLoading());
//     // }

//     // const handlePageChange = (page) => {
//     //     setCurrentPage(page);
//     //   };

//     const handlePageChange = (event, value) => {
//         setPageNo(value);
//     }

//     const handlePageSizeChange = (event) => {
//         setPageSize(event.target.value);
//         setPageNo(1);        
//     }


//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const response = await OrderHistoryService.findByCustomerId(customerId);
//                 console.log("Fetched data:", response); // เพิ่มการ log ข้อมูลที่ได้
//                 setRows(response);
//                 setTotalCount(response.length);
//             } catch (error) {
//                 console.error("Error fetching data:", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchData();
//     }, [customerId, filter, pageNo, pageSize]);

//     const pharse = [
//         { id: '1', point: 20000, disCount: 40, pointStat: 1, setPoint: 1 },
//         { id: '2', point: 25000, disCount: 50, pointStat: 20000, setPoint: 1 },
//         { id: '3', point: 20000, disCount: 40, pointStat: 1, setPoint: 2 },
//         { id: '4', point: 25000, disCount: 50, pointStat: 20000, setPoint: 2 },
//     ];
//     const value = 20001;

//     const getSortPointStat = (pharse, value) => {
//         const items = pharse
//             .filter(item => item.pointStat < value)
//             .sort((a, b) => b.pointStat - a.pointStat);

//         return items.length > 0 ? items[0] : null;
//     };

//     const item = getSortPointStat(pharse, value);
//     const totPoint = item.point;
//     const totDisCount = item.disCount;

//     const valuePoint = parseInt(value, 10);
//     const valueMaxPoint = parseInt(totPoint, 10);

//     let percenPoint = 0;

//     if (valueMaxPoint !== 0) {
//         percenPoint = (valuePoint / valueMaxPoint) * 100;
//     } if (valuePoint > valueMaxPoint) {
//         percenPoint = 100;
//     }
//     const percentagePoint = percenPoint;

//     const filteredRows = rows.filter(row => {
//         const matchesFilter = filter === 'All' || 
//             (filter === 'Pending' && row.stepId === 10) || 
//             (filter === 'Received' && row.stepId === 20) || 
//             (filter === 'Approved' && row.stepId === 50) || 
//             (filter === 'Canceled' && row.stepId === 99);

//         const matchesDate = searchDate === '' || row.createdDate.includes(searchDate);
//         const matchesOrderNo = searchOrderNo === '' || row.orderNo.includes(searchOrderNo);

//         return matchesFilter && matchesDate && matchesOrderNo;
//     });

//     const paginatedRows = filteredRows.slice((pageNo - 1) * pageSize, pageNo * pageSize);
    
//     console.log("Rows data:", rows);

//     const profile = [{
//         name: "Thanapon Kulket",
//         location: "132 Soi Charoenrat 7 Bangklo Bangkholaem Bangkok 10120 Thailand",
//         phone: "0123456789"
//     }]

//     const formatDate = (dateString) => {
//         const [year, month, day] = dateString.split(' ')[0].split('-');
//         const time = dateString.split(' ')[1];
//         return `${day}-${month}-${year} ${time}`;
//     };

//     // ฟังก์ชันสำหรับจัดรูปแบบจำนวนเงิน
//     const formatCurrency = (amount) => {
//         return Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
//     };

//     const StyledTableCell = styled(TableCell)(({ theme }) => ({
//         [`&.${tableCellClasses.head}`]: {
//             backgroundColor: '#68939F',
//             color: theme.palette.common.white,
//             font: 'normal normal bold 18px NotoSansThai'
//         },
//         [`&.${tableCellClasses.body}`]: {
//             font: 'normal normal bold 16px NotoSansThai',
//             color: '#254151'
//         },
//     }));

//     const StyledTableRow = styled(TableRow)(({ theme }) => ({
//         '&:nth-of-type(odd)': {
//         },
//         '&:last-child td, &:last-child th': {
//             border: 0,
//         },
//     }));

//     return (
//         <Grid container lg={12} sx={{ minHeight: "100vh" }}>
//             <Grid item lg={2} mt={5} p={1}>
//                 <Box sx={{ display: "flex", margin: "auto", flexDirection: "column" }}>
//                     {profile.map((pro) => (
//                         <>
//                             <CardMedia
//                                 sx={{
//                                     width: 200,
//                                     height: 200,
//                                     position: 'absolute',
//                                     top: 120,
//                                     left: 45,
//                                     border: '11px solid #003F51',
//                                     opacity: 1,
//                                     borderRadius: 50,
//                                 }}
//                                 component="img"
//                                 image="https://pbs.twimg.com/media/FxmtpfSacAI8UBs?format=jpg&name=large"
//                             />
//                             <CardContent sx={{ my: 25 }}>
//                                 <Box sx={{ my: 5 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} ><CardGiftcardIcon /> {value} / {totPoint}</Typography>
//                                     <Typography sx={{ color: 'red', font: 'normal normal bold 18px NotoSansThai' }} ><DiscountIcon /> Discount {totDisCount} %</Typography>
//                                     <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
//                                         <Box sx={{ my: 2, width: '100%', mr: 1, position: 'relative' }}>
//                                             <LinearProgress
//                                                 variant="determinate"
//                                                 value={percentagePoint}
//                                                 sx={{ height: '20px', borderRadius: 50 }}
//                                             />
//                                             <Box
//                                                 sx={{
//                                                     top: 0,
//                                                     left: 0,
//                                                     bottom: 0,
//                                                     right: 0,
//                                                     position: 'absolute',
//                                                     display: 'flex',
//                                                     alignItems: 'center',
//                                                     justifyContent: 'center',
//                                                 }}
//                                             >
//                                                 <Typography variant="body2" sx={{ color: 'white', font: 'normal normal bold 16px NotoSansThai' }} >{`${percentagePoint.toFixed(0)}%`}</Typography>
//                                             </Box>
//                                         </Box>
//                                     </Box>
//                                 </Box>
//                                 <Box sx={{ my: 5 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{pro.name}</Typography>
//                                 </Box>
//                                 <Box sx={{ my: 3 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{pro.location}</Typography>
//                                 </Box>
//                                 <Box sx={{ my: 3 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{pro.phone}</Typography>
//                                 </Box>
//                             </CardContent>
//                         </>
//                     ))}
//                 </Box>
//             </Grid>
//             <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />
//             <Grid item lg={8}>
//                 {/* ปกติ p=5 แต่ปรับ */}
//                 <Box p={1} sx={{ml:5, mt:5}}>
//                     <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
//                 </Box>

//                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', ml:5, mb:5}}>
//                 <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
//                     {/* <Box>
//                         <Alert
//                             icon={false}
//                             severity="info"
//                             sx={{
//                                 backgroundColor: "#F1F1F1",
//                                 borderRadius: "15px 15px 15px 15px",
//                                 display: "flex",
//                                 justifyContent: "center",
//                                 alignItems: "center",
//                                 mb: 2, // เพิ่ม margin bottom เพื่อเว้นที่ให้ปุ่ม
//                                 ml: 70
//                             }}
//                         >
//                             <Typography
//                                 sx={{
//                                     color: "orange",
//                                     font: "bold 16px NotoSansThai",
//                                     mt: 1,
//                                     padding: "5px"
//                                 }}
//                                 align="left"
//                             >
//                                 NOTE <br></br>

//                                 <Typography sx={{
//                                     color: "#003F51",
//                                     font: "normal 14px NotoSansThai",
//                                     padding: "10px"
//                                 }}>
//                                     1. If you wish to change an order that has already been placed. <br></br>
//                                     When the order is in the "Pending" stage, you must click the "Cancel" button.
//                                     <br></br>
//                                     <br></br>
//                                     2. The order status will change to "Cancelled" and there will be a "Reorder" button. <br></br>
//                                     When you click this button, a new, equivalent order will be created using the order detail data.
//                                 </Typography>
//                             </Typography>
//                         </Alert>
//                     </Box> */}
//                     {/* <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'bottom' }}> */}
//                         <Button
//                             variant={filter === 'All' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('All')}
//                         >
//                             All
//                         </Button>
//                         <Button
//                             variant={filter === 'Pending' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Pending')}
//                         >
//                             Pending
//                         </Button>
//                         <Button
//                             variant={filter === 'Received' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Received')}
//                         >
//                             Received
//                         </Button>
//                         <Button
//                             variant={filter === 'Approved' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Approved')}
//                         >
//                             Approved
//                         </Button>
//                         <Button
//                             variant={filter === 'Canceled' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Canceled')}
//                         >
//                             Cancelled
//                         </Button>
//                     </Box>
//                     <Box>
//                         <Alert
//                             icon={false}
//                             severity="info"
//                             sx={{backgroundColor: "#F1F1F1",
//                                 borderRadius: "15px 15px 15px 15px",
//                                 display: "flex",
//                                 justifyContent: "center", //จัดแกน x
//                                 alignItems: "center", //จัดแกน y
//                                 mr:5}}
//                         >
//                             <Typography
//                             sx={{
//                                 color: "orange",
//                                 font: "bold 16px NotoSansThai",
//                                 mt: 1,
//                                 padding: "5px"

//                             }}
//                             align="left"
//                         >
//                             NOTE <br></br>

//                             <Typography sx={{
//                                 color: "#003F51",
//                                 font: "normal 14px NotoSansThai",
//                                 padding: "5px"

//                             }}>
//                                 1.If you wish to change an order that has already been placed. <br></br>
//                                 When the order is in the "Pending" stage, you must click the "Cancel" button.
//                                 <br></br>
//                                 <br></br>
//                                 2.The order status will change to "Cancelled" and there will be a "Reorder" button. <br></br>
//                                 When you click this button, a new, equivalent order will be created using the order detail data.

//                             </Typography>
//                         </Typography>
//                         </Alert>
//                     </Box>
//                     {/* <Box sx={{
//                         backgroundColor: "#F1F1F1",
//                         borderRadius: "15px 15px 15px 15px",
//                         width: "600px",
//                         height: "200px",
//                         display: "flex",
//                         justifyContent: "center", //จัดแกน x
//                         alignItems: "center", //จัดแกน y
//                         ml: 2,
//                     }}>
//                         <Typography
//                             sx={{
//                                 color: "orange",
//                                 font: "bold 18px NotoSansThai",
//                                 mt: 1,
//                                 padding: "10px"

//                             }}
//                             align="left"
//                         >
//                             NOTE <br></br>

//                             <Typography sx={{
//                                 color: "#003F51",
//                                 font: "normal 16px NotoSansThai",
//                                 padding: "10px"

//                             }}>
//                                 1.If you wish to change an order that has already been placed.
//                                 When the order is in the "Pending" stage, you must click the "Cancel" button.
//                                 <br></br>
//                                 <br></br>
//                                 2.The order status will change to "Cancelled" and there will be a "Reorder" button.
//                                 When you click this button, a new, equivalent order will be created using the order detail data.

//                             </Typography>
//                         </Typography>
//                     </Box> */}
//                 </Box>

//                 {/* Search Bar */}
//                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', ml:5}}>
//                     <TextField
//                         label="Search by Date Created"
//                         type="date"
//                         InputLabelProps={{
//                             shrink: true,
//                         }}
//                         value={searchDate}
//                         onChange={(e) => setSearchDate(e.target.value)}
//                         sx={{ marginRight: 2 }}
//                     />
//                     <TextField
//                         label="Search by Order ID"
//                         value={searchOrderNo}
//                         onChange={(e) => setSearchOrderNo(e.target.value)}
//                         sx={{ marginRight: 5 }}
//                     />
//                 </Box>


//                 <Box p={5}>
//                     {loading ? (
//                         <LinearProgress />
//                     ) : (
//                         <TableContainer component={Paper}>
//                             <Table sx={{ minWidth: 700 }} aria-label="customized table">
//                                 <TableHead>
//                                     <TableRow>
//                                         <StyledTableCell align="center">#</StyledTableCell>
//                                         <StyledTableCell align="left">Order ID</StyledTableCell>
//                                         <StyledTableCell align="left">Date Created</StyledTableCell>
//                                         <StyledTableCell align="left">Total (฿)</StyledTableCell>
//                                         <StyledTableCell align="center">Total QTY</StyledTableCell>
//                                         <StyledTableCell align="center">Status</StyledTableCell>
//                                         <StyledTableCell align="center">Action</StyledTableCell>
//                                         <StyledTableCell align="center">Detail</StyledTableCell>
//                                     </TableRow>
//                                 </TableHead>
//                                 <TableBody>
//                                     {filteredRows.length > 0 ? (
//                                         filteredRows.map((row, index) => {
//                                             let statusText = "";
//                                             let statusColorClass = "";
//                                             let buttonColor = "primary";
//                                             let color = "";

//                                             switch (row.stepId) { // ใช้ stepId ในการ map สถานะ
//                                                 case 10:
//                                                     statusText = "Pending";
//                                                     buttonColor = "#68939F";
//                                                     color = "#A4A4A4";
//                                                     break;
//                                                 case 20:
//                                                     statusText = "Received";
//                                                     buttonColor = "#68939F";
//                                                     color = "#E6B100";
//                                                     break;
//                                                 case 50:
//                                                     statusText = "Approved";
//                                                     buttonColor = "success";
//                                                     color = "success.main";
//                                                     break;
//                                                 case 99:
//                                                     statusText = "Cancelled";
//                                                     buttonColor = "error";
//                                                     color = "error.main";
//                                                     break;
//                                                 default:
//                                                     statusText = "Unknown";
//                                                     buttonColor = "#68939F";
//                                                     color = "#68939F";
//                                             }

//                                             return (
//                                                 <StyledTableRow key={index}>
//                                                     <StyledTableCell align="center" className={statusColorClass}>
//                                                         {index + 1}
//                                                     </StyledTableCell>
//                                                     <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
//                                                     <StyledTableCell align="left">{formatDate(row.createdDate)}</StyledTableCell>
//                                                     <StyledTableCell align="right">{formatCurrency(row.amount)}</StyledTableCell>
//                                                     <StyledTableCell align="right">{row.totalQTY}</StyledTableCell>
//                                                     <StyledTableCell align="center">
//                                                         <Box
//                                                             sx={{
//                                                                 borderRadius: 1,
//                                                                 bgcolor: color,
//                                                                 color: 'secondary.contrastText',
//                                                                 px: 2,
//                                                                 py: 1,
//                                                                 display: 'flex',
//                                                                 justifyContent: 'center',
//                                                                 alignItems: 'center',
//                                                                 width: 'auto',
//                                                                 borderRadius: 50,
//                                                             }}
//                                                         >
//                                                             {statusText}
//                                                         </Box>
//                                                     </StyledTableCell>
//                                                     <StyledTableCell align="center">
//                                                         {row.stepId === 10 && (
//                                                             <Button
//                                                                 variant="contained"
//                                                                 color="primary"
//                                                                 sx={{
//                                                                     width: '135px',
//                                                                     height: '40px',
//                                                                     font: 'normal normal bold 15px NotoSansThai',
//                                                                     backgroundColor: '#68939F'
//                                                                 }}
//                                                                 onClick={() => {
//                                                                     // Add your cancel logic here
//                                                                     console.log("Cancel order:", row.orderNo);
//                                                                 }}
//                                                             >
//                                                                 <CloseIcon
//                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
//                                                                 />
//                                                                 Cancel
//                                                             </Button>
//                                                         )}
//                                                         {row.stepId === 99 && (
//                                                             <Button
//                                                                 variant="contained"
//                                                                 color="primary"
//                                                                 sx={{
//                                                                     width: '135px',
//                                                                     height: '40px',
//                                                                     font: 'normal normal bold 15px NotoSansThai',
//                                                                     backgroundColor: '#68939F'
//                                                                 }}
//                                                                 onClick={() => {
//                                                                     // Add your reorder logic here
//                                                                     console.log("Reorder:", row.orderNo);
//                                                                 }}
//                                                             >
//                                                                 <AutorenewIcon
//                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
//                                                                 />
//                                                                 Reorder
//                                                             </Button>
//                                                         )}
//                                                     </StyledTableCell>
//                                                     <StyledTableCell align="center">
//                                                         <Button
//                                                             variant="contained"
//                                                             color="warning"
//                                                             sx={{
//                                                                 width: '10',
//                                                                 height: '40px',
//                                                             }}
//                                                             href={`/orderComplete/${row.orderNo}`}
//                                                         >
//                                                             <FilePresentIcon />
//                                                         </Button>
//                                                     </StyledTableCell>
//                                                 </StyledTableRow>
//                                             );
//                                         })
//                                     ) : (
//                                         <Alert key="warning" variant="warning" className="text-center">
//                                             Order Not Found.
//                                         </Alert>
//                                     )}

//                                 </TableBody>
//                             </Table>
//                         </TableContainer>
//                     //     {/* Pagination */}
//                     // <Box mt={4} sx={{ display: 'flex', justifyContent: 'center' }}>
//                     //     <Pagination
//                     //         activePage={pageNo}
//                     //         itemsCountPerPage={pageSize}
//                     //         totalItemsCount={totalCount}
//                     //         pageRangeDisplayed={5}
//                     //         onChange={handlePageChange}
//                     //         itemClass="page-item"
//                     //         linkClass="page-link"
//                     //     />
//                     // </Box>
//                     // {/* END: Pagination */}
//                     )}
//                 </Box>
//                 {/* <Box p={3} sx={{ display: 'flex', justifyContent: 'center' }}>
//                     <Pagination
//                         count={pages}
//                         page={currentPage}
//                         onChange={handlePageChange}
//                         color="primary"
//                     />
//                 </Box> */}

//                 {/*แบบเก่าล่าสุด */}
//                 {/* <Grid container justifyContent="flex-end" alignItems="center" mt={3}>
//                     <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
//                         <InputLabel>Items per page</InputLabel>
//                         <Select value={pageSize} onChange={handlePageSizeChange} label="Items per page">
//                             <MenuItem value={5}>5</MenuItem>
//                             <MenuItem value={10}>10</MenuItem>
//                             <MenuItem value={20}>20</MenuItem>
//                             <MenuItem value={50}>50</MenuItem>
//                         </Select>
//                     </FormControl>

//                     <Pagination
//                         count={Math.ceil(totalCount / pageSize)}
//                         page={pageNo}
//                         onChange={handlePageChange}
//                         color="primary"
//                     />
//                 </Grid> */}
//                 <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems:"center", mt:3 }}>
//                             <Pagination count={Math.ceil(filteredRows.length / pageSize)} page={pageNo} onChange={handlePageChange} />
//                             <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
//                                 <InputLabel>Items per page</InputLabel>
//                                 <Select
//                                     value={pageSize}
//                                     onChange={handlePageSizeChange}
//                                     label="Items per page"
//                                 >
//                                     <MenuItem value={5}>5</MenuItem>
//                                     <MenuItem value={10}>10</MenuItem>
//                                     <MenuItem value={20}>20</MenuItem>
//                                 </Select>
//                             </FormControl>
//                         </Box>
//                 <Box p={5} align="center">
//                     <Button variant="contained"
//                         color="primary"
//                         sx={{
//                             font: 'normal normal bold 18px NotoSansThai',
//                             width: '500px',
//                             height: '40px',
//                         }} href="/main">New Order</Button>
//                 </Box>
//             </Grid>
//         </Grid>
//     );
// };

// export default HistoryPage;





// //สำรอง page
// import React, { useEffect, useState } from "react";
// // import Pagination from "react-js-pagination";
// import {
//     Box,
//     Breadcrumbs,
//     Container,
//     Divider,
//     Grid,
//     Pagination,
//     Typography,
//     Card,
//     CardActionArea,
//     CardContent,
//     CardMedia,
//     Button,
//     Alert,
//     TextField,
//     LinearProgress,
//     MenuItem,
//     Select,
//     InputLabel,
//     FormControl
// } from "@mui/material";
// import { styled } from '@mui/material/styles';
// import Table from '@mui/material/Table';
// import TableBody from '@mui/material/TableBody';
// import TableCell, { tableCellClasses } from '@mui/material/TableCell';
// import TableContainer from '@mui/material/TableContainer';
// import TableHead from '@mui/material/TableHead';
// import TableRow from '@mui/material/TableRow';
// import Paper from '@mui/material/Paper';
// import FilePresentIcon from '@mui/icons-material/FilePresent';
// import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
// import DiscountIcon from '@mui/icons-material/Discount';

// import OrderHistoryService from "../../services/OrderHistoryService";
// import CloseIcon from '@mui/icons-material/Close';
// import AutorenewIcon from '@mui/icons-material/Autorenew';

// //import { showLoading, unLoading } from "../../redux/action/loadingAction";


// const HistoryPage = () => {
//     const [filter, setFilter] = useState('All');
//     const [rows, setRows] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const customerId = "2";

//     const [pageNo, setPageNo] = useState(1);
//     // const pageSize = 10;
//     const [totalCount, setTotalCount] = useState(0);

//     // const [pages, setPages] = useState(1);
//     const [pageSize, setPageSize] = useState(5);
//     // const[currentPage, setCurrentPage] = useState(1);

//     const [searchDate, setSearchDate] = useState('');
//     const [searchOrderNo, setSearchOrderNo] = useState('');

//     const handleFilterChange = (status) => {
//         setFilter(status);
//     };


//     // handlePageChange(pageNumber) {
//     //     dispatch(showLoading());
//     //     setPageNo(pageNumber - 1);
//     //     dispatch(unLoading());
//     // }

//     // const handlePageChange = (page) => {
//     //     setCurrentPage(page);
//     //   };

//     const handlePageChange = (event, value) => {
//         setPageNo(value);
//     }

//     const handlePageSizeChange = (event) => {
//         setPageSize(event.target.value);
//         setPageNo(1);        
//     }


//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const response = await OrderHistoryService.findByCustomerId(customerId);
//                 console.log("Fetched data:", response); // เพิ่มการ log ข้อมูลที่ได้
//                 setRows(response);
//             } catch (error) {
//                 console.error("Error fetching data:", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchData();
//     }, [customerId, filter, pageNo, pageSize]);

//     const pharse = [
//         { id: '1', point: 20000, disCount: 40, pointStat: 1, setPoint: 1 },
//         { id: '2', point: 25000, disCount: 50, pointStat: 20000, setPoint: 1 },
//         { id: '3', point: 20000, disCount: 40, pointStat: 1, setPoint: 2 },
//         { id: '4', point: 25000, disCount: 50, pointStat: 20000, setPoint: 2 },
//     ];
//     const value = 20001;

//     const getSortPointStat = (pharse, value) => {
//         const items = pharse
//             .filter(item => item.pointStat < value)
//             .sort((a, b) => b.pointStat - a.pointStat);

//         return items.length > 0 ? items[0] : null;
//     };

//     const item = getSortPointStat(pharse, value);
//     const totPoint = item.point;
//     const totDisCount = item.disCount;

//     const valuePoint = parseInt(value, 10);
//     const valueMaxPoint = parseInt(totPoint, 10);

//     let percenPoint = 0;

//     if (valueMaxPoint !== 0) {
//         percenPoint = (valuePoint / valueMaxPoint) * 100;
//     } if (valuePoint > valueMaxPoint) {
//         percenPoint = 100;
//     }
//     const percentagePoint = percenPoint;

//     const filteredRows = rows.filter(row => {
//         const matchesFilter = filter === 'All' || 
//             (filter === 'Pending' && row.stepId === 10) || 
//             (filter === 'Received' && row.stepId === 20) || 
//             (filter === 'Approved' && row.stepId === 50) || 
//             (filter === 'Canceled' && row.stepId === 99);

//         const matchesDate = searchDate === '' || row.createdDate.includes(searchDate);
//         const matchesOrderNo = searchOrderNo === '' || row.orderNo.includes(searchOrderNo);

//         return matchesFilter && matchesDate && matchesOrderNo;
//     });

//     console.log("Rows data:", rows);

//     const profile = [{
//         name: "Thanapon Kulket",
//         location: "132 Soi Charoenrat 7 Bangklo Bangkholaem Bangkok 10120 Thailand",
//         phone: "0123456789"
//     }]

//     const formatDate = (dateString) => {
//         const [year, month, day] = dateString.split(' ')[0].split('-');
//         const time = dateString.split(' ')[1];
//         return `${day}-${month}-${year} ${time}`;
//     };

//     // ฟังก์ชันสำหรับจัดรูปแบบจำนวนเงิน
//     const formatCurrency = (amount) => {
//         return Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
//     };

//     const StyledTableCell = styled(TableCell)(({ theme }) => ({
//         [`&.${tableCellClasses.head}`]: {
//             backgroundColor: '#68939F',
//             color: theme.palette.common.white,
//             font: 'normal normal bold 18px NotoSansThai'
//         },
//         [`&.${tableCellClasses.body}`]: {
//             font: 'normal normal bold 16px NotoSansThai',
//             color: '#254151'
//         },
//     }));

//     const StyledTableRow = styled(TableRow)(({ theme }) => ({
//         '&:nth-of-type(odd)': {
//         },
//         '&:last-child td, &:last-child th': {
//             border: 0,
//         },
//     }));

//     return (
//         <Grid container lg={12} sx={{ minHeight: "100vh" }}>
//             <Grid item lg={2} mt={5} p={1}>
//                 <Box sx={{ display: "flex", margin: "auto", flexDirection: "column" }}>
//                     {profile.map((pro) => (
//                         <>
//                             <CardMedia
//                                 sx={{
//                                     width: 200,
//                                     height: 200,
//                                     position: 'absolute',
//                                     top: 120,
//                                     left: 45,
//                                     border: '11px solid #003F51',
//                                     opacity: 1,
//                                     borderRadius: 50,
//                                 }}
//                                 component="img"
//                                 image="https://pbs.twimg.com/media/FxmtpfSacAI8UBs?format=jpg&name=large"
//                             />
//                             <CardContent sx={{ my: 25 }}>
//                                 <Box sx={{ my: 5 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} ><CardGiftcardIcon /> {value} / {totPoint}</Typography>
//                                     <Typography sx={{ color: 'red', font: 'normal normal bold 18px NotoSansThai' }} ><DiscountIcon /> Discount {totDisCount} %</Typography>
//                                     <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
//                                         <Box sx={{ my: 2, width: '100%', mr: 1, position: 'relative' }}>
//                                             <LinearProgress
//                                                 variant="determinate"
//                                                 value={percentagePoint}
//                                                 sx={{ height: '20px', borderRadius: 50 }}
//                                             />
//                                             <Box
//                                                 sx={{
//                                                     top: 0,
//                                                     left: 0,
//                                                     bottom: 0,
//                                                     right: 0,
//                                                     position: 'absolute',
//                                                     display: 'flex',
//                                                     alignItems: 'center',
//                                                     justifyContent: 'center',
//                                                 }}
//                                             >
//                                                 <Typography variant="body2" sx={{ color: 'white', font: 'normal normal bold 16px NotoSansThai' }} >{`${percentagePoint.toFixed(0)}%`}</Typography>
//                                             </Box>
//                                         </Box>
//                                     </Box>
//                                 </Box>
//                                 <Box sx={{ my: 5 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{pro.name}</Typography>
//                                 </Box>
//                                 <Box sx={{ my: 3 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{pro.location}</Typography>
//                                 </Box>
//                                 <Box sx={{ my: 3 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{pro.phone}</Typography>
//                                 </Box>
//                             </CardContent>
//                         </>
//                     ))}
//                 </Box>
//             </Grid>
//             <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />
//             <Grid item lg={8}>
//                 {/* ปกติ p=5 แต่ปรับ */}
//                 <Box p={1} sx={{ml:5, mt:5}}>
//                     <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
//                 </Box>

//                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', ml:5, mb:5}}>
//                 <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
//                     {/* <Box>
//                         <Alert
//                             icon={false}
//                             severity="info"
//                             sx={{
//                                 backgroundColor: "#F1F1F1",
//                                 borderRadius: "15px 15px 15px 15px",
//                                 display: "flex",
//                                 justifyContent: "center",
//                                 alignItems: "center",
//                                 mb: 2, // เพิ่ม margin bottom เพื่อเว้นที่ให้ปุ่ม
//                                 ml: 70
//                             }}
//                         >
//                             <Typography
//                                 sx={{
//                                     color: "orange",
//                                     font: "bold 16px NotoSansThai",
//                                     mt: 1,
//                                     padding: "5px"
//                                 }}
//                                 align="left"
//                             >
//                                 NOTE <br></br>

//                                 <Typography sx={{
//                                     color: "#003F51",
//                                     font: "normal 14px NotoSansThai",
//                                     padding: "10px"
//                                 }}>
//                                     1. If you wish to change an order that has already been placed. <br></br>
//                                     When the order is in the "Pending" stage, you must click the "Cancel" button.
//                                     <br></br>
//                                     <br></br>
//                                     2. The order status will change to "Cancelled" and there will be a "Reorder" button. <br></br>
//                                     When you click this button, a new, equivalent order will be created using the order detail data.
//                                 </Typography>
//                             </Typography>
//                         </Alert>
//                     </Box> */}
//                     {/* <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'bottom' }}> */}
//                         <Button
//                             variant={filter === 'All' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('All')}
//                         >
//                             All
//                         </Button>
//                         <Button
//                             variant={filter === 'Pending' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Pending')}
//                         >
//                             Pending
//                         </Button>
//                         <Button
//                             variant={filter === 'Received' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Received')}
//                         >
//                             Received
//                         </Button>
//                         <Button
//                             variant={filter === 'Approved' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Approved')}
//                         >
//                             Approved
//                         </Button>
//                         <Button
//                             variant={filter === 'Canceled' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Canceled')}
//                         >
//                             Cancelled
//                         </Button>
//                     </Box>
//                     <Box>
//                         <Alert
//                             icon={false}
//                             severity="info"
//                             sx={{backgroundColor: "#F1F1F1",
//                                 borderRadius: "15px 15px 15px 15px",
//                                 display: "flex",
//                                 justifyContent: "center", //จัดแกน x
//                                 alignItems: "center", //จัดแกน y
//                                 mr:5}}
//                         >
//                             <Typography
//                             sx={{
//                                 color: "orange",
//                                 font: "bold 16px NotoSansThai",
//                                 mt: 1,
//                                 padding: "5px"

//                             }}
//                             align="left"
//                         >
//                             NOTE <br></br>

//                             <Typography sx={{
//                                 color: "#003F51",
//                                 font: "normal 14px NotoSansThai",
//                                 padding: "5px"

//                             }}>
//                                 1.If you wish to change an order that has already been placed. <br></br>
//                                 When the order is in the "Pending" stage, you must click the "Cancel" button.
//                                 <br></br>
//                                 <br></br>
//                                 2.The order status will change to "Cancelled" and there will be a "Reorder" button. <br></br>
//                                 When you click this button, a new, equivalent order will be created using the order detail data.

//                             </Typography>
//                         </Typography>
//                         </Alert>
//                     </Box>
//                     {/* <Box sx={{
//                         backgroundColor: "#F1F1F1",
//                         borderRadius: "15px 15px 15px 15px",
//                         width: "600px",
//                         height: "200px",
//                         display: "flex",
//                         justifyContent: "center", //จัดแกน x
//                         alignItems: "center", //จัดแกน y
//                         ml: 2,
//                     }}>
//                         <Typography
//                             sx={{
//                                 color: "orange",
//                                 font: "bold 18px NotoSansThai",
//                                 mt: 1,
//                                 padding: "10px"

//                             }}
//                             align="left"
//                         >
//                             NOTE <br></br>

//                             <Typography sx={{
//                                 color: "#003F51",
//                                 font: "normal 16px NotoSansThai",
//                                 padding: "10px"

//                             }}>
//                                 1.If you wish to change an order that has already been placed.
//                                 When the order is in the "Pending" stage, you must click the "Cancel" button.
//                                 <br></br>
//                                 <br></br>
//                                 2.The order status will change to "Cancelled" and there will be a "Reorder" button.
//                                 When you click this button, a new, equivalent order will be created using the order detail data.

//                             </Typography>
//                         </Typography>
//                     </Box> */}
//                 </Box>

//                 {/* Search Bar */}
//                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', ml:5}}>
//                     <TextField
//                         label="Search by Date Created"
//                         type="date"
//                         InputLabelProps={{
//                             shrink: true,
//                         }}
//                         value={searchDate}
//                         onChange={(e) => setSearchDate(e.target.value)}
//                         sx={{ marginRight: 2 }}
//                     />
//                     <TextField
//                         label="Search by Order ID"
//                         value={searchOrderNo}
//                         onChange={(e) => setSearchOrderNo(e.target.value)}
//                         sx={{ marginRight: 5 }}
//                     />
//                 </Box>


//                 <Box p={5}>
//                     {loading ? (
//                         <LinearProgress />
//                     ) : (
//                         <TableContainer component={Paper}>
//                             <Table sx={{ minWidth: 700 }} aria-label="customized table">
//                                 <TableHead>
//                                     <TableRow>
//                                         <StyledTableCell align="center">#</StyledTableCell>
//                                         <StyledTableCell align="left">Order ID</StyledTableCell>
//                                         <StyledTableCell align="left">Date Created</StyledTableCell>
//                                         <StyledTableCell align="left">Total (฿)</StyledTableCell>
//                                         <StyledTableCell align="center">Total QTY</StyledTableCell>
//                                         <StyledTableCell align="center">Status</StyledTableCell>
//                                         <StyledTableCell align="center">Action</StyledTableCell>
//                                         <StyledTableCell align="center">Detail</StyledTableCell>
//                                     </TableRow>
//                                 </TableHead>
//                                 <TableBody>
//                                     {filteredRows.length > 0 ? (
//                                         filteredRows.map((row, index) => {
//                                             let statusText = "";
//                                             let statusColorClass = "";
//                                             let buttonColor = "primary";
//                                             let color = "";

//                                             switch (row.stepId) { // ใช้ stepId ในการ map สถานะ
//                                                 case 10:
//                                                     statusText = "Pending";
//                                                     buttonColor = "#68939F";
//                                                     color = "#A4A4A4";
//                                                     break;
//                                                 case 20:
//                                                     statusText = "Received";
//                                                     buttonColor = "#68939F";
//                                                     color = "#E6B100";
//                                                     break;
//                                                 case 50:
//                                                     statusText = "Approved";
//                                                     buttonColor = "success";
//                                                     color = "success.main";
//                                                     break;
//                                                 case 99:
//                                                     statusText = "Cancelled";
//                                                     buttonColor = "error";
//                                                     color = "error.main";
//                                                     break;
//                                                 default:
//                                                     statusText = "Unknown";
//                                                     buttonColor = "#68939F";
//                                                     color = "#68939F";
//                                             }

//                                             return (
//                                                 <StyledTableRow key={index}>
//                                                     <StyledTableCell align="center" className={statusColorClass}>
//                                                         {index + 1}
//                                                     </StyledTableCell>
//                                                     <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
//                                                     <StyledTableCell align="left">{formatDate(row.createdDate)}</StyledTableCell>
//                                                     <StyledTableCell align="right">{formatCurrency(row.amount)}</StyledTableCell>
//                                                     <StyledTableCell align="right">{row.totalQTY}</StyledTableCell>
//                                                     <StyledTableCell align="center">
//                                                         <Box
//                                                             sx={{
//                                                                 borderRadius: 1,
//                                                                 bgcolor: color,
//                                                                 color: 'secondary.contrastText',
//                                                                 px: 2,
//                                                                 py: 1,
//                                                                 display: 'flex',
//                                                                 justifyContent: 'center',
//                                                                 alignItems: 'center',
//                                                                 width: 'auto',
//                                                                 borderRadius: 50,
//                                                             }}
//                                                         >
//                                                             {statusText}
//                                                         </Box>
//                                                     </StyledTableCell>
//                                                     <StyledTableCell align="center">
//                                                         {row.stepId === 10 && (
//                                                             <Button
//                                                                 variant="contained"
//                                                                 color="primary"
//                                                                 sx={{
//                                                                     width: '135px',
//                                                                     height: '40px',
//                                                                     font: 'normal normal bold 15px NotoSansThai',
//                                                                     backgroundColor: '#68939F'
//                                                                 }}
//                                                                 onClick={() => {
//                                                                     // Add your cancel logic here
//                                                                     console.log("Cancel order:", row.orderNo);
//                                                                 }}
//                                                             >
//                                                                 <CloseIcon
//                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
//                                                                 />
//                                                                 Cancel
//                                                             </Button>
//                                                         )}
//                                                         {row.stepId === 99 && (
//                                                             <Button
//                                                                 variant="contained"
//                                                                 color="primary"
//                                                                 sx={{
//                                                                     width: '135px',
//                                                                     height: '40px',
//                                                                     font: 'normal normal bold 15px NotoSansThai',
//                                                                     backgroundColor: '#68939F'
//                                                                 }}
//                                                                 onClick={() => {
//                                                                     // Add your reorder logic here
//                                                                     console.log("Reorder:", row.orderNo);
//                                                                 }}
//                                                             >
//                                                                 <AutorenewIcon
//                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
//                                                                 />
//                                                                 Reorder
//                                                             </Button>
//                                                         )}
//                                                     </StyledTableCell>
//                                                     <StyledTableCell align="center">
//                                                         <Button
//                                                             variant="contained"
//                                                             color="warning"
//                                                             sx={{
//                                                                 width: '10',
//                                                                 height: '40px',
//                                                             }}
//                                                             href={`/orderComplete/${row.orderNo}`}
//                                                         >
//                                                             <FilePresentIcon />
//                                                         </Button>
//                                                     </StyledTableCell>
//                                                 </StyledTableRow>
//                                             );
//                                         })
//                                     ) : (
//                                         <Alert key="warning" variant="warning" className="text-center">
//                                             Order Not Found.
//                                         </Alert>
//                                     )}

//                                 </TableBody>
//                             </Table>
//                         </TableContainer>
//                     //     {/* Pagination */}
//                     // <Box mt={4} sx={{ display: 'flex', justifyContent: 'center' }}>
//                     //     <Pagination
//                     //         activePage={pageNo}
//                     //         itemsCountPerPage={pageSize}
//                     //         totalItemsCount={totalCount}
//                     //         pageRangeDisplayed={5}
//                     //         onChange={handlePageChange}
//                     //         itemClass="page-item"
//                     //         linkClass="page-link"
//                     //     />
//                     // </Box>
//                     // {/* END: Pagination */}
//                     )}
//                 </Box>
//                 {/* <Box p={3} sx={{ display: 'flex', justifyContent: 'center' }}>
//                     <Pagination
//                         count={pages}
//                         page={currentPage}
//                         onChange={handlePageChange}
//                         color="primary"
//                     />
//                 </Box> */}
//                 <Grid container justifyContent="flex-end" alignItems="center" mt={3}>
//                     <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
//                         <InputLabel>Items per page</InputLabel>
//                         <Select value={pageSize} onChange={handlePageSizeChange} label="Items per page">
//                             <MenuItem value={5}>5</MenuItem>
//                             <MenuItem value={10}>10</MenuItem>
//                             <MenuItem value={20}>20</MenuItem>
//                             <MenuItem value={50}>50</MenuItem>
//                         </Select>
//                     </FormControl>

//                     <Pagination
//                         count={Math.ceil(totalCount / pageSize)}
//                         page={pageNo}
//                         onChange={handlePageChange}
//                         color="primary"
//                     />
//                 </Grid>
//                 <Box p={5} align="center">
//                     <Button variant="contained"
//                         color="primary"
//                         sx={{
//                             font: 'normal normal bold 18px NotoSansThai',
//                             width: '500px',
//                             height: '40px',
//                         }} href="/main">New Order</Button>
//                 </Box>
//             </Grid>
//         </Grid>
//     );
// };

// export default HistoryPage;










// //สำรอง page
// import React, { useEffect, useState } from "react";
// // import Pagination from "react-js-pagination";
// import {
//     Box,
//     Breadcrumbs,
//     Container,
//     Divider,
//     Grid,
//     Pagination,
//     Typography,
//     Card,
//     CardActionArea,
//     CardContent,
//     CardMedia,
//     Button,
//     Alert,
//     TextField,
//     LinearProgress,
//     MenuItem,
//     Select,
//     InputLabel,
//     FormControl
// } from "@mui/material";
// import { styled } from '@mui/material/styles';
// import Table from '@mui/material/Table';
// import TableBody from '@mui/material/TableBody';
// import TableCell, { tableCellClasses } from '@mui/material/TableCell';
// import TableContainer from '@mui/material/TableContainer';
// import TableHead from '@mui/material/TableHead';
// import TableRow from '@mui/material/TableRow';
// import Paper from '@mui/material/Paper';
// import FilePresentIcon from '@mui/icons-material/FilePresent';
// import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
// import DiscountIcon from '@mui/icons-material/Discount';

// import OrderHistoryService from "../../services/OrderHistoryService";
// import CloseIcon from '@mui/icons-material/Close';
// import AutorenewIcon from '@mui/icons-material/Autorenew';

// //import { showLoading, unLoading } from "../../redux/action/loadingAction";


// const HistoryPage = () => {
//     const [filter, setFilter] = useState('All');
//     const [rows, setRows] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const customerId = "2";

//     const [pageNo, setPageNo] = useState(1);
//     // const pageSize = 10;
//     const [totalCount, setTotalCount] = useState(0);

//     // const [pages, setPages] = useState(1);
//     const [pageSize, setPageSize] = useState(5);
//     // const[currentPage, setCurrentPage] = useState(1);

//     const [searchDate, setSearchDate] = useState('');
//     const [searchOrderNo, setSearchOrderNo] = useState('');

//     const handleFilterChange = (status) => {
//         setFilter(status);
//     };


//     // handlePageChange(pageNumber) {
//     //     dispatch(showLoading());
//     //     setPageNo(pageNumber - 1);
//     //     dispatch(unLoading());
//     // }

//     // const handlePageChange = (page) => {
//     //     setCurrentPage(page);
//     //   };

//     const handlePageChange = (event, value) => {
//         setPageNo(value);
//     }

//     const handlePageSizeChange = (event) => {
//         setPageSize(event.target.value);
//         setPageNo(1);        
//     }


//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const response = await OrderHistoryService.findByCustomerId(customerId);
//                 console.log("Fetched data:", response); // เพิ่มการ log ข้อมูลที่ได้
//                 setRows(response);
//             } catch (error) {
//                 console.error("Error fetching data:", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchData();
//     }, [customerId, filter, pageNo, pageSize]);

//     const pharse = [
//         { id: '1', point: 20000, disCount: 40, pointStat: 1, setPoint: 1 },
//         { id: '2', point: 25000, disCount: 50, pointStat: 20000, setPoint: 1 },
//         { id: '3', point: 20000, disCount: 40, pointStat: 1, setPoint: 2 },
//         { id: '4', point: 25000, disCount: 50, pointStat: 20000, setPoint: 2 },
//     ];
//     const value = 20001;

//     const getSortPointStat = (pharse, value) => {
//         const items = pharse
//             .filter(item => item.pointStat < value)
//             .sort((a, b) => b.pointStat - a.pointStat);

//         return items.length > 0 ? items[0] : null;
//     };

//     const item = getSortPointStat(pharse, value);
//     const totPoint = item.point;
//     const totDisCount = item.disCount;

//     const valuePoint = parseInt(value, 10);
//     const valueMaxPoint = parseInt(totPoint, 10);

//     let percenPoint = 0;

//     if (valueMaxPoint !== 0) {
//         percenPoint = (valuePoint / valueMaxPoint) * 100;
//     } if (valuePoint > valueMaxPoint) {
//         percenPoint = 100;
//     }
//     const percentagePoint = percenPoint;

//     const filteredRows = rows.filter(row => {
//         const matchesFilter = filter === 'All' || 
//             (filter === 'Pending' && row.stepId === 10) || 
//             (filter === 'Received' && row.stepId === 20) || 
//             (filter === 'Approved' && row.stepId === 50) || 
//             (filter === 'Canceled' && row.stepId === 99);

//         const matchesDate = searchDate === '' || row.createdDate.includes(searchDate);
//         const matchesOrderNo = searchOrderNo === '' || row.orderNo.includes(searchOrderNo);

//         return matchesFilter && matchesDate && matchesOrderNo;
//     });

//     console.log("Rows data:", rows);

//     const profile = [{
//         name: "Thanapon Kulket",
//         location: "132 Soi Charoenrat 7 Bangklo Bangkholaem Bangkok 10120 Thailand",
//         phone: "0123456789"
//     }]

//     const formatDate = (dateString) => {
//         const [year, month, day] = dateString.split(' ')[0].split('-');
//         const time = dateString.split(' ')[1];
//         return `${day}-${month}-${year} ${time}`;
//     };

//     // ฟังก์ชันสำหรับจัดรูปแบบจำนวนเงิน
//     const formatCurrency = (amount) => {
//         return Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
//     };

//     const StyledTableCell = styled(TableCell)(({ theme }) => ({
//         [`&.${tableCellClasses.head}`]: {
//             backgroundColor: '#68939F',
//             color: theme.palette.common.white,
//             font: 'normal normal bold 18px NotoSansThai'
//         },
//         [`&.${tableCellClasses.body}`]: {
//             font: 'normal normal bold 16px NotoSansThai',
//             color: '#254151'
//         },
//     }));

//     const StyledTableRow = styled(TableRow)(({ theme }) => ({
//         '&:nth-of-type(odd)': {
//         },
//         '&:last-child td, &:last-child th': {
//             border: 0,
//         },
//     }));

//     return (
//         <Grid container lg={12} sx={{ minHeight: "100vh" }}>
//             <Grid item lg={2} mt={5} p={1}>
//                 <Box sx={{ display: "flex", margin: "auto", flexDirection: "column" }}>
//                     {profile.map((pro) => (
//                         <>
//                             <CardMedia
//                                 sx={{
//                                     width: 200,
//                                     height: 200,
//                                     position: 'absolute',
//                                     top: 120,
//                                     left: 45,
//                                     border: '11px solid #003F51',
//                                     opacity: 1,
//                                     borderRadius: 50,
//                                 }}
//                                 component="img"
//                                 image="https://pbs.twimg.com/media/FxmtpfSacAI8UBs?format=jpg&name=large"
//                             />
//                             <CardContent sx={{ my: 25 }}>
//                                 <Box sx={{ my: 5 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} ><CardGiftcardIcon /> {value} / {totPoint}</Typography>
//                                     <Typography sx={{ color: 'red', font: 'normal normal bold 18px NotoSansThai' }} ><DiscountIcon /> Discount {totDisCount} %</Typography>
//                                     <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
//                                         <Box sx={{ my: 2, width: '100%', mr: 1, position: 'relative' }}>
//                                             <LinearProgress
//                                                 variant="determinate"
//                                                 value={percentagePoint}
//                                                 sx={{ height: '20px', borderRadius: 50 }}
//                                             />
//                                             <Box
//                                                 sx={{
//                                                     top: 0,
//                                                     left: 0,
//                                                     bottom: 0,
//                                                     right: 0,
//                                                     position: 'absolute',
//                                                     display: 'flex',
//                                                     alignItems: 'center',
//                                                     justifyContent: 'center',
//                                                 }}
//                                             >
//                                                 <Typography variant="body2" sx={{ color: 'white', font: 'normal normal bold 16px NotoSansThai' }} >{`${percentagePoint.toFixed(0)}%`}</Typography>
//                                             </Box>
//                                         </Box>
//                                     </Box>
//                                 </Box>
//                                 <Box sx={{ my: 5 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{pro.name}</Typography>
//                                 </Box>
//                                 <Box sx={{ my: 3 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{pro.location}</Typography>
//                                 </Box>
//                                 <Box sx={{ my: 3 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{pro.phone}</Typography>
//                                 </Box>
//                             </CardContent>
//                         </>
//                     ))}
//                 </Box>
//             </Grid>
//             <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />
//             <Grid item lg={8}>
//                 {/* ปกติ p=5 แต่ปรับ */}
//                 <Box p={1} sx={{ml:5, mt:5}}>
//                     <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
//                 </Box>

//                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', ml:5, mb:5}}>
//                 <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
//                     {/* <Box>
//                         <Alert
//                             icon={false}
//                             severity="info"
//                             sx={{
//                                 backgroundColor: "#F1F1F1",
//                                 borderRadius: "15px 15px 15px 15px",
//                                 display: "flex",
//                                 justifyContent: "center",
//                                 alignItems: "center",
//                                 mb: 2, // เพิ่ม margin bottom เพื่อเว้นที่ให้ปุ่ม
//                                 ml: 70
//                             }}
//                         >
//                             <Typography
//                                 sx={{
//                                     color: "orange",
//                                     font: "bold 16px NotoSansThai",
//                                     mt: 1,
//                                     padding: "5px"
//                                 }}
//                                 align="left"
//                             >
//                                 NOTE <br></br>

//                                 <Typography sx={{
//                                     color: "#003F51",
//                                     font: "normal 14px NotoSansThai",
//                                     padding: "10px"
//                                 }}>
//                                     1. If you wish to change an order that has already been placed. <br></br>
//                                     When the order is in the "Pending" stage, you must click the "Cancel" button.
//                                     <br></br>
//                                     <br></br>
//                                     2. The order status will change to "Cancelled" and there will be a "Reorder" button. <br></br>
//                                     When you click this button, a new, equivalent order will be created using the order detail data.
//                                 </Typography>
//                             </Typography>
//                         </Alert>
//                     </Box> */}
//                     {/* <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'bottom' }}> */}
//                         <Button
//                             variant={filter === 'All' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('All')}
//                         >
//                             All
//                         </Button>
//                         <Button
//                             variant={filter === 'Pending' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Pending')}
//                         >
//                             Pending
//                         </Button>
//                         <Button
//                             variant={filter === 'Received' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Received')}
//                         >
//                             Received
//                         </Button>
//                         <Button
//                             variant={filter === 'Approved' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Approved')}
//                         >
//                             Approved
//                         </Button>
//                         <Button
//                             variant={filter === 'Canceled' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Canceled')}
//                         >
//                             Cancelled
//                         </Button>
//                     </Box>
//                     <Box>
//                         <Alert
//                             icon={false}
//                             severity="info"
//                             sx={{backgroundColor: "#F1F1F1",
//                                 borderRadius: "15px 15px 15px 15px",
//                                 display: "flex",
//                                 justifyContent: "center", //จัดแกน x
//                                 alignItems: "center", //จัดแกน y
//                                 mr:5}}
//                         >
//                             <Typography
//                             sx={{
//                                 color: "orange",
//                                 font: "bold 16px NotoSansThai",
//                                 mt: 1,
//                                 padding: "5px"

//                             }}
//                             align="left"
//                         >
//                             NOTE <br></br>

//                             <Typography sx={{
//                                 color: "#003F51",
//                                 font: "normal 14px NotoSansThai",
//                                 padding: "5px"

//                             }}>
//                                 1.If you wish to change an order that has already been placed. <br></br>
//                                 When the order is in the "Pending" stage, you must click the "Cancel" button.
//                                 <br></br>
//                                 <br></br>
//                                 2.The order status will change to "Cancelled" and there will be a "Reorder" button. <br></br>
//                                 When you click this button, a new, equivalent order will be created using the order detail data.

//                             </Typography>
//                         </Typography>
//                         </Alert>
//                     </Box>
//                     {/* <Box sx={{
//                         backgroundColor: "#F1F1F1",
//                         borderRadius: "15px 15px 15px 15px",
//                         width: "600px",
//                         height: "200px",
//                         display: "flex",
//                         justifyContent: "center", //จัดแกน x
//                         alignItems: "center", //จัดแกน y
//                         ml: 2,
//                     }}>
//                         <Typography
//                             sx={{
//                                 color: "orange",
//                                 font: "bold 18px NotoSansThai",
//                                 mt: 1,
//                                 padding: "10px"

//                             }}
//                             align="left"
//                         >
//                             NOTE <br></br>

//                             <Typography sx={{
//                                 color: "#003F51",
//                                 font: "normal 16px NotoSansThai",
//                                 padding: "10px"

//                             }}>
//                                 1.If you wish to change an order that has already been placed.
//                                 When the order is in the "Pending" stage, you must click the "Cancel" button.
//                                 <br></br>
//                                 <br></br>
//                                 2.The order status will change to "Cancelled" and there will be a "Reorder" button.
//                                 When you click this button, a new, equivalent order will be created using the order detail data.

//                             </Typography>
//                         </Typography>
//                     </Box> */}
//                 </Box>

//                 {/* Search Bar */}
//                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', ml:5}}>
//                     <TextField
//                         label="Search by Date Created"
//                         type="date"
//                         InputLabelProps={{
//                             shrink: true,
//                         }}
//                         value={searchDate}
//                         onChange={(e) => setSearchDate(e.target.value)}
//                         sx={{ marginRight: 2 }}
//                     />
//                     <TextField
//                         label="Search by Order ID"
//                         value={searchOrderNo}
//                         onChange={(e) => setSearchOrderNo(e.target.value)}
//                         sx={{ marginRight: 5 }}
//                     />
//                 </Box>


//                 <Box p={5}>
//                     {loading ? (
//                         <LinearProgress />
//                     ) : (
//                         <TableContainer component={Paper}>
//                             <Table sx={{ minWidth: 700 }} aria-label="customized table">
//                                 <TableHead>
//                                     <TableRow>
//                                         <StyledTableCell align="center">#</StyledTableCell>
//                                         <StyledTableCell align="left">Order ID</StyledTableCell>
//                                         <StyledTableCell align="left">Date Created</StyledTableCell>
//                                         <StyledTableCell align="left">Total (฿)</StyledTableCell>
//                                         <StyledTableCell align="center">Total QTY</StyledTableCell>
//                                         <StyledTableCell align="center">Status</StyledTableCell>
//                                         <StyledTableCell align="center">Action</StyledTableCell>
//                                         <StyledTableCell align="center">Detail</StyledTableCell>
//                                     </TableRow>
//                                 </TableHead>
//                                 <TableBody>
//                                     {filteredRows.length > 0 ? (
//                                         filteredRows.map((row, index) => {
//                                             let statusText = "";
//                                             let statusColorClass = "";
//                                             let buttonColor = "primary";
//                                             let color = "";

//                                             switch (row.stepId) { // ใช้ stepId ในการ map สถานะ
//                                                 case 10:
//                                                     statusText = "Pending";
//                                                     buttonColor = "#68939F";
//                                                     color = "#A4A4A4";
//                                                     break;
//                                                 case 20:
//                                                     statusText = "Received";
//                                                     buttonColor = "#68939F";
//                                                     color = "#E6B100";
//                                                     break;
//                                                 case 50:
//                                                     statusText = "Approved";
//                                                     buttonColor = "success";
//                                                     color = "success.main";
//                                                     break;
//                                                 case 99:
//                                                     statusText = "Cancelled";
//                                                     buttonColor = "error";
//                                                     color = "error.main";
//                                                     break;
//                                                 default:
//                                                     statusText = "Unknown";
//                                                     buttonColor = "#68939F";
//                                                     color = "#68939F";
//                                             }

//                                             return (
//                                                 <StyledTableRow key={index}>
//                                                     <StyledTableCell align="center" className={statusColorClass}>
//                                                         {index + 1}
//                                                     </StyledTableCell>
//                                                     <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
//                                                     <StyledTableCell align="left">{formatDate(row.createdDate)}</StyledTableCell>
//                                                     <StyledTableCell align="right">{formatCurrency(row.amount)}</StyledTableCell>
//                                                     <StyledTableCell align="right">{row.totalQTY}</StyledTableCell>
//                                                     <StyledTableCell align="center">
//                                                         <Box
//                                                             sx={{
//                                                                 borderRadius: 1,
//                                                                 bgcolor: color,
//                                                                 color: 'secondary.contrastText',
//                                                                 px: 2,
//                                                                 py: 1,
//                                                                 display: 'flex',
//                                                                 justifyContent: 'center',
//                                                                 alignItems: 'center',
//                                                                 width: 'auto',
//                                                                 borderRadius: 50,
//                                                             }}
//                                                         >
//                                                             {statusText}
//                                                         </Box>
//                                                     </StyledTableCell>
//                                                     <StyledTableCell align="center">
//                                                         {row.stepId === 10 && (
//                                                             <Button
//                                                                 variant="contained"
//                                                                 color="primary"
//                                                                 sx={{
//                                                                     width: '135px',
//                                                                     height: '40px',
//                                                                     font: 'normal normal bold 15px NotoSansThai',
//                                                                     backgroundColor: '#68939F'
//                                                                 }}
//                                                                 onClick={() => {
//                                                                     // Add your cancel logic here
//                                                                     console.log("Cancel order:", row.orderNo);
//                                                                 }}
//                                                             >
//                                                                 <CloseIcon
//                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
//                                                                 />
//                                                                 Cancel
//                                                             </Button>
//                                                         )}
//                                                         {row.stepId === 99 && (
//                                                             <Button
//                                                                 variant="contained"
//                                                                 color="primary"
//                                                                 sx={{
//                                                                     width: '135px',
//                                                                     height: '40px',
//                                                                     font: 'normal normal bold 15px NotoSansThai',
//                                                                     backgroundColor: '#68939F'
//                                                                 }}
//                                                                 onClick={() => {
//                                                                     // Add your reorder logic here
//                                                                     console.log("Reorder:", row.orderNo);
//                                                                 }}
//                                                             >
//                                                                 <AutorenewIcon
//                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
//                                                                 />
//                                                                 Reorder
//                                                             </Button>
//                                                         )}
//                                                     </StyledTableCell>
//                                                     <StyledTableCell align="center">
//                                                         <Button
//                                                             variant="contained"
//                                                             color="warning"
//                                                             sx={{
//                                                                 width: '10',
//                                                                 height: '40px',
//                                                             }}
//                                                             href={`/orderComplete/${row.orderNo}`}
//                                                         >
//                                                             <FilePresentIcon />
//                                                         </Button>
//                                                     </StyledTableCell>
//                                                 </StyledTableRow>
//                                             );
//                                         })
//                                     ) : (
//                                         <Alert key="warning" variant="warning" className="text-center">
//                                             Order Not Found.
//                                         </Alert>
//                                     )}

//                                 </TableBody>
//                             </Table>
//                         </TableContainer>
//                     //     {/* Pagination */}
//                     // <Box mt={4} sx={{ display: 'flex', justifyContent: 'center' }}>
//                     //     <Pagination
//                     //         activePage={pageNo}
//                     //         itemsCountPerPage={pageSize}
//                     //         totalItemsCount={totalCount}
//                     //         pageRangeDisplayed={5}
//                     //         onChange={handlePageChange}
//                     //         itemClass="page-item"
//                     //         linkClass="page-link"
//                     //     />
//                     // </Box>
//                     // {/* END: Pagination */}
//                     )}
//                 </Box>
//                 {/* <Box p={3} sx={{ display: 'flex', justifyContent: 'center' }}>
//                     <Pagination
//                         count={pages}
//                         page={currentPage}
//                         onChange={handlePageChange}
//                         color="primary"
//                     />
//                 </Box> */}
//                 <Grid container justifyContent="flex-end" alignItems="center" mt={3}>
//                     <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
//                         <InputLabel>Items per page</InputLabel>
//                         <Select value={pageSize} onChange={handlePageSizeChange} label="Items per page">
//                             <MenuItem value={5}>5</MenuItem>
//                             <MenuItem value={10}>10</MenuItem>
//                             <MenuItem value={20}>20</MenuItem>
//                             <MenuItem value={50}>50</MenuItem>
//                         </Select>
//                     </FormControl>

//                     <Pagination
//                         count={Math.ceil(totalCount / pageSize)}
//                         page={pageNo}
//                         onChange={handlePageChange}
//                         color="primary"
//                     />
//                 </Grid>
//                 <Box p={5} align="center">
//                     <Button variant="contained"
//                         color="primary"
//                         sx={{
//                             font: 'normal normal bold 18px NotoSansThai',
//                             width: '500px',
//                             height: '40px',
//                         }} href="/main">New Order</Button>
//                 </Box>
//             </Grid>
//         </Grid>
//     );
// };

// export default HistoryPage;




import React, { useEffect, useState } from "react";
import {
    Box,
    Breadcrumbs,
    Container,
    Divider,
    Grid,
    Pagination,
    Typography,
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
    FormControl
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



const HistoryPage = () => {
    const [filter, setFilter] = useState('All');
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const customerId = "1";

    const [pageNo, setPageNo] = useState(1);
    // const pageSize = 10;
    const [totalCount, setTotalCount] = useState(0);

    // const [pages, setPages] = useState(1);
    const [pageSize, setPageSize] = useState(5);
    // const[currentPage, setCurrentPage] = useState(1);

    //const [searchDate, setSearchDate] = useState('');
    const [searchStartDate, setSearchStartDate] = useState('');
    const [searchEndDate, setSearchEndDate] = useState('');
    const [searchOrderNo, setSearchOrderNo] = useState('');

    const handleFilterChange = (status) => {
        setFilter(status);
        setPageNo(1); // รีเซ็ตหน้าเป็นหน้าแรกเมื่อเปลี่ยนฟิลเตอร์
    };

    const handlePageChange = (event, value) => {
        setPageNo(value);
    }

    const handlePageSizeChange = (event) => {
        setPageSize(event.target.value);
        setPageNo(1);        
    }


    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await OrderHistoryService.findByCustomerId(customerId);
                console.log("Fetched data:", response); // เพิ่มการ log ข้อมูลที่ได้
                setRows(response);
                setTotalCount(response.length);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [customerId, filter, pageNo, pageSize]);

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

    const filteredRows = rows.filter(row => {
        const matchesFilter = filter === 'All' || 
            (filter === 'Pending' && row.stepId === 10) || 
            (filter === 'Received' && row.stepId === 20) || 
            (filter === 'Approved' && row.stepId === 50) || 
            (filter === 'Canceled' && row.stepId === 99);

            const orderDate = new Date(row.createdDate.split(' ')[0]);
            const matchesStartDate = searchStartDate === '' || orderDate >= new Date(searchStartDate);
            const matchesEndDate = searchEndDate === '' || orderDate <= new Date(searchEndDate);
            const matchesOrderNo = searchOrderNo === '' || row.orderNo.includes(searchOrderNo);
    
            return matchesFilter && matchesStartDate && matchesEndDate && matchesOrderNo;
        });

    const paginatedRows = filteredRows.slice((pageNo - 1) * pageSize, pageNo * pageSize);
    
    console.log("Rows data:", rows);

    const profile = [{
        name: "Thanapon Kulket",
        location: "132 Soi Charoenrat 7 Bangklo Bangkholaem Bangkok 10120 Thailand",
        phone: "0123456789"
    }]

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
            font: 'normal normal bold 18px NotoSansThai'
        },
        [`&.${tableCellClasses.body}`]: {
            font: 'normal normal bold 16px NotoSansThai',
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

    return (
        <Grid container lg={12} sx={{ minHeight: "100vh" }}>
            <Grid item lg={2} mt={5} p={1}>
                <Box sx={{ display: "flex", margin: "auto", flexDirection: "column" }}>
                    {profile.map((pro) => (
                        <Box sx={{ position: 'relative'}}>
                            <CardMedia
                                sx={{
                                    width: '100%',
                                    maxWidth: 200,
                                    maxHeight: 200,
                                    height: 'auto',
                                    
                                    
                                    border: '11px solid #003F51',
                                    opacity: 1,
                                    borderRadius: 50,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto', // Center the image horizontally
                                }}
                                component="img"
                                image="https://pbs.twimg.com/media/FxmtpfSacAI8UBs?format=jpg&name=large"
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
                                <Box sx={{ my: 5 }}>
                                    <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{pro.name}</Typography>
                                </Box>
                                <Box sx={{ my: 3 }}>
                                    <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{pro.location}</Typography>
                                </Box>
                                <Box sx={{ my: 3 }}>
                                    <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{pro.phone}</Typography>
                                </Box>
                            </CardContent>
                        </Box>
                    ))}
                </Box>
            </Grid>
            <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />
            <Grid item lg={9.7}>
                {/* ปกติ p=5 แต่ปรับ */}
                <Box p={1} sx={{ml:5, mt:5}}>
                    <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
                </Box>

                <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', ml:5, mb:5}}>
                <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        <Button
                            variant={filter === 'All' ? 'contained' : 'text'}
                            sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2 }}
                            onClick={() => handleFilterChange('All')}
                        >
                            All
                        </Button>
                        <Button
                            variant={filter === 'Pending' ? 'contained' : 'text'}
                            sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2   }}
                            onClick={() => handleFilterChange('Pending')}
                        >
                            Pending
                        </Button>
                        <Button
                            variant={filter === 'Received' ? 'contained' : 'text'}
                            sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2   }}
                            onClick={() => handleFilterChange('Received')}
                        >
                            Received
                        </Button>
                        <Button
                            variant={filter === 'Approved' ? 'contained' : 'text'}
                            sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2   }}
                            onClick={() => handleFilterChange('Approved')}
                        >
                            Approved
                        </Button>
                        <Button
                            variant={filter === 'Canceled' ? 'contained' : 'text'}
                            sx={{ font: 'normal normal bold 18px NotoSansThai', flexBasis: '50%', flexGrow: 1, mr: 2   }}
                            onClick={() => handleFilterChange('Canceled')}
                        >
                            Cancelled
                        </Button>
                    </Box>
                    <Box>
                        <Alert
                            icon={false}
                            severity="info"
                            sx={{backgroundColor: "#F1F1F1",
                                borderRadius: "15px 15px 15px 15px",
                                display: "flex",
                                justifyContent: "center", //จัดแกน x
                                alignItems: "center", //จัดแกน y
                                mr:5,
                                ml:5,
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

                {/* Search Bar */}
                <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml:5}}>
                {/* <Typography sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', border:2, borderColor:'grey', ml:5}}>Search by Date Created
                <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', ml:5}}> */}
                <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center'}}>
                <TextField
                            label="Start Date"
                            type="date"
                            value={searchStartDate}
                            onChange={(e) => setSearchStartDate(e.target.value)}
                            variant="outlined"
                            InputLabelProps={{
                                shrink: true,
                            }}
                            sx={{ marginRight: '16px' }}
                        />
                        <TextField
                            label="End Date"
                            type="date"
                            value={searchEndDate}
                            onChange={(e) => setSearchEndDate(e.target.value)}
                            variant="outlined"
                            InputLabelProps={{
                                shrink: true,
                            }}
                            sx={{ marginRight: '16px' }}
                        />
                    </Box>
                        {/* </Box>
                        </Typography> */}
                    {/* <TextField
                        label="Search by Order ID"
                        value={searchOrderNo}
                        onChange={(e) => setSearchOrderNo(e.target.value)}
                        sx={{ marginRight: 5 }}
                        variant="outlined"            
                    /> */}

{/* <Box sx={{ display: 'flex', justifyContent: 'flex-start', ml:5 }}>
                    <FormControl variant="outlined" size="small" sx={{ width: '120px', mr:1 }}>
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
                    <Pagination
                        count={Math.ceil(filteredRows.length / pageSize)}
                        page={pageNo}
                        onChange={handlePageChange}
                        color="primary"
                        sx={{ mr: 3 }}
                    />

                </Box> */}
                </Box>
                <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ml:5}}>
                <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center'}}>
                    <TextField
                        label="Search by Order ID"
                        value={searchOrderNo}
                        onChange={(e) => setSearchOrderNo(e.target.value)}
                     
                        variant="outlined"            
                    />

                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, ml:5 }}>
                    <FormControl variant="outlined" size="small" sx={{ width: '120px', mr:1 }}>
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
                    <Pagination
                        count={Math.ceil(filteredRows.length / pageSize)}
                        page={pageNo}
                        onChange={handlePageChange}
                        color="primary"
                        sx={{ mr: 3 }}
                    />
                    </Box>

                </Box>
                

                <Box p={5}>
                    {loading ? (
                        <LinearProgress />
                    ) : (
                        <TableContainer component={Paper}>
                            <Table sx={{ minWidth: 700 }} aria-label="customized table">
                                <TableHead>
                                    <TableRow>
                                        <StyledTableCell align="center">#</StyledTableCell>
                                        <StyledTableCell align="left">Order ID</StyledTableCell>
                                        <StyledTableCell align="left">Date Created</StyledTableCell>
                                        <StyledTableCell align="left">Total (฿)</StyledTableCell>
                                        <StyledTableCell align="center">Total QTY</StyledTableCell>
                                        <StyledTableCell align="center">Status</StyledTableCell>
                                        <StyledTableCell align="center">Action</StyledTableCell>
                                        <StyledTableCell align="center">Detail</StyledTableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {filteredRows.length > 0 ? (
                                        paginatedRows.map((row, index) => {
                                            let statusText = "";
                                            let statusColorClass = "";
                                            let buttonColor = "primary";
                                            let color = "";

                                            switch (row.stepId) { // ใช้ stepId ในการ map สถานะ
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
                                            }

                                            return (
                                                <StyledTableRow key={index}>
                                                    <StyledTableCell align="center" className={statusColorClass}>
                                                        {index + 1}
                                                    </StyledTableCell>
                                                    <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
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
                                                        {row.stepId === 10 && (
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
                                                                    // Add your cancel logic here
                                                                    console.log("Cancel order:", row.orderNo);
                                                                }}
                                                            >
                                                                <CloseIcon
                                                                    sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
                                                                />
                                                                Cancel
                                                            </Button>
                                                        )}
                                                        {row.stepId === 99 && (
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
                                                                    // Add your reorder logic here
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
                                                            href={`/orderComplete/${row.orderNo}`}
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
                    )}
                </Box>
                
                {/* <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, ml:5 }}>
                    <FormControl variant="outlined" size="small" sx={{ width: '120px', mr:1 }}>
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
                    <Pagination
                        count={Math.ceil(filteredRows.length / pageSize)}
                        page={pageNo}
                        onChange={handlePageChange}
                        color="primary"
                        sx={{ mr: 3 }}
                    />

                </Box> */}
                <Box p={5} align="center">
                    <Button variant="contained"
                        color="primary"
                        sx={{
                            font: 'normal normal bold 18px NotoSansThai',
                            width: '500px',
                            height: '40px',
                        }} href="/main">New Order</Button>
                </Box>
            </Grid>
        </Grid>
    );
};

export default HistoryPage;




























































//อันนี้คือใกล้เสร็จแล้ว
// import React, { useEffect, useState } from "react";
// import {
//     Box,
//     Breadcrumbs,
//     Container,
//     Divider,
//     Grid,
//     Pagination,
//     Typography,
//     Card,
//     CardActionArea,
//     CardContent,
//     CardMedia,
//     Button,
//     Alert,
//     TextField,
//     LinearProgress,
//     MenuItem,
//     Select,
//     InputLabel,
//     FormControl
// } from "@mui/material";
// import { styled } from '@mui/material/styles';
// import Table from '@mui/material/Table';
// import TableBody from '@mui/material/TableBody';
// import TableCell, { tableCellClasses } from '@mui/material/TableCell';
// import TableContainer from '@mui/material/TableContainer';
// import TableHead from '@mui/material/TableHead';
// import TableRow from '@mui/material/TableRow';
// import Paper from '@mui/material/Paper';
// import FilePresentIcon from '@mui/icons-material/FilePresent';
// import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
// import DiscountIcon from '@mui/icons-material/Discount';

// import OrderHistoryService from "../../services/OrderHistoryService";
// import CloseIcon from '@mui/icons-material/Close';
// import AutorenewIcon from '@mui/icons-material/Autorenew';


// const HistoryPage = () => {
//     const [filter, setFilter] = useState('All');
//     const [rows, setRows] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const customerId = "2";

//     const [pageNo, setPageNo] = useState(1);
//     // const pageSize = 10;
//     const [totalCount, setTotalCount] = useState(0);

//     // const [pages, setPages] = useState(1);
//     const [pageSize, setPageSize] = useState(5);
//     // const[currentPage, setCurrentPage] = useState(1);

//     //const [searchDate, setSearchDate] = useState('');
//     const [searchStartDate, setSearchStartDate] = useState('');
//     const [searchEndDate, setSearchEndDate] = useState('');
//     const [searchOrderNo, setSearchOrderNo] = useState('');

//     const handleFilterChange = (status) => {
//         setFilter(status);
//         setPageNo(1); // รีเซ็ตหน้าเป็นหน้าแรกเมื่อเปลี่ยนฟิลเตอร์
//     };

//     const handlePageChange = (event, value) => {
//         setPageNo(value);
//     }

//     const handlePageSizeChange = (event) => {
//         setPageSize(event.target.value);
//         setPageNo(1);        
//     }


//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const response = await OrderHistoryService.findByCustomerId(customerId);
//                 console.log("Fetched data:", response); // เพิ่มการ log ข้อมูลที่ได้
//                 setRows(response);
//                 setTotalCount(response.length);
//             } catch (error) {
//                 console.error("Error fetching data:", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchData();
//     }, [customerId, filter, pageNo, pageSize]);

//     const pharse = [
//         { id: '1', point: 20000, disCount: 40, pointStat: 1, setPoint: 1 },
//         { id: '2', point: 25000, disCount: 50, pointStat: 20000, setPoint: 1 },
//         { id: '3', point: 20000, disCount: 40, pointStat: 1, setPoint: 2 },
//         { id: '4', point: 25000, disCount: 50, pointStat: 20000, setPoint: 2 },
//     ];
//     const value = 20001;

//     const getSortPointStat = (pharse, value) => {
//         const items = pharse
//             .filter(item => item.pointStat < value)
//             .sort((a, b) => b.pointStat - a.pointStat);

//         return items.length > 0 ? items[0] : null;
//     };

//     const item = getSortPointStat(pharse, value);
//     const totPoint = item.point;
//     const totDisCount = item.disCount;

//     const valuePoint = parseInt(value, 10);
//     const valueMaxPoint = parseInt(totPoint, 10);

//     let percenPoint = 0;

//     if (valueMaxPoint !== 0) {
//         percenPoint = (valuePoint / valueMaxPoint) * 100;
//     } if (valuePoint > valueMaxPoint) {
//         percenPoint = 100;
//     }
//     const percentagePoint = percenPoint;

//     const filteredRows = rows.filter(row => {
//         const matchesFilter = filter === 'All' || 
//             (filter === 'Pending' && row.stepId === 10) || 
//             (filter === 'Received' && row.stepId === 20) || 
//             (filter === 'Approved' && row.stepId === 50) || 
//             (filter === 'Canceled' && row.stepId === 99);

//             const orderDate = new Date(row.createdDate.split(' ')[0]);
//             const matchesStartDate = searchStartDate === '' || orderDate >= new Date(searchStartDate);
//             const matchesEndDate = searchEndDate === '' || orderDate <= new Date(searchEndDate);
//             const matchesOrderNo = searchOrderNo === '' || row.orderNo.includes(searchOrderNo);
    
//             return matchesFilter && matchesStartDate && matchesEndDate && matchesOrderNo;
//         });

//     const paginatedRows = filteredRows.slice((pageNo - 1) * pageSize, pageNo * pageSize);
    
//     console.log("Rows data:", rows);

//     const profile = [{
//         name: "Thanapon Kulket",
//         location: "132 Soi Charoenrat 7 Bangklo Bangkholaem Bangkok 10120 Thailand",
//         phone: "0123456789"
//     }]

//     const formatDate = (dateString) => {
//         const [year, month, day] = dateString.split(' ')[0].split('-');
//         const time = dateString.split(' ')[1];
//         return `${day}-${month}-${year} ${time}`;
//     };

//     // ฟังก์ชันสำหรับจัดรูปแบบจำนวนเงิน
//     const formatCurrency = (amount) => {
//         return Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
//     };

//     const StyledTableCell = styled(TableCell)(({ theme }) => ({
//         [`&.${tableCellClasses.head}`]: {
//             backgroundColor: '#68939F',
//             color: theme.palette.common.white,
//             font: 'normal normal bold 18px NotoSansThai'
//         },
//         [`&.${tableCellClasses.body}`]: {
//             font: 'normal normal bold 16px NotoSansThai',
//             color: '#254151'
//         },
//     }));

//     const StyledTableRow = styled(TableRow)(({ theme }) => ({
//         '&:nth-of-type(odd)': {
//         },
//         '&:last-child td, &:last-child th': {
//             border: 0,
//         },
//     }));

//     return (
//         <Grid container lg={12} sx={{ minHeight: "100vh" }}>
//             <Grid item lg={2} mt={5} p={1}>
//                 <Box sx={{ display: "flex", margin: "auto", flexDirection: "column" }}>
//                     {profile.map((pro) => (
//                         <>
//                             <CardMedia
//                                 sx={{
//                                     width: 200,
//                                     height: 200,
//                                     position: 'absolute',
//                                     top: 120,
//                                     left: 45,
//                                     border: '11px solid #003F51',
//                                     opacity: 1,
//                                     borderRadius: 50,
//                                 }}
//                                 component="img"
//                                 image="https://pbs.twimg.com/media/FxmtpfSacAI8UBs?format=jpg&name=large"
//                             />
//                             <CardContent sx={{ my: 25 }}>
//                                 <Box sx={{ my: 5 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} ><CardGiftcardIcon /> {value} / {totPoint}</Typography>
//                                     <Typography sx={{ color: 'red', font: 'normal normal bold 18px NotoSansThai' }} ><DiscountIcon /> Discount {totDisCount} %</Typography>
//                                     <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
//                                         <Box sx={{ my: 2, width: '100%', mr: 1, position: 'relative' }}>
//                                             <LinearProgress
//                                                 variant="determinate"
//                                                 value={percentagePoint}
//                                                 sx={{ height: '20px', borderRadius: 50 }}
//                                             />
//                                             <Box
//                                                 sx={{
//                                                     top: 0,
//                                                     left: 0,
//                                                     bottom: 0,
//                                                     right: 0,
//                                                     position: 'absolute',
//                                                     display: 'flex',
//                                                     alignItems: 'center',
//                                                     justifyContent: 'center',
//                                                 }}
//                                             >
//                                                 <Typography variant="body2" sx={{ color: 'white', font: 'normal normal bold 16px NotoSansThai' }} >{`${percentagePoint.toFixed(0)}%`}</Typography>
//                                             </Box>
//                                         </Box>
//                                     </Box>
//                                 </Box>
//                                 <Box sx={{ my: 5 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{pro.name}</Typography>
//                                 </Box>
//                                 <Box sx={{ my: 3 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{pro.location}</Typography>
//                                 </Box>
//                                 <Box sx={{ my: 3 }}>
//                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{pro.phone}</Typography>
//                                 </Box>
//                             </CardContent>
//                         </>
//                     ))}
//                 </Box>
//             </Grid>
//             <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />
//             <Grid item lg={8}>
//                 {/* ปกติ p=5 แต่ปรับ */}
//                 <Box p={1} sx={{ml:5, mt:5}}>
//                     <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
//                 </Box>

//                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', ml:5, mb:5}}>
//                 <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
//                         <Button
//                             variant={filter === 'All' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('All')}
//                         >
//                             All
//                         </Button>
//                         <Button
//                             variant={filter === 'Pending' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Pending')}
//                         >
//                             Pending
//                         </Button>
//                         <Button
//                             variant={filter === 'Received' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Received')}
//                         >
//                             Received
//                         </Button>
//                         <Button
//                             variant={filter === 'Approved' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Approved')}
//                         >
//                             Approved
//                         </Button>
//                         <Button
//                             variant={filter === 'Canceled' ? 'contained' : 'text'}
//                             sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                             onClick={() => handleFilterChange('Canceled')}
//                         >
//                             Cancelled
//                         </Button>
//                     </Box>
//                     <Box>
//                         <Alert
//                             icon={false}
//                             severity="info"
//                             sx={{backgroundColor: "#F1F1F1",
//                                 borderRadius: "15px 15px 15px 15px",
//                                 display: "flex",
//                                 justifyContent: "center", //จัดแกน x
//                                 alignItems: "center", //จัดแกน y
//                                 mr:5}}
//                         >
//                             <Typography
//                             sx={{
//                                 color: "orange",
//                                 font: "bold 16px NotoSansThai",
//                                 mt: 1,
//                                 padding: "5px"

//                             }}
//                             align="left"
//                         >
//                             NOTE <br></br>

//                             <Typography sx={{
//                                 color: "#003F51",
//                                 font: "normal 14px NotoSansThai",
//                                 padding: "5px"

//                             }}>
//                                 1.If you wish to change an order that has already been placed. <br></br>
//                                 When the order is in the "Pending" stage, you must click the "Cancel" button.
//                                 <br></br>
//                                 <br></br>
//                                 2.The order status will change to "Cancelled" and there will be a "Reorder" button. <br></br>
//                                 When you click this button, a new, equivalent order will be created using the order detail data.

//                             </Typography>
//                         </Typography>
//                         </Alert>
//                     </Box>
//                 </Box>

//                 {/* Search Bar */}
//                 <Box p={1} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', ml:5}}>
//                 <TextField
//                             label="Start Date"
//                             type="date"
//                             value={searchStartDate}
//                             onChange={(e) => setSearchStartDate(e.target.value)}
//                             variant="outlined"
//                             InputLabelProps={{
//                                 shrink: true,
//                             }}
//                             sx={{ marginRight: '16px' }}
//                         />
//                         <TextField
//                             label="End Date"
//                             type="date"
//                             value={searchEndDate}
//                             onChange={(e) => setSearchEndDate(e.target.value)}
//                             variant="outlined"
//                             InputLabelProps={{
//                                 shrink: true,
//                             }}
//                             sx={{ marginRight: '16px' }}
//                         />
//                     <TextField
//                         label="Search by Order ID"
//                         value={searchOrderNo}
//                         onChange={(e) => setSearchOrderNo(e.target.value)}
//                         sx={{ marginRight: 5 }}
//                         variant="outlined"            
//                     />
//                 </Box>


//                 <Box p={5}>
//                     {loading ? (
//                         <LinearProgress />
//                     ) : (
//                         <TableContainer component={Paper}>
//                             <Table sx={{ minWidth: 700 }} aria-label="customized table">
//                                 <TableHead>
//                                     <TableRow>
//                                         <StyledTableCell align="center">#</StyledTableCell>
//                                         <StyledTableCell align="left">Order ID</StyledTableCell>
//                                         <StyledTableCell align="left">Date Created</StyledTableCell>
//                                         <StyledTableCell align="left">Total (฿)</StyledTableCell>
//                                         <StyledTableCell align="center">Total QTY</StyledTableCell>
//                                         <StyledTableCell align="center">Status</StyledTableCell>
//                                         <StyledTableCell align="center">Action</StyledTableCell>
//                                         <StyledTableCell align="center">Detail</StyledTableCell>
//                                     </TableRow>
//                                 </TableHead>
//                                 <TableBody>
//                                     {filteredRows.length > 0 ? (
//                                         paginatedRows.map((row, index) => {
//                                             let statusText = "";
//                                             let statusColorClass = "";
//                                             let buttonColor = "primary";
//                                             let color = "";

//                                             switch (row.stepId) { // ใช้ stepId ในการ map สถานะ
//                                                 case 10:
//                                                     statusText = "Pending";
//                                                     buttonColor = "#68939F";
//                                                     color = "#A4A4A4";
//                                                     break;
//                                                 case 20:
//                                                     statusText = "Received";
//                                                     buttonColor = "#68939F";
//                                                     color = "#E6B100";
//                                                     break;
//                                                 case 50:
//                                                     statusText = "Approved";
//                                                     buttonColor = "success";
//                                                     color = "success.main";
//                                                     break;
//                                                 case 99:
//                                                     statusText = "Cancelled";
//                                                     buttonColor = "error";
//                                                     color = "error.main";
//                                                     break;
//                                                 default:
//                                                     statusText = "Unknown";
//                                                     buttonColor = "#68939F";
//                                                     color = "#68939F";
//                                             }

//                                             return (
//                                                 <StyledTableRow key={index}>
//                                                     <StyledTableCell align="center" className={statusColorClass}>
//                                                         {index + 1}
//                                                     </StyledTableCell>
//                                                     <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
//                                                     <StyledTableCell align="left">{formatDate(row.createdDate)}</StyledTableCell>
//                                                     <StyledTableCell align="right">{formatCurrency(row.amount)}</StyledTableCell>
//                                                     <StyledTableCell align="right">{row.totalQTY}</StyledTableCell>
//                                                     <StyledTableCell align="center">
//                                                         <Box
//                                                             sx={{
//                                                                 borderRadius: 1,
//                                                                 bgcolor: color,
//                                                                 color: 'secondary.contrastText',
//                                                                 px: 2,
//                                                                 py: 1,
//                                                                 display: 'flex',
//                                                                 justifyContent: 'center',
//                                                                 alignItems: 'center',
//                                                                 width: 'auto',
//                                                                 borderRadius: 50,
//                                                             }}
//                                                         >
//                                                             {statusText}
//                                                         </Box>
//                                                     </StyledTableCell>
//                                                     <StyledTableCell align="center">
//                                                         {row.stepId === 10 && (
//                                                             <Button
//                                                                 variant="contained"
//                                                                 color="primary"
//                                                                 sx={{
//                                                                     width: '135px',
//                                                                     height: '40px',
//                                                                     font: 'normal normal bold 15px NotoSansThai',
//                                                                     backgroundColor: '#68939F'
//                                                                 }}
//                                                                 onClick={() => {
//                                                                     // Add your cancel logic here
//                                                                     console.log("Cancel order:", row.orderNo);
//                                                                 }}
//                                                             >
//                                                                 <CloseIcon
//                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
//                                                                 />
//                                                                 Cancel
//                                                             </Button>
//                                                         )}
//                                                         {row.stepId === 99 && (
//                                                             <Button
//                                                                 variant="contained"
//                                                                 color="primary"
//                                                                 sx={{
//                                                                     width: '135px',
//                                                                     height: '40px',
//                                                                     font: 'normal normal bold 15px NotoSansThai',
//                                                                     backgroundColor: '#68939F'
//                                                                 }}
//                                                                 onClick={() => {
//                                                                     // Add your reorder logic here
//                                                                     console.log("Reorder:", row.orderNo);
//                                                                 }}
//                                                             >
//                                                                 <AutorenewIcon
//                                                                     sx={{ color: "white", fontSize: "30px", marginRight: "5px" }}
//                                                                 />
//                                                                 Reorder
//                                                             </Button>
//                                                         )}
//                                                     </StyledTableCell>
//                                                     <StyledTableCell align="center">
//                                                         <Button
//                                                             variant="contained"
//                                                             color="warning"
//                                                             sx={{
//                                                                 width: '10',
//                                                                 height: '40px',
//                                                             }}
//                                                             href={`/orderComplete/${row.orderNo}`}
//                                                         >
//                                                             <FilePresentIcon />
//                                                         </Button>
//                                                     </StyledTableCell>
//                                                 </StyledTableRow>
//                                             );
//                                         })
//                                     ) : (
//                                         <Alert key="warning" variant="warning" className="text-center">
//                                             Order Not Found.
//                                         </Alert>
//                                     )}

//                                 </TableBody>
//                             </Table>
//                         </TableContainer>
//                     )}
//                 </Box>
                
//                 <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
//                                 <Pagination
//                                     count={Math.ceil(filteredRows.length / pageSize)}
//                                     page={pageNo}
//                                     onChange={handlePageChange}
//                                     color="primary"
//                                     sx={{mr:3}}
//                                 />
//                                 <FormControl variant="outlined" size="small" sx={{ width: '100px', mr: 5 }}>
//                                     <Select
//                                         value={pageSize}
//                                         onChange={handlePageSizeChange}
//                                     >
//                                         <MenuItem value={5}>5</MenuItem>
//                                         <MenuItem value={10}>10</MenuItem>
//                                         <MenuItem value={20}>20</MenuItem>
//                                     </Select>
//                                 </FormControl>
//                             </Box>
//                 <Box p={5} align="center">
//                     <Button variant="contained"
//                         color="primary"
//                         sx={{
//                             font: 'normal normal bold 18px NotoSansThai',
//                             width: '500px',
//                             height: '40px',
//                         }} href="/main">New Order</Button>
//                 </Box>
//             </Grid>
//         </Grid>
//     );
// };

// export default HistoryPage;
