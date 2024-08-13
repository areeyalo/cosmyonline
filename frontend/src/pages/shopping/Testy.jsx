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
    const customerId = "2";

    const [pageNo, setPageNo] = useState(1);
    const [totalCount, setTotalCount] = useState(0);

    const [pageSize, setPageSize] = useState(5);

    const [searchDate, setSearchDate] = useState('');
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

        const matchesDate = searchDate === '' || row.createdDate.includes(searchDate);
        const matchesOrderNo = searchOrderNo === '' || row.orderNo.includes(searchOrderNo);

        return matchesFilter && matchesDate && matchesOrderNo;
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
                                    <Typography sx={{ color: '#254151', font: 'normal normal 16px NotoSansThai' }}>{pro.phone}</Typography>
                                </Box>
                            </CardContent>
                        </>
                    ))}
                </Box>
            </Grid>
            <Grid item lg={10} mt={5}>
                <Container maxWidth="lg" sx={{ backgroundColor: "white" }}>
                    <Typography variant="h5" sx={{ mt: 3 }}> Order History</Typography>
                    <Breadcrumbs aria-label="breadcrumb" sx={{ mt: 3 }}>
                        <Typography color="text.primary">My Account</Typography>
                        <Typography color="text.primary">My Orders</Typography>
                    </Breadcrumbs>
                    <Divider />
                    <Grid container spacing={2}>
                        <Grid item lg={4} md={6} sm={6} xs={12} mt={5}>
                            <TextField
                                label="Search Date"
                                type="date"
                                value={searchDate}
                                onChange={(e) => setSearchDate(e.target.value)}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                variant="outlined"
                                fullWidth
                            />
                        </Grid>
                        <Grid item lg={4} md={6} sm={6} xs={12} mt={5}>
                            <TextField
                                label="Search Order No."
                                value={searchOrderNo}
                                onChange={(e) => setSearchOrderNo(e.target.value)}
                                variant="outlined"
                                fullWidth
                            />
                        </Grid>
                        <Grid item lg={4} md={6} sm={6} xs={12} mt={5}>
                            <FormControl fullWidth variant="outlined">
                                <InputLabel>Status</InputLabel>
                                <Select
                                    value={filter}
                                    onChange={(e) => handleFilterChange(e.target.value)}
                                    label="Status"
                                >
                                    <MenuItem value="All">All</MenuItem>
                                    <MenuItem value="Pending">Pending</MenuItem>
                                    <MenuItem value="Received">Received</MenuItem>
                                    <MenuItem value="Approved">Approved</MenuItem>
                                    <MenuItem value="Canceled">Canceled</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                    <Divider sx={{ mt: 5 }} />
                    {loading ? (
                        <Box sx={{ width: '100%', my: 5 }}>
                            <LinearProgress />
                        </Box>
                    ) : (
                        <>
                            {paginatedRows.length === 0 ? (
                                <Box sx={{ my: 5 }}>
                                    <Alert severity="info">No records found.</Alert>
                                </Box>
                            ) : (
                                <TableContainer component={Paper} sx={{ mt: 5 }}>
                                    <Table sx={{ minWidth: 700 }} aria-label="customized table">
                                        <TableHead>
                                            <TableRow>
                                                <StyledTableCell align="center">Order No.</StyledTableCell>
                                                <StyledTableCell align="center">Order Date</StyledTableCell>
                                                <StyledTableCell align="center">Order Status</StyledTableCell>
                                                <StyledTableCell align="center">Total Amount</StyledTableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {paginatedRows.map((row) => (
                                                <StyledTableRow key={row.id}>
                                                    <StyledTableCell align="center">{row.orderNo}</StyledTableCell>
                                                    <StyledTableCell align="center">{formatDate(row.createdDate)}</StyledTableCell>
                                                    <StyledTableCell align="center">{row.stepId}</StyledTableCell>
                                                    <StyledTableCell align="center">{formatCurrency(row.totalAmount)}</StyledTableCell>
                                                </StyledTableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            )}
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 5 }}>
                                <Pagination
                                    count={Math.ceil(filteredRows.length / pageSize)}
                                    page={pageNo}
                                    onChange={handlePageChange}
                                    color="primary"
                                />
                                <FormControl variant="outlined" size="small" sx={{ width: '100px' }}>
                                    <Select
                                        value={pageSize}
                                        onChange={handlePageSizeChange}
                                    >
                                        <MenuItem value={5}>5</MenuItem>
                                        <MenuItem value={10}>10</MenuItem>
                                        <MenuItem value={20}>20</MenuItem>
                                    </Select>
                                </FormControl>
                            </Box>
                        </>
                    )}
                </Container>
            </Grid>
        </Grid>
    );
}

export default HistoryPage;
