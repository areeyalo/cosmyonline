// import React, { useEffect, useState } from "react";
// import {
//     Box,
//     Breadcrumbs,
//     Container,
//     Divider,
//     Grid,
//     Typography,
//     Card,
//     CardActionArea,
//     CardContent,
//     CardMedia,
//     Button,
//     Alert,
//     LinearProgress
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


// const HistoryPage = () => {
//     const [filter, setFilter] = useState('All');
//     const [rows, setRows] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const customerId = "95847";
//     const handleFilterChange = (status) => {
//         setFilter(status);
//     };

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
//     }, []);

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

//     const filteredRows = filter === 'All' ? rows : rows.filter(row => row.status === filter);
//     console.log("Rows data:", rows);

//     const profile = [{
//         name: "Thanapon Kulket",
//         location: "132 Soi Charoenrat 7 Bangklo Bangkholaem Bangkok 10120 Thailand",
//         phone: "0123456789"
//     }]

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
//                 <Box p={5}>
//                     <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
//                 </Box>
//                 <Box p={5}>
//                     <Button
//                         variant={filter === 'All' ? 'contained' : 'text'}
//                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                         onClick={() => handleFilterChange('All')}
//                     >
//                         All
//                     </Button>
//                     <Button
//                         variant={filter === 'Pending' ? 'contained' : 'text'}
//                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                         onClick={() => handleFilterChange('Pending')}
//                     >
//                         Pending
//                     </Button>
//                     <Button
//                         variant={filter === 'Received' ? 'contained' : 'text'}
//                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                         onClick={() => handleFilterChange('Received')}
//                     >
//                         Received
//                     </Button>
//                     <Button
//                         variant={filter === 'Approved' ? 'contained' : 'text'}
//                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                         onClick={() => handleFilterChange('Approved')}
//                     >
//                         Approved
//                     </Button>
//                     <Button
//                         variant={filter === 'Cancel' ? 'contained' : 'text'}
//                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
//                         onClick={() => handleFilterChange('Cancel')}
//                     >
//                         Cancel
//                     </Button>
//                     <Box p={5}>
//                         {loading ? (
//                             <LinearProgress />
//                         ) : (
//                             <TableContainer component={Paper}>
//                                 <Table sx={{ minWidth: 700 }} aria-label="customized table">
//                                     <TableHead>
//                                         <TableRow>
//                                             <StyledTableCell align="center">#</StyledTableCell>
//                                             <StyledTableCell align="left">Order ID</StyledTableCell>
//                                             <StyledTableCell align="left">Date Create</StyledTableCell>
//                                             <StyledTableCell align="left">Amount</StyledTableCell>
//                                             <StyledTableCell align="center">Status</StyledTableCell>
//                                             <StyledTableCell align="center">File</StyledTableCell>
//                                         </TableRow>
//                                     </TableHead>
//                                     <TableBody>
//                                         {filteredRows.length > 0 ? (
//                                             filteredRows.map((row, index) => {
//                                                 let statusText = "";
//                                                 let statusColorClass = "";
//                                                 let buttonColor = "primary";
//                                                 let color = "";

//                                                 switch (row.stepId) { // ใช้ stepId ในการ map สถานะ
//                                                     case 10:
//                                                         statusText = "Pending";
//                                                         statusColorClass = "text-warning";
//                                                         buttonColor = "warning";
//                                                         color = "warning.main";
//                                                         break;
//                                                     case 20:
//                                                         statusText = "Received";
//                                                         statusColorClass = "text-info";
//                                                         buttonColor = "info";
//                                                         color = "info.main";
//                                                         break;
//                                                     case 50:
//                                                         statusText = "Approved";
//                                                         statusColorClass = "text-success";
//                                                         buttonColor = "success";
//                                                         color = "success.main";
//                                                         break;
//                                                     case 99:
//                                                         statusText = "Canceled";
//                                                         statusColorClass = "text-danger";
//                                                         buttonColor = "error";
//                                                         color = "error.main";
//                                                         break;
//                                                     default:
//                                                         statusText = "Unknown";
//                                                         statusColorClass = "";
//                                                         buttonColor = "default";
//                                                         color = "default.main";
//                                                 }

