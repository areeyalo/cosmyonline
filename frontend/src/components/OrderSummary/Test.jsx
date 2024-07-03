import React, { useState } from "react";

const Test = () => {


    return (
        <Grid item xs={12} md={12} lg={12} xl={12}>
            <TableContainer>
                <Table
                    cellSpacing="0"
                    cellPadding="0"
                    sx={{
                    }}
                >
                    <TableHead>
                        <TableRow
                            sx={{
                                border: 0,
                            }}
                        >
                            <StyledTableCell sx={{ fontWeight: "600" }} align="left">
                                Product ID
                            </StyledTableCell>
                            <StyledTableCell sx={{ fontWeight: "600" }} align="right">
                                Qty
                            </StyledTableCell>
                            <StyledTableCell sx={{ fontWeight: "600" }} align="right">
                                Amount
                            </StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {order.length > 0 ? (
                            order.map((row) => {
                                return (
                                    <StyledTableRow key={row.productId}>
                                        <StyledTableCell align="left">
                                            {row.productId}
                                        </StyledTableCell>
                                        <StyledTableCell align="right">
                                            {row.qty}
                                        </StyledTableCell>
                                        <StyledTableCell align="right">
                                            {row.amount}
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
          <Grid item lg={6}>
                <Box sx={{ justifyContent: 'flex-start' }}>
                    <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='left'>
                        Order Id
                    </Typography>
                    <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='left'>
                        Company
                    </Typography>
                    <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='left'>
                        Mr.
                    </Typography>
                    <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1, mb: 1 }} align='left'>
                        Thai wacoal
                    </Typography>
                    <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1, mb: 1 }} align='left'>
                        132
                    </Typography>
                    <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1, mb: 1 }} align='left'>
                        081-
                    </Typography>
                </Box>
            </Grid>
            <Grid item lg={6}>
            <Grid p={2} container spacing={2}>
                <Grid item lg={3}>
                    <Box sx={{ justifyContent: 'flex-start' }}>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='left'>
                            Amount
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='left'>
                            Discount
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='left'>
                            Net Amount
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1, mb: 1 }} align='left'>
                            VAT
                        </Typography>
                    </Box>
                </Grid>
                <Grid item lg={3}>
                    <Box sx={{ justifyContent: 'flex-end' }}>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='right'>
                            ฿ 548,658
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='right'>
                            -
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1 }} align='right'>
                            ฿ 548,658
                        </Typography>
                        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', mt: 1, mb: 1 }} align='right'>
                            ฿ 56,241
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
            </Grid>
        </Grid>
    );
};
export default Test;