import React from "react";
import {
    Box,
    Divider,
    Grid,
    List,
    ListItemButton,
    ListItemText,
    Typography,
    Card,
    TextField,
    CardMedia
} from "@mui/material";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import logo from "../../assets/images/logos/logo_no_R_white.png";
const FooterLayout = () => {

    return (
        <Grid container lg={12}>
            <Box sx={{ flexGrow: 3, mt: -1, ml: -1, width: "102%", boxShadow: 0 }}>
                <Card size="lg"
                    sx={{
                        backgroundColor: '#003F51',
                        borderColor: '#003F51',
                    }}>
                    <Grid container spacing={2} p={1}>
                        <Grid item lg={5}>
                            <Box sx={{ my: 5, ml: 5 }}>
                                <Typography sx={{ color: '#68939F', font: 'normal normal bold 14px NotoSansThai' }}>Contact Information</Typography>
                                <Typography sx={{ color: '#FFFFFF', font: 'normal normal bold 14px NotoSansThai' }}>
                                    <LocationOnIcon fontSize="20" /> Thai Wacoal Public Company Limited (Wacoal Production Planning Division)
                                </Typography>
                                <Typography sx={{ color: '#FFFFFF', font: 'normal normal bold 14px NotoSansThai' }}>
                                    132 Soi Charoenrat 7, Bangklo, Bangkholaem, Bangkok 10120, Thailand
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item lg={3}>
                            </Grid>
                        <Grid item lg={2}>
                            <Box sx={{ my: 5, ml: 5, justifyContent: 'flex-end' }}>
                                <Typography sx={{ color: '#FFFFFF', font: 'normal normal bold 14px NotoSansThai'}} align='left'>
                                <AccessTimeIcon fontSize="14" />   Mon - Fri / 8.00 a.m. - 5.00 p.m.
                                </Typography>
                                <Typography sx={{ color: '#FFFFFF', font: 'normal normal bold 14px NotoSansThai' }} align='left'>
                                <CallIcon fontSize="14" />   +66 2 689 8705
                                </Typography>
                                <Typography sx={{ color: '#FFFFFF', font: 'normal normal bold 14px NotoSansThai'}} align='left'>
                                <EmailIcon fontSize="14" />   kanlaya.loh@wacoal.co.th
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item lg={1}>
                            <Box sx={{ my: 4, ml: 5, display: 'flex', justifyContent: 'center' }}>
                            <CardMedia
                                sx={{
                                    width: 80,
                                    height: 80,
                                    opacity: 1,
                                    align:'left'
                                }}
                                component="img"
                                image={logo}
                            />
                            </Box>
                        </Grid>
                    </Grid>
                </Card>
            </Box>
        </Grid>
    )
}

export default FooterLayout;