import React, { useEffect, useState } from "react";
import {
    Grid,
    Button,
    Table,
    TableHead,
    TableRow,
    TableBody,
    Typography,
    TableContainer,
    Paper,
    Alert,
    TablePagination,
    FormGroup,
    InputLabel,
    TextField,
    InputAdornment,
    Checkbox,
    Box,
} from "@mui/material";

import { useDispatch } from "react-redux";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import SearchIcon from '@mui/icons-material/Search';
import ExportService from "../services/ExportService";
import moment from 'moment';
import Swal from "sweetalert2";
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { enGB } from 'date-fns/locale';
import { showLoading, unLoading } from "../redux/action/loadingAction";
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        fontWeight: "bold",
        backgroundColor: '#68939F',
        color: theme.palette.common.white,
        fontSize: "14px",
        padding: "14px 16px"
    },
    [`&.${tableCellClasses.body}`]: {
        fontWeight: "bold",
        backgroundColor: '#F',
        fontSize: "14px",
        borderBottom: '0.2px solid rgba(0, 0, 0, 0.2)',
        padding: "7px 16px"
    },
}));


const ExportExcel = () => {
    const dispatch = useDispatch();
    const [orderData, setOrderData] = useState([]);
    const [pageNo, setPageNo] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(50);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(20);
    const [search, setSearch] = useState("");
    const stepId = process.env.REACT_APP_STEP_CONFIRM_ORDER;

    let today = new Date();
    const lastMonth = new Date();
    lastMonth.setMonth(today.getMonth() - 1);
    const [startDate, setStartDate] = useState(lastMonth);
    const [endDate, setEndDate] = useState(today);
    const [openRow, setOpenRow] = useState(null);
    const [selectedOrderNos, setSelectedOrderNos] = useState([]);

    const formatDate = (date) =>
        date.toLocaleDateString('en-GB').split('/').map((v, i) => i === 2 ? v : v.padStart(2, '0')).join('/');

    const formattedStartDate = startDate ? moment(startDate).format('YYYY-MM-DD') : null;
    const formattedEndDate = endDate ? moment(endDate).format('YYYY-MM-DD') : null;

    useEffect(() => {
        if (formattedStartDate && formattedEndDate) {
            const startDate = new Date(formattedStartDate);
            const endDate = new Date(formattedEndDate);

            if (startDate > endDate) {
                Swal.fire({
                    title: "Warning!",
                    text: "Start date must not be greater than end date!",
                    icon: "error"
                });

            }
        }
        getAllOrderNo(startDate, endDate, search);
    }, [startDate, endDate, search, pageNo, rowsPerPage]);



    const getAllOrderNo = async () => {
        dispatch(showLoading());
        const result = await ExportService.ExportOrderNoList(
            moment(startDate).format('YYYY-MM-DD'),
            moment(endDate).format('YYYY-MM-DD'),
            search,
            pageNo,
            rowsPerPage
        );
        setOrderData(result.data);
        setTotalCount(result.totalCount);
        dispatch(unLoading());
    };

    const handleChangePage = (event, newPage) => {
        dispatch(showLoading());
        setPageNo(newPage);
        dispatch(unLoading());
    };

    const handleChangeRowsPerPage = (event) => {
        dispatch(showLoading());
        setRowsPerPage(parseInt(event.target.value, 10));
        setPageNo(0);
        dispatch(unLoading());
    };

    const handleSearch = (searchValue) => {
        setSearch(searchValue);
        setPageNo(0);
        getAllOrderNo(startDate, endDate, searchValue);
    };

    const handleCheckboxChange = (orderno) => {

        setSelectedOrderNos(prev =>
            prev.includes(orderno)
                ? prev.filter(id => id !== orderno)
                : [...prev, orderno]
        );

    };
    const handleSelectAllClick = (event) => {

        if (event.target.checked) {
            const allOrderNos = orderData.map((order) => order.orderno);
            setSelectedOrderNos(allOrderNos);
        } else {
            setSelectedOrderNos([]);
        }

    };

    const formatDateTime = (dateString) => {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const formattedDate = `${year}${month}${day}`;

        return {
            formattedDate

        };
    };
    const handleExportToExcel = () => {
        dispatch(showLoading());
        if (selectedOrderNos.length === 0) {
            Swal.fire({
                title: "Warning!",
                text: "Please select at least one order to export.",
                icon: "warning"
            });
            return;
        }


        const shownOrderNos = new Set();
        let currentOrderNoIndex = 0;

        const dataToExport = orderData.filter(order => selectedOrderNos.includes(order.orderno));

        const worksheetData = dataToExport.map((order) => {
            const isFirstOccurrence = !shownOrderNos.has(order.orderno);

            if (isFirstOccurrence) {
                shownOrderNos.add(order.orderno);
                currentOrderNoIndex++;
            }

            return {
                "ลำดับที่": isFirstOccurrence ? currentOrderNoIndex : "",
                "วันที่เอกสาร": isFirstOccurrence ? formatDateTime(order.billing_date).formattedDate : "",
                "อ้างอิงถึง": isFirstOccurrence ? order.orderno : "",
                "ผู้ขาย/ผู้รับเงิน": order.vendorName,
                "ประเภทราคา": order.priceType,
                "สินค้า/บริการ": order.items,
                "บัญชี": order.account,
                "จำนวน": order.total_cf_qty,
                "ราคา/หน่วย": order.price_excvat,
                "อัตราภาษี": "7%",
            };
        });


        if (worksheetData.length === 0) {
            Swal.fire({
                title: "Warning!",
                text: "No data found for the selected orders.",
                icon: "warning"
            });
            return;
        }

        const worksheet = XLSX.utils.json_to_sheet(worksheetData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Orders");

        const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
        const data = new Blob([excelBuffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
        });
        saveAs(data, `Orders_${new Date().toISOString().slice(0, 10)}.xlsx`);
        dispatch(unLoading());
    };

    return (
        <Grid
            container
            sx={{ marginTop: "2rem", backgroundColor: "#F5F5F5" }}
            alignItems="center"
            justifyContent="center"
        >

            <Grid item lg={8} md={12} sm={12} xs={12} p={1}>

                <TableContainer
                    component={Paper}
                    elevation={1}
                    sx={{ padding: "1rem", marginTop: "4rem", minHeight: "70vh" }}
                >
                    <Typography
                        color="#2A3547"
                        fontWeight={600}
                        sx={{
                            fontSize: "18px",
                            marginLeft: "1rem",
                            paddingBottom: "1rem",
                            marginTop: "1rem",
                        }}
                    >
                        พิมพ์เอกสาร
                    </Typography>
                    <br></br>

                    <Grid container spacing={2} sx={{ marginBottom: 2, alignItems: 'flex-end' }}>
                        <Grid item xs={12} md={4}>
                            <FormGroup>
                                <InputLabel variant="subtitle1" sx={{ mb: 1 }}>Billing Date from</InputLabel>
                                <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
                                    <DatePicker
                                        value={startDate}
                                        onChange={(newDate) => setStartDate(newDate)}
                                        renderInput={(params) => (
                                            <TextField {...params} size="small" fullWidth />
                                        )}
                                    />
                                </LocalizationProvider>
                            </FormGroup>
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <FormGroup>
                                <InputLabel variant="subtitle1" sx={{ mb: 1 }}>To</InputLabel>
                                <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enGB}>
                                    <DatePicker
                                        value={endDate}
                                        onChange={(newDate) => setEndDate(newDate)}
                                        renderInput={(params) => (
                                            <TextField {...params} size="small" fullWidth />
                                        )}
                                    />
                                </LocalizationProvider>
                            </FormGroup>
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <FormGroup>
                                <InputLabel variant="subtitle1" sx={{ mb: 1 }}>Search Data</InputLabel>
                                <TextField
                                    value={search}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    variant="outlined"

                                    fullWidth
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <SearchIcon />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </FormGroup>
                        </Grid>
                    </Grid>
                    <br></br>


                    <Table aria-label="simple table" >
                        <TableHead>
                            <TableRow>
                                <StyledTableCell align="center" padding="checkbox">
                                    <Checkbox

                                        checked={orderData.length > 0 && selectedOrderNos.length === orderData.length}
                                        onChange={handleSelectAllClick}
                                        inputProps={{ 'aria-label': 'select all desserts' }}
                                    />
                                </StyledTableCell>
                                <StyledTableCell align="left">ลำดับที่</StyledTableCell>
                                <StyledTableCell align="center">วันที่เอกสาร</StyledTableCell>
                                <StyledTableCell align="center">อ้างอิงถึง</StyledTableCell>
                                <StyledTableCell align="right">ผู้ขาย/ผู้รับเงิน</StyledTableCell>

                                <StyledTableCell align="center">ประเภทราคา</StyledTableCell>
                                <StyledTableCell align="center">สินค้า/บริการ</StyledTableCell>
                                <StyledTableCell align="center">บัญชี</StyledTableCell>
                                <StyledTableCell align="center">จำนวน</StyledTableCell>
                                <StyledTableCell align="center">ราคา/หน่วย</StyledTableCell>
                                <StyledTableCell align="center">อัตราภาษี</StyledTableCell>

                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {orderData.length > 0 ? (
                                (() => {
                                    const shownOrderNos = new Set();
                                    let uniqueOrderIndex = 0;

                                    return orderData.map((order, index) => {
                                        const isFirstOccurrence = !shownOrderNos.has(order.orderno);


                                        if (isFirstOccurrence) {
                                            shownOrderNos.add(order.orderno);
                                            uniqueOrderIndex++;
                                        }

                                        return (
                                            <TableRow
                                                key={`${order.orderno}-${index}`}
                                                sx={{
                                                    backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#FFFFFF',
                                                    "&:last-child td, &:last-child th": { border: 0 }
                                                }}
                                            >
                                                <StyledTableCell align="center">
                                                    {isFirstOccurrence ? (
                                                        <Checkbox
                                                            checked={selectedOrderNos.includes(order.orderno)}
                                                            onChange={() => handleCheckboxChange(order.orderno)}
                                                        />
                                                    ) : null}
                                                </StyledTableCell>

                                                <StyledTableCell align="left">
                                                    {isFirstOccurrence ? uniqueOrderIndex : ""}
                                                </StyledTableCell>
                                                <StyledTableCell align="center">
                                                    {isFirstOccurrence ? `${formatDateTime(order.billing_date).formattedDate}` : ""}
                                                </StyledTableCell>

                                                <StyledTableCell align="center">
                                                    {isFirstOccurrence ? order.orderno : ""}
                                                </StyledTableCell>


                                                <StyledTableCell align="center"></StyledTableCell>
                                                <StyledTableCell align="center"></StyledTableCell>
                                                <StyledTableCell align="center">{order.items}</StyledTableCell>
                                                <StyledTableCell align="center"></StyledTableCell>
                                                <StyledTableCell align="right">
                                                    {order.total_cf_qty != null ? order.total_cf_qty.toLocaleString() : ''}
                                                </StyledTableCell>
                                                <StyledTableCell align="right">
                                                    {order.price_excvat != null ? order.price_excvat.toLocaleString() : ''}
                                                </StyledTableCell>
                                                <StyledTableCell align="right">
                                                    7%
                                                </StyledTableCell>
                                            </TableRow>
                                        );
                                    });
                                })()
                            ) : (
                                <TableRow>
                                    <StyledTableCell colSpan={11}>
                                        <Alert severity="warning">Order Not Found.</Alert>
                                    </StyledTableCell>
                                </TableRow>
                            )}
                        </TableBody>

                    </Table>
                    <TablePagination
                        rowsPerPageOptions={[50, 100, 500, 1000]}
                        component="div"
                        count={totalCount}
                        rowsPerPage={rowsPerPage}
                        page={pageNo}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                    <br></br>
                    {orderData.length > 0 && (
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                            <Button
                                variant="contained"
                                color="success"
                                onClick={handleExportToExcel}
                                disabled={selectedOrderNos.length === 0}
                                startIcon={<FileDownloadIcon />}
                            >
                                Export Excel
                            </Button>
                        </Box>
                    )}

                </TableContainer>
            </Grid>
        </Grid>
    )
}

export default ExportExcel;