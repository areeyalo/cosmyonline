import {
  AppBar,
  Badge,
  Box,
  Button,
  ButtonBase,
  Divider,
  Drawer,
  Fab,
  FormGroup,
  IconButton,
  Link,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
  styled,
  Tooltip
} from "@mui/material";
import CartsService from "../../../services/CartsService";
import PersonIcon from "@mui/icons-material/Person";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import React, { useEffect, useState } from "react";
import { tokens } from "../../../theme";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import AutoGraphIcon from "@mui/icons-material/AutoGraph";
import Avatar from "../../../components/@extends/Avatar";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { Outlet } from "react-router-dom";
import logoPath from "../../../assets/images/logos/logo.jpg";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FileExport from '@mui/icons-material/FileUploadOutlined';
import AccountCircle from "@mui/icons-material/AccountCircle";
import MailIcon from "@mui/icons-material/Mail";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MoreIcon from "@mui/icons-material/MoreVert";
import DescriptionIcon from "@mui/icons-material/Description";
import LogoutIcon from "@mui/icons-material/Logout";
import { useDispatch, useSelector } from "react-redux";
import { showLoading, unLoading } from "../../../redux/action/loadingAction";
import TokenService from "../../../services/TokenService";
import { updateCartQuantity, updateCartSeqNo } from "../../../redux/action/updateCart";
import OrderHistoryService from "../../../services/OrderHistoryService";