//                                                 return (
//                                                     <StyledTableRow key={index}>
//                                                         <StyledTableCell align="center" className={statusColorClass}>
//                                                             {index + 1}
//                                                         </StyledTableCell>
//                                                         <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
//                                                         <StyledTableCell align="left">{row.createdDate}</StyledTableCell>
//                                                         <StyledTableCell align="left">฿ {row.amount}</StyledTableCell>
//                                                         <StyledTableCell align="center">
//                                                             <Box
//                                                                 sx={{
//                                                                     borderRadius: 1,
//                                                                     bgcolor: color,
//                                                                     color: 'secondary.contrastText',
//                                                                     px: 2,
//                                                                     py: 1,
//                                                                     display: 'flex',
//                                                                     justifyContent: 'center',
//                                                                     alignItems: 'center',
//                                                                     width: 'auto',
//                                                                     borderRadius: 50,
//                                                                 }}
//                                                             >
//                                                                 {statusText}
//                                                             </Box>
//                                                         </StyledTableCell>
//                                                         <StyledTableCell align="center">
//                                                             <Button
//                                                                 variant="contained"
//                                                                 color="warning"
//                                                                 sx={{
//                                                                     width: '10',
//                                                                     height: '40px',
//                                                                 }}
//                                                                 href={`/orderComplete/${row.orderNo}`}
//                                                             >
//                                                                 <FilePresentIcon />
//                                                             </Button>
//                                                         </StyledTableCell>
//                                                     </StyledTableRow>
//                                                 );
//                                             })
//                                         ) : (
//                                             <Alert key="warning" variant="warning" className="text-center">
//                                                 Order Not Found.
//                                             </Alert>
//                                         )}

//                                     </TableBody>
//                                 </Table>
//                             </TableContainer>
//                         )}
//                     </Box>
//                 </Box>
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

// //ก่อนเปลี่ยนเป็น orderNo dateCreate
// // import React, { useEffect, useState } from "react";
// // import {
// //     Box,
// //     Breadcrumbs,
// //     Container,
// //     Divider,
// //     Grid,
// //     Typography,
// //     Card,
// //     CardActionArea,
// //     CardContent,
// //     CardMedia,
// //     Button,
// //     Alert,
// //     LinearProgress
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


// // const HistoryPage = () => {
// //     const [filter, setFilter] = useState('All');
// //     const [rows, setRows] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const customerId = "95847";
// //     const handleFilterChange = (status) => {
// //         setFilter(status);
// //     };

// //     useEffect(() => {
// //         const fetchData = async () => {
// //             try {
// //                 const response = await OrderHistoryService.findByCustomerId(customerId);
// //                 console.log("Fetched data:", response); // เพิ่มการ log ข้อมูลที่ได้
// //                 setRows(response);
// //             } catch (error) {
// //                 console.error("Error fetching data:", error);
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };

// //         fetchData();
// //     }, []);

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

// //     const filteredRows = filter === 'All' ? rows : rows.filter(row => row.status === filter);

// //     const profile = [{
// //         name: "Thanapon Kulket",
// //         location: "132 Soi Charoenrat 7 Bangklo Bangkholaem Bangkok 10120 Thailand",
// //         phone: "0123456789"
// //     }]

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

