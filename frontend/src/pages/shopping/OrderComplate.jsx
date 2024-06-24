import { Grid, Typography } from "@mui/material";

import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import React from "react";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const OrderComplete = () => {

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
        // hide last border
        '&:last-child td, &:last-child th': {
            border: 0,
        },
    }));

    return (
        <Grid container direction="column" alignItems="center" justify="center" sx={{ height: '1000px' }}>
        <Grid item>
            <Typography variant="h3" sx={{ color: '#254151', font: 'normal normal bold 25px NotoSansThai', display: 'flex', alignItems: 'center', marginTop: '50px'}}>
            <CheckCircleIcon sx={{ color: '#32943F', fontSize: '70px', marginRight: '15px' }} />
            Order Completed
            </Typography>
        </Grid>

        <Grid item2>
            <TableRow>
                <StyledTableCell align="left">Product ID</StyledTableCell>
                <StyledTableCell align="left">Qty</StyledTableCell>
                <StyledTableCell align="left">Amount</StyledTableCell>
            </TableRow>

        </Grid>
        </Grid>

        
        

    );
};

export default OrderComplete;