const NavbarContent = (props) => {
  const dispatch = useDispatch();
  const [customerId, setCustomerId] = useState("");
  const [orderCount, setOrderCount] = useState("");
  const [open, setOpen] = React.useState(false);
  const drawerWidth = 240;
  const quantity = useSelector((state) => state.cart.quantity);
 

  useEffect(() => {
    setCustomerId(localStorage.getItem("id"));
    let customer_id = localStorage.getItem("id");
    if(customer_id){
      getProductList(customer_id);
      fetchData(customer_id);
     
    }
  }, []);

  const fetchData = async (customerId) => {
    try {
        const response = await OrderHistoryService.getOrderCount(customerId);
        setOrderCount(response);
    } catch (error) {
        console.error("Error fetching data:", error);
    } finally {

    }
};
  const getProductList = async (customerId) => {
    dispatch(showLoading());
    await CartsService.getCarts(customerId).then((res) => {
      const carts = res.data;
      let totalQty = 0;
      let maxSeqNo = 0;
      carts.products.forEach(product => {
          product.productDetails.forEach(detail => {
            detail.items.forEach(item => {
              totalQty += item.reqQty;

              if (item.seqNo > maxSeqNo) {
                maxSeqNo = item.seqNo;
              }
            });
          });
        });
      dispatch(updateCartQuantity(totalQty));
      dispatch(updateCartSeqNo(maxSeqNo));
      dispatch(unLoading());
    }).catch((err) => {
      dispatch(updateCartQuantity(0));
      dispatch(updateCartSeqNo(0));
      dispatch(unLoading());
      console.log(err);
    });
  };

  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const handleDrawerClose = () => {
    setOpen(false);
  };

  const handleLogout = () => {
    dispatch(showLoading());
    TokenService.clearLocalStorage();
    dispatch(unLoading());
    window.location.href = "/";
  };
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState(null);

  const isOpen = Boolean(anchorEl);
  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMobileMenuClose = () => {
    setMobileMoreAnchorEl(null);
  };

  const handleClick = (event) => {
    dispatch(unLoading());
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMoreAnchorEl(event.currentTarget);
  };

  const menuList = [
    { name: "Main", link: "/main", icon: <AutoGraphIcon /> },
    {
      name: "Profile",
      link: "/profile",
      icon: <PersonIcon />,
    },
    {
      name: "Log Out",
      link: "/",
      icon: <LogoutIcon />,
    },
  ];

  const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
    justifyContent: "flex-end",
  }));

  function ScrollTop(props) {
    const { children, window } = props;
    const trigger = useScrollTrigger({
      target: window ? window() : undefined,
      disableHysteresis: true,
      threshold: 100,
    });

    const handleClick = (event) => {
      const anchor = (event.target.ownerDocument || document).querySelector(
        "#back-to-top-anchor"
      );

      if (anchor) {
        anchor.scrollIntoView({
          block: "center",
        });
      }
    };
  }
  const mobileMenuId = "primary-search-account-menu-mobile";
  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMoreAnchorEl}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      id={mobileMenuId}
      keepMounted
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={isMobileMenuOpen}
      onClose={handleMobileMenuClose}
      sx={{ width: "101.3%" }}
    >
      <MenuItem>
        <IconButton size="large" aria-label="show 4 new mails" color="inherit">
          <Badge badgeContent={4} color="error">
            <MailIcon />
          </Badge>
        </IconButton>
        <p>Messages</p>
      </MenuItem>
      <MenuItem>
        <IconButton
          size="large"
          aria-label="show 17 new notifications"
          color="inherit"
        >
          <Badge badgeContent={17} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>
        <p>Notifications</p>
      </MenuItem>
      <MenuItem onClick={handleProfileMenuOpen}>
        <IconButton
          size="large"
          aria-label="account of current user"
          aria-controls="primary-search-account-menu"
          aria-haspopup="true"
          color="inherit"
        >
          <AccountCircle />
        </IconButton>
        <p>Profile</p>
      </MenuItem>
    </Menu>
  );
  return (
    <Box sx={{ flexGrow: 3, mt: -1, ml: -1, width: "101%", boxShadow: 0 }}>
      <AppBar
        position="static"
        component="nav"
        sx={{ boxShadow: 2, background: "none" }}
      >
        <Toolbar>
          <Link href="/main">
            <img
              src={logoPath}
              style={{ height: "30px" }}
              alt="Cosmy Online"
            ></img>
          </Link>

          <Box sx={{ flexGrow: 1 }} />
          <Box sx={{ display: { xs: "none", md: "flex" } }}>
             <Tooltip title="Export Excel">
            <IconButton
              id="ExportIcon"
              size="large"
              aria-label="Export"
              color="inherit"
              href="/ExportExcel"
            >
              
            <FileExport sx={{ color: "primary.main" }} />
             
            </IconButton>
            </Tooltip>
             <Tooltip title="Shopping Cart">
            <IconButton
              id="cartIcon"
              size="large"
              aria-label="Shopping Cart"
              color="inherit"
              href="/shoppingcart"
            >
              <Badge
                badgeContent={quantity > 99 ? '99+' : quantity}
                color="error"
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "right",
                }}
              >
                <ShoppingCartIcon sx={{ color: "primary.main" }} />
              </Badge>
            </IconButton>
            </Tooltip>
             <Tooltip title="History">
            <IconButton
              size="large"
              aria-label="History"
              color="inherit"
              href="/history"
            >
              <Badge
                badgeContent={orderCount > 99 ? '99+' : orderCount}
                color="error"
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "right",
                }}
              >
                <DescriptionIcon sx={{ color: "primary.main" }} />
              </Badge>
            </IconButton>
            </Tooltip>
            <ButtonBase onClick={handleClick} sx={{ marginLeft: "6px" }}>
              <Avatar size="sm"></Avatar>
            </ButtonBase>
            <Menu
              anchorEl={anchorEl}
              open={isOpen}
              onClose={handleClose}
              id="positioned-demo-menu"
              aria-labelledby="positioned-demo-button"
              placement="bottom-end"
            >
              <MenuItem>
                <FormGroup>
                  <Button onClick={handleLogout}>Log Out</Button>
                </FormGroup>
              </MenuItem>
            </Menu>
          </Box>

          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="show more"
              aria-controls={mobileMenuId}
              aria-haspopup="true"
              onClick={handleMobileMenuOpen}
              color="primary.main"
            >
              <MoreIcon />
            </IconButton>
          </Box>
        </Toolbar>

        <ScrollTop {...props}>
          <Fab size="small" aria-label="scroll back to top">
            <KeyboardArrowUpIcon />
          </Fab>
        </ScrollTop>

      </AppBar>

      {renderMobileMenu}
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
        variant="persistent"
        anchor="left"
        open={open}
      >
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {tokens.direction === "ltr" ? (
              <ChevronLeftIcon />
            ) : (
              <ChevronRightIcon />
            )}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
          {menuList.map((menu, index) => (
            <ListItem key={menu.name} disablePadding>
              <ListItemButton href={menu.link}>
                <ListItemIcon>{menu.icon}</ListItemIcon>
                <ListItemText primary={menu.name} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider />
      </Drawer>
      <Outlet />
    </Box>
  );
};

export default NavbarContent;