// //     return (
// //         <Grid container lg={12} sx={{ minHeight: "100vh" }}>
// //             <Grid item lg={2} mt={5} p={1}>
// //                 <Box sx={{ display: "flex", margin: "auto", flexDirection: "column" }}>
// //                     {profile.map((pro) => (
// //                         <>
// //                             <CardMedia
// //                                 sx={{
// //                                     width: 200,
// //                                     height: 200,
// //                                     position: 'absolute',
// //                                     top: 120,
// //                                     left: 45,
// //                                     border: '11px solid #003F51',
// //                                     opacity: 1,
// //                                     borderRadius: 50,
// //                                 }}
// //                                 component="img"
// //                                 image="https://pbs.twimg.com/media/FxmtpfSacAI8UBs?format=jpg&name=large"
// //                             />
// //                             <CardContent sx={{ my: 25 }}>
// //                                 <Box sx={{ my: 5 }}>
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
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{pro.name}</Typography>
// //                                 </Box>
// //                                 <Box sx={{ my: 3 }}>
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{pro.location}</Typography>
// //                                 </Box>
// //                                 <Box sx={{ my: 3 }}>
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{pro.phone}</Typography>
// //                                 </Box>
// //                             </CardContent>
// //                         </>
// //                     ))}
// //                 </Box>
// //             </Grid>
// //             <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />
// //             <Grid item lg={8}>
// //                 <Box p={5}>
// //                     <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
// //                 </Box>
// //                 <Box p={5}>
// //                     <Button
// //                         variant={filter === 'All' ? 'contained' : 'text'}
// //                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
// //                         onClick={() => handleFilterChange('All')}
// //                     >
// //                         All
// //                     </Button>
// //                     <Button
// //                         variant={filter === 'Approved' ? 'contained' : 'text'}
// //                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
// //                         onClick={() => handleFilterChange('Approved')}
// //                     >
// //                         Approved
// //                     </Button>
// //                     <Button
// //                         ariant={filter === 'Pending' ? 'contained' : 'text'}
// //                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
// //                         onClick={() => handleFilterChange('Pending')}
// //                     >
// //                         Pending
// //                     </Button>
// //                     <Button
// //                         variant={filter === 'Cancel' ? 'contained' : 'text'}
// //                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
// //                         onClick={() => handleFilterChange('Cancel')}
// //                     >
// //                         Cancel
// //                     </Button>
// //                     <Box p={5}>
// //                         {loading ? (
// //                             <LinearProgress />
// //                         ) : (
// //                             <TableContainer component={Paper}>
// //                                 <Table sx={{ minWidth: 700 }} aria-label="customized table">
// //                                     <TableHead>
// //                                         <TableRow>
// //                                             <StyledTableCell align="center">#</StyledTableCell>
// //                                             <StyledTableCell align="left">Order ID</StyledTableCell>
// //                                             <StyledTableCell align="left">Date Create</StyledTableCell>
// //                                             <StyledTableCell align="left">Amount</StyledTableCell>
// //                                             <StyledTableCell align="center">Status</StyledTableCell>
// //                                             <StyledTableCell align="center">File</StyledTableCell>
// //                                         </TableRow>
// //                                     </TableHead>
// //                                     <TableBody>
// //                                         {filteredRows.length > 0 ? (
// //                                             filteredRows.map((row, index) => {
// //                                                 let statusColorClass = "";
// //                                                 let buttonColor = "primary";
// //                                                 let color = "";
// //                                                 switch (row.status) {
// //                                                     case "Approved":
// //                                                         statusColorClass = "text-success";
// //                                                         buttonColor = "success";
// //                                                         color = "success.main";
// //                                                         break;
// //                                                     case "Pending":
// //                                                         statusColorClass = "text-warning";
// //                                                         buttonColor = "warning";
// //                                                         color = "warning.main";
// //                                                         break;
// //                                                     case "Cancel":
// //                                                         statusColorClass = "text-danger";
// //                                                         buttonColor = "error";
// //                                                         color = "error.main";
// //                                                         break;
// //                                                     default:
// //                                                         statusColorClass = "";
// //                                                         buttonColor = "error";
// //                                                         color = "error.main";
// //                                                 }

// //                                                 return (
// //                                                     <StyledTableRow key={index}>
// //                                                         <StyledTableCell align="center" className={statusColorClass}>
// //                                                             {index + 1}
// //                                                         </StyledTableCell>
// //                                                         <StyledTableCell align="left">{row.orderId}</StyledTableCell>
// //                                                         <StyledTableCell align="left">{row.dateCreate}</StyledTableCell>
// //                                                         <StyledTableCell align="left">฿ {row.amount}</StyledTableCell>
// //                                                         <StyledTableCell align="center">
// //                                                             <Box
// //                                                                 sx={{
// //                                                                     borderRadius: 1,
// //                                                                     bgcolor: color,
// //                                                                     color: 'secondary.contrastText',
// //                                                                     px: 2,
// //                                                                     py: 1,
// //                                                                     display: 'flex',
// //                                                                     justifyContent: 'center',
// //                                                                     alignItems: 'center',
// //                                                                     width: 'auto',
// //                                                                     borderRadius: 50,
// //                                                                 }}
// //                                                             >
// //                                                                 {row.status}
// //                                                             </Box>
// //                                                         </StyledTableCell>
// //                                                         <StyledTableCell align="center">
// //                                                             <Button
// //                                                                 variant="contained"
// //                                                                 color="warning"
// //                                                                 sx={{
// //                                                                     width: '10',
// //                                                                     height: '40px',
// //                                                                 }}
// //                                                                 href={`/orderComplete/${row.orderId}`}
// //                                                             >
// //                                                                 <FilePresentIcon />
// //                                                             </Button>
// //                                                         </StyledTableCell>
// //                                                     </StyledTableRow>
// //                                                 );
// //                                             })
// //                                         ) : (
// //                                             <Alert key="warning" variant="warning" className="text-center">
// //                                                 Order Not Found.
// //                                             </Alert>
// //                                         )}
// //                                     </TableBody>
// //                                 </Table>
// //                             </TableContainer>
// //                         )}
// //                     </Box>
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

// //แบบดั้งเดิม
// // import React, { useEffect, useState } from "react";
// // import {
// //     Box,
// //     Breadcrumbs,
// //     Container,
// //     Divider,
// //     Grid,
// //     Typography,
// //     Card,
// //     CardActionArea,
// //     CardContent,
// //     CardMedia,
// //     Button,
// //     Alert,
// //     LinearProgress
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

// // import OrderHistoryService from "../../services/OrderSerivce";


// // const HistoryPage = () => {
// //     const [filter, setFilter] = useState('All');

// //     const handleFilterChange = (status) => {
// //         setFilter(status);
// //     };

// //     function createData(name, calories, fat, carbs, protein) {
// //         return { name, calories, fat, carbs, protein };
// //     }

// //     const rows = [  //ต้องแก้ตรงนี้ให้ดึงข้อมูลจากฐานข้อมูล
// //         createData('1', 'XXX-0000-0000', '01 - 05 - 2024', '10,152,500.56', 'Approved'),
// //         createData('2', 'XXX-0000-0015', '01 - 05 - 2024', '30,152,896.00', 'Pending'),
// //         createData('3', 'XXX-0000-0015', '01 - 05 - 2024', '1,000,452.26', 'Cancel'),
// //     ];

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

// //     //ต้องแก้ตรงนี้ เปลี่ยนจาก rows เป็น OrderHistoryService
// //     const filteredRows = filter === 'All' ? rows : rows.filter(row => row.protein === filter);

// //     const profile = [{
// //         name: "Thanapon Kulket",
// //         location: "132 Soi Charoenrat 7 Bangklo Bangkholaem Bangkok 10120 Thailand",
// //         phone: "0123456789"
// //     }]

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
// //         // hide last border
// //         '&:last-child td, &:last-child th': {
// //             border: 0,
// //         },
// //     }));

// //     return (
// //         <Grid container lg={12} sx={{ minHeight: "100vh" }}>
// //             <Grid item lg={2} mt={5} p={1}>
// //                 <Box sx={{ display: "flex", margin: "auto", flexDirection: "column" }}>
// //                     {profile.map((pro) => (
// //                         <>
// //                             <CardMedia
// //                                 sx={{
// //                                     width: 200,
// //                                     height: 200,
// //                                     position: 'absolute',
// //                                     top: 120,
// //                                     left: 45,
// //                                     border: '11px solid #003F51',
// //                                     opacity: 1,
// //                                     borderRadius: 50,
// //                                 }}
// //                                 component="img"
// //                                 image="https://pbs.twimg.com/media/FxmtpfSacAI8UBs?format=jpg&name=large"
// //                             />
// //                             <CardContent sx={{ my: 25 }}>
// //                                 <Box sx={{ my: 5 }}>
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
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 18px NotoSansThai' }} >{pro.name}</Typography>
// //                                 </Box>
// //                                 <Box sx={{ my: 3 }}>
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{pro.location}</Typography>
// //                                 </Box>
// //                                 <Box sx={{ my: 3 }}>
// //                                     <Typography sx={{ color: '#254151', font: 'normal normal bold 16px NotoSansThai' }}>{pro.phone}</Typography>
// //                                 </Box>
// //                             </CardContent>
// //                         </>
// //                     ))}
// //                 </Box>

// //             </Grid>
// //             <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />
// //             <Grid item lg={8}>
// //                 <Box p={5}>
// //                     <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
// //                 </Box>
// //                 <Box p={5}>
// //                     <Button
// //                         variant={filter === 'All' ? 'contained' : 'text'}
// //                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
// //                         onClick={() => handleFilterChange('All')}
// //                     >
// //                         All
// //                     </Button>
// //                     <Button
// //                         variant={filter === 'Approved' ? 'contained' : 'text'}
// //                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
// //                         onClick={() => handleFilterChange('Approved')}
// //                     >
// //                         Approved
// //                     </Button>
// //                     <Button
// //                         ariant={filter === 'Pending' ? 'contained' : 'text'}
// //                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
// //                         onClick={() => handleFilterChange('Pending')}
// //                     >
// //                         Pending
// //                     </Button>
// //                     <Button
// //                         variant={filter === 'Cancel' ? 'contained' : 'text'}
// //                         sx={{ font: 'normal normal bold 18px NotoSansThai' }}
// //                         onClick={() => handleFilterChange('Cancel')}
// //                     >
// //                         Cancel
// //                     </Button>
// //                     <Box p={5}>
// //                         <TableContainer component={Paper}>
// //                             <Table sx={{ minWidth: 700 }} aria-label="customized table">
// //                                 <TableHead>
// //                                     <TableRow>
// //                                         <StyledTableCell align="center">#</StyledTableCell>
// //                                         <StyledTableCell align="left">Order ID</StyledTableCell>
// //                                         <StyledTableCell align="left">Date Create</StyledTableCell>
// //                                         <StyledTableCell align="left">Amount</StyledTableCell>
// //                                         <StyledTableCell align="center">Status</StyledTableCell>
// //                                         <StyledTableCell align="center">File</StyledTableCell>
// //                                     </TableRow>
// //                                 </TableHead>
// //                                 <TableBody>
// //                                     {filteredRows.length > 0 ? (
// //                                         filteredRows.map((row) => {
// //                                             let statusColorClass = "";
// //                                             let buttonColor = "primary";
// //                                             let color = "";
// //                                             switch (row.protein) {
// //                                                 case "Approved":
// //                                                     statusColorClass = "text-success";
// //                                                     buttonColor = "success";
// //                                                     color = "success.main";
// //                                                     break;
// //                                                 case "Pending":
// //                                                     statusColorClass = "text-warning";
// //                                                     buttonColor = "warning";
// //                                                     color = "warning.main";
// //                                                     break;
// //                                                 case "Cancel":
// //                                                     statusColorClass = "text-danger";
// //                                                     buttonColor = "error";
// //                                                     color = "error.main";
// //                                                     break;
// //                                                 default:
// //                                                     statusColorClass = "";
// //                                                     buttonColor = "error";
// //                                                     color = "error.main";
// //                                             }

// //                                             return (
// //                                                 <StyledTableRow key={row.name}>
// //                                                     <StyledTableCell align="center" className={statusColorClass}>
// //                                                         {row.name}
// //                                                     </StyledTableCell>
// //                                                     <StyledTableCell align="left">{row.calories}</StyledTableCell>
// //                                                     <StyledTableCell align="left">{row.fat}</StyledTableCell>
// //                                                     <StyledTableCell align="left">฿ {row.carbs}</StyledTableCell>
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
// //                                                             {row.protein}
// //                                                         </Box>
// //                                                     </StyledTableCell>
// //                                                     <StyledTableCell align="center">
// //                                                         <Button
// //                                                             variant="contained"
// //                                                             color="warning"
// //                                                             sx={{
// //                                                                 width: '10',
// //                                                                 height: '40px',
// //                                                             }}
// //                                                             href={`/orderComplete/${row.calories}`}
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
// //                     </Box>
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

import React, { useEffect, useState } from "react";
import {
    Box,
    Breadcrumbs,
    Container,
    Divider,
    Grid,
    Typography,
    Card,
    CardActionArea,
    CardContent,
    CardMedia,
    Button,
    Alert,
    LinearProgress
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


const HistoryPage = () => {
    const [filter, setFilter] = useState('All');
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const customerId = "95847";

    const handleFilterChange = (status) => {
        setFilter(status);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await OrderHistoryService.findByCustomerId(customerId);
                console.log("Fetched data:", response); // เพิ่มการ log ข้อมูลที่ได้
                setRows(response);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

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

    const filteredRows = filter === 'All' ? rows : rows.filter(row => {
        switch (filter) {
            case 'Pending':
                return row.stepId === 10;
            case 'Received':
                return row.stepId === 20;
            case 'Approved':
                return row.stepId === 50;
            case 'Canceled':
                return row.stepId === 99;
            default:
                return true;
        }
    });

    console.log("Rows data:", rows);

    const profile = [{
        name: "Thanapon Kulket",
        location: "132 Soi Charoenrat 7 Bangklo Bangkholaem Bangkok 10120 Thailand",
        phone: "0123456789"
    }]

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
                        <>
                            <CardMedia
                                sx={{
                                    width: 200,
                                    height: 200,
                                    position: 'absolute',
                                    top: 120,
                                    left: 45,
                                    border: '11px solid #003F51',
                                    opacity: 1,
                                    borderRadius: 50,
                                }}
                                component="img"
                                image="https://pbs.twimg.com/media/FxmtpfSacAI8UBs?format=jpg&name=large"
                            />
                            <CardContent sx={{ my: 25 }}>
                                <Box sx={{ my: 5 }}>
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
                        </>
                    ))}
                </Box>
            </Grid>
            <Divider orientation="vertical" variant="middle" flexItem sx={{ borderColor: '#68939F' }} />
            <Grid item lg={8}>
                <Box p={5}>
                    <Typography sx={{ color: '#254151', font: 'normal normal bold 32px NotoSansThai' }}>Order History</Typography>
                </Box>
                <Box p={5}>
                    <Button
                        variant={filter === 'All' ? 'contained' : 'text'}
                        sx={{ font: 'normal normal bold 18px NotoSansThai' }}
                        onClick={() => handleFilterChange('All')}
                    >
                        All
                    </Button>
                    <Button
                        variant={filter === 'Pending' ? 'contained' : 'text'}
                        sx={{ font: 'normal normal bold 18px NotoSansThai' }}
                        onClick={() => handleFilterChange('Pending')}
                    >
                        Pending
                    </Button>
                    <Button
                        variant={filter === 'Received' ? 'contained' : 'text'}
                        sx={{ font: 'normal normal bold 18px NotoSansThai' }}
                        onClick={() => handleFilterChange('Received')}
                    >
                        Received
                    </Button>
                    <Button
                        variant={filter === 'Approved' ? 'contained' : 'text'}
                        sx={{ font: 'normal normal bold 18px NotoSansThai' }}
                        onClick={() => handleFilterChange('Approved')}
                    >
                        Approved
                    </Button>
                    <Button
                        variant={filter === 'Canceled' ? 'contained' : 'text'}
                        sx={{ font: 'normal normal bold 18px NotoSansThai' }}
                        onClick={() => handleFilterChange('Canceled')}
                    >
                        Canceled
                    </Button>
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
                                            <StyledTableCell align="left">Date Create</StyledTableCell>
                                            <StyledTableCell align="left">Amount</StyledTableCell>
                                            <StyledTableCell align="center">Status</StyledTableCell>
                                            <StyledTableCell align="center">File</StyledTableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {filteredRows.length > 0 ? (
                                            filteredRows.map((row, index) => {
                                                let statusText = "";
                                                let statusColorClass = "";
                                                let buttonColor = "primary";
                                                let color = "";

                                                switch (row.stepId) { // ใช้ stepId ในการ map สถานะ
                                                    case 10:
                                                        statusText = "Pending";
                                                        statusColorClass = "text-warning";
                                                        buttonColor = "warning";
                                                        color = "warning.main";
                                                        break;
                                                    case 20:
                                                        statusText = "Received";
                                                        statusColorClass = "text-info";
                                                        buttonColor = "info";
                                                        color = "info.main";
                                                        break;
                                                    case 50:
                                                        statusText = "Approved";
                                                        statusColorClass = "text-success";
                                                        buttonColor = "success";
                                                        color = "success.main";
                                                        break;
                                                    case 99:
                                                        statusText = "Canceled";
                                                        statusColorClass = "text-danger";
                                                        buttonColor = "error";
                                                        color = "error.main";
                                                        break;
                                                    default:
                                                        statusText = "Unknown";
                                                        statusColorClass = "";
                                                        buttonColor = "default";
                                                        color = "default.main";
                                                }

                                                return (
                                                    <StyledTableRow key={index}>
                                                        <StyledTableCell align="center" className={statusColorClass}>
                                                            {index + 1}
                                                        </StyledTableCell>
                                                        <StyledTableCell align="left">{row.orderNo}</StyledTableCell>
                                                        <StyledTableCell align="left">{row.createdDate}</StyledTableCell>
                                                        <StyledTableCell align="left">฿ {row.amount}</StyledTableCell>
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
                </Box>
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
