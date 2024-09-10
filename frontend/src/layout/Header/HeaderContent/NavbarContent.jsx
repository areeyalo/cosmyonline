// import {
//   AppBar,
//   Badge,
//   Box,
//   Button,
//   ButtonBase,
//   Divider,
//   Drawer,
//   Fab,
//   FormControlLabel,
//   FormGroup,
//   IconButton,
//   Link,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Menu,
//   MenuItem,
//   Toolbar,
//   Typography,
//   styled,
// } from "@mui/material";
// import CartsService from "../../../services/CartsService";
// import MenuIcon from "@mui/icons-material/Menu";
// import PersonIcon from "@mui/icons-material/Person";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import React, { useEffect, useState } from "react";
// import { tokens } from "../../../theme";
// import useScrollTrigger from "@mui/material/useScrollTrigger";
// import AutoGraphIcon from "@mui/icons-material/AutoGraph";
// import Avatar from "../../../components/@extends/Avatar";
// import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
// import { Outlet } from "react-router-dom";
// import logoPath from "../../../assets/images/logos/logo.jpg";
// import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
// import SearchIcon from "@mui/icons-material/Search";
// import AccountCircle from "@mui/icons-material/AccountCircle";
// import MailIcon from "@mui/icons-material/Mail";
// import NotificationsIcon from "@mui/icons-material/Notifications";
// import MoreIcon from "@mui/icons-material/MoreVert";
// import DescriptionIcon from "@mui/icons-material/Description";
// import LogoutIcon from "@mui/icons-material/Logout";
// import { useDispatch, useSelector } from "react-redux";
// import { showLoading, unLoading } from "../../../redux/action/loadingAction";
// import TokenService from "../../../services/TokenService";
// import { updateCartQuantity, updateCartSeqNo } from "../../../redux/action/updateCart";

// const NavbarContent = (props) => {
//   const dispatch = useDispatch();
//   const [customerId, setCustomerId] = useState("");
//   const [open, setOpen] = React.useState(false);
//   const drawerWidth = 240;
//   const quantity = useSelector((state) => state.cart.quantity);

//   useEffect(() => {
//     setCustomerId(localStorage.getItem("id"));
//   });

//   useEffect(() => {
//     if(customerId){
//     getProductList(customerId);
//     }
//   });

//   const getProductList = async (customerId) => {
//     dispatch(showLoading());
//     await CartsService.getCarts(customerId).then((res) => {
//       const carts = res.data;
//       let totalQty = 0;
//       let maxSeqNo = 0;
//       carts.products.forEach(product => {
//           product.productDetails.forEach(detail => {
//             detail.items.forEach(item => {
//               totalQty += item.reqQty;

//               if (item.seqNo > maxSeqNo) {
//                 maxSeqNo = item.seqNo;
//               }
//             });
//           });
//         });
//       dispatch(updateCartQuantity(totalQty));
//       dispatch(updateCartSeqNo(maxSeqNo));
//       console.log(`Total Quantity: ${totalQty}`);
//       console.log(`Total SeqNo:${maxSeqNo}`);
//       dispatch(unLoading());
//     }).catch((err) => {
//       dispatch(updateCartQuantity(0));
//       dispatch(updateCartSeqNo(0));
//       dispatch(unLoading());
//       console.log(err);
//     });
//   };

//   const handleDrawerOpen = () => {
//     setOpen(true);
//   };
//   const handleDrawerClose = () => {
//     setOpen(false);
//   };

//   const handleLogout = () => {
//     dispatch(showLoading());
//     // clear all local storage
//     TokenService.clearLocalStorage();
//     dispatch(unLoading());
//     window.location.href = "/";
//   };
//   //Setting Park
//   const [anchorEl, setAnchorEl] = React.useState(null);
//   const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState(null);

//   const isOpen = Boolean(anchorEl);
//   const isMenuOpen = Boolean(anchorEl);
//   const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

//   const handleProfileMenuOpen = (event) => {
//     setAnchorEl(event.currentTarget);
//   };
//   const handleMobileMenuClose = () => {
//     setMobileMoreAnchorEl(null);
//   };

//   const handleClick = (event) => {
//     dispatch(unLoading());
//     setAnchorEl(event.currentTarget);
//   };
//   const handleClose = () => {
//     setAnchorEl(null);
//   };

//   const handleMobileMenuOpen = (event) => {
//     setMobileMoreAnchorEl(event.currentTarget);
//   };

//   const menuList = [
//     { name: "Main", link: "/main", icon: <AutoGraphIcon /> },
//     {
//       name: "Profile",
//       link: "/profile",
//       icon: <PersonIcon />,
//     },
//     {
//       name: "Log Out",
//       link: "/",
//       icon: <LogoutIcon />,
//     },
//   ];

//   const DrawerHeader = styled("div")(({ theme }) => ({
//     display: "flex",
//     alignItems: "center",
//     padding: theme.spacing(0, 1),
//     // necessary for content to be below app bar
//     ...theme.mixins.toolbar,
//     justifyContent: "flex-end",
//   }));

//   function ScrollTop(props) {
//     const { children, window } = props;
//     // Note that you normally won't need to set the window ref as useScrollTrigger
//     // will default to window.
//     // This is only being set here because the demo is in an iframe.
//     const trigger = useScrollTrigger({
//       target: window ? window() : undefined,
//       disableHysteresis: true,
//       threshold: 100,
//     });

//     const handleClick = (event) => {
//       const anchor = (event.target.ownerDocument || document).querySelector(
//         "#back-to-top-anchor"
//       );

//       if (anchor) {
//         anchor.scrollIntoView({
//           block: "center",
//         });
//       }
//     };
//   }
//   const mobileMenuId = "primary-search-account-menu-mobile";
//   const renderMobileMenu = (
//     <Menu
//       anchorEl={mobileMoreAnchorEl}
//       anchorOrigin={{
//         vertical: "top",
//         horizontal: "right",
//       }}
//       id={mobileMenuId}
//       keepMounted
//       transformOrigin={{
//         vertical: "top",
//         horizontal: "right",
//       }}
//       open={isMobileMenuOpen}
//       onClose={handleMobileMenuClose}
//       sx={{ width: "101.3%" }}
//     >
//       <MenuItem>
//         <IconButton size="large" aria-label="show 4 new mails" color="inherit">
//           <Badge badgeContent={4} color="error">
//             <MailIcon />
//           </Badge>
//         </IconButton>
//         <p>Messages</p>
//       </MenuItem>
//       <MenuItem>
//         <IconButton
//           size="large"
//           aria-label="show 17 new notifications"
//           color="inherit"
//         >
//           <Badge badgeContent={17} color="error">
//             <NotificationsIcon />
//           </Badge>
//         </IconButton>
//         <p>Notifications</p>
//       </MenuItem>
//       <MenuItem onClick={handleProfileMenuOpen}>
//         <IconButton
//           size="large"
//           aria-label="account of current user"
//           aria-controls="primary-search-account-menu"
//           aria-haspopup="true"
//           color="inherit"
//         >
//           <AccountCircle />
//         </IconButton>
//         <p>Profile</p>
//       </MenuItem>
//     </Menu>
//   );
//   return (
//     <Box sx={{ flexGrow: 3, mt: -1, ml: -1, width: "101%", boxShadow: 0 }}>
//       <AppBar
//         position="static"
//         component="nav"
//         sx={{ boxShadow: 2, background: "none" }}
//       >
//         <Toolbar>
//           {/* <IconButton
//             size="large"
//             edge="start"
//             color="inherit"
//             aria-label="menu"
//             onClick={handleDrawerOpen}
//             sx={{ mr: 2 }}
//           >
//             <MenuIcon />
//           </IconButton> */}
//           <Link href="/main">
//             <img
//               src={logoPath}
//               style={{ height: "30px" }}
//               alt="Cosmy Online"
//             ></img>
//           </Link>

//           <Box sx={{ flexGrow: 1 }} />
//           <Box sx={{ display: { xs: "none", md: "flex" } }}>
//             {/* Add to Card */}
//             <IconButton
//               id="cartIcon"
//               size="large"
//               aria-label="Shopping Cart"
//               color="inherit"
//               href="/shoppingcart"
//             >
//               <Badge
//                 badgeContent={quantity > 99 ? '99+' : quantity}
//                 color="error"
//                 anchorOrigin={{
//                   vertical: "bottom",
//                   horizontal: "right",
//                 }}
//               >
//                 <ShoppingCartIcon sx={{ color: "primary.main" }} />
//               </Badge>
//             </IconButton>
//             {/* Order History */}
//             <IconButton
//               size="large"
//               aria-label="History"
//               color="inherit"
//               href="/history"
//             >
//               <Badge
//                 badgeContent={quantity > 99 ? '99+' : quantity}
//                 color="error"
//                 anchorOrigin={{
//                   vertical: "bottom",
//                   horizontal: "right",
//                 }}
//               >
//                 <DescriptionIcon sx={{ color: "primary.main" }} />
//               </Badge>
//             </IconButton>

//             {/* Notification */}
//             <IconButton
//               size="large"
//               aria-label="show 17 new notifications"
//               color="inherit"
//             >
//               <Badge
//                 badgeContent={17}
//                 color="error"
//                 anchorOrigin={{
//                   vertical: "bottom",
//                   horizontal: "right",
//                 }}
//                 sx={{ fontSize: "10px" }}
//               >
//                 <NotificationsIcon sx={{ color: "primary.main" }} />
//               </Badge>
//             </IconButton>

//             {/* Profile */}
//             <ButtonBase onClick={handleClick} sx={{ marginLeft: "6px" }}>
//               <Avatar size="sm"></Avatar>
//             </ButtonBase>
//             {/* End: Profile */}
//             {/* Menu Tab */}
//             <Menu
//               anchorEl={anchorEl}
//               open={isOpen}
//               onClose={handleClose}
//               id="positioned-demo-menu"
//               aria-labelledby="positioned-demo-button"
//               placement="bottom-end"
//             >
//               <MenuItem>
//                 <FormGroup>
//                   {/* <Button>Profile</Button>
//                   <Divider /> */}
//                   <Button onClick={handleLogout}>Log Out</Button>
//                 </FormGroup>
//               </MenuItem>
//             </Menu>
//             {/* End: Menu Tab */}
//           </Box>

//           {/* Setting Part */}
//           {/* <IconButton href="#">
//             <ShoppingCartIcon sx={{ color: "primary.main" }} />
//           </IconButton> */}

//           {/* End: Setting Part    */}

//           <Box sx={{ display: { xs: "flex", md: "none" } }}>
//             <IconButton
//               size="large"
//               aria-label="show more"
//               aria-controls={mobileMenuId}
//               aria-haspopup="true"
//               onClick={handleMobileMenuOpen}
//               color="primary.main"
//             >
//               <MoreIcon />
//             </IconButton>
//           </Box>
//         </Toolbar>

//         {/* Scroll To Top */}
//         <ScrollTop {...props}>
//           <Fab size="small" aria-label="scroll back to top">
//             <KeyboardArrowUpIcon />
//           </Fab>
//         </ScrollTop>

//         {/* End: Scroll to Top */}
//       </AppBar>

//       {renderMobileMenu}
//       {/* sidebar */}
//       <Drawer
//         sx={{
//           width: drawerWidth,
//           flexShrink: 0,
//           "& .MuiDrawer-paper": {
//             width: drawerWidth,
//             boxSizing: "border-box",
//           },
//         }}
//         variant="persistent"
//         anchor="left"
//         open={open}
//       >
//         <DrawerHeader>
//           <IconButton onClick={handleDrawerClose}>
//             {tokens.direction === "ltr" ? (
//               <ChevronLeftIcon />
//             ) : (
//               <ChevronRightIcon />
//             )}
//           </IconButton>
//         </DrawerHeader>
//         <Divider />
//         <List>
//           {menuList.map((menu, index) => (
//             <ListItem key={menu.name} disablePadding>
//               <ListItemButton href={menu.link}>
//                 <ListItemIcon>{menu.icon}</ListItemIcon>
//                 <ListItemText primary={menu.name} />
//               </ListItemButton>
//             </ListItem>
//           ))}
//         </List>
//         <Divider />
//       </Drawer>
//       <Outlet />
//     </Box>
//   );
// };

// export default NavbarContent;




import {
  AppBar,
  Badge,
  Box,
  Button,
  ButtonBase,
  Divider,
  Drawer,
  Fab,
  FormControlLabel,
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
  Typography,
  styled,
} from "@mui/material";
import CartsService from "../../../services/CartsService";
import MenuIcon from "@mui/icons-material/Menu";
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
import SearchIcon from "@mui/icons-material/Search";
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
import OrderService from "../../../services/OrderService"; // Import บริการเพื่อดึงข้อมูลออเดอร์
import { updateOrderCount } from "../../../redux/action/updateOrder"; // Import action เพื่ออัปเดตจำนวนออเดอร์


const NavbarContent = (props) => {
  const dispatch = useDispatch();
  const [customerId, setCustomerId] = useState("");
  const [open, setOpen] = React.useState(false);
  const drawerWidth = 240;
  const quantity = useSelector((state) => state.cart.quantity);
  const orderCount = useSelector((state) => state.orders?.orderCount); // ใช้ Redux เพื่อเก็บจำนวนออเดอร์
  //const role = localStorage.getItem("role"); // รับ role ของผู้ใช้จาก localStorage

  // useEffect(() => {
  //   setCustomerId(localStorage.getItem("id"));
  // });

  useEffect(() => {
    setCustomerId(localStorage.getItem("id"));
    let customer_id = localStorage.getItem("id");
    console.log(customer_id);
    getOrderList(customer_id); 
    if(customer_id){
      getProductList(customer_id);
     
    }
  }, []);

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
      console.log(`Total Quantity: ${totalQty}`);
      console.log(`Total SeqNo:${maxSeqNo}`);
      dispatch(unLoading());
    }).catch((err) => {
      dispatch(updateCartQuantity(0));
      dispatch(updateCartSeqNo(0));
      dispatch(unLoading());
      console.log(err);
    });
  };

  // const getOrderList = async (customerId) => {
  //   dispatch(showLoading());
  //   try {
  //     const res = await OrderService.getOrderHistory(customerId); 
  //     const orders = res.data.length;

  //     console.log("Orders:", res.data); // ตรวจสอบข้อมูลออเดอร์
  //     //dispatch(updateOrderCount(orders.length)); // อัปเดตจำนวนออเดอร์ใน Redux
  //   } catch (err) {
  //     //dispatch(updateOrderCount(0)); // หากเกิดข้อผิดพลาด อัปเดตเป็น 0
  //     console.log(err);
  //   }
  //   dispatch(unLoading());
  // };

  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const handleDrawerClose = () => {
    setOpen(false);
  };

  const getOrderList = async (customerId) => {
    dispatch(showLoading());
    try {
      console.log("------------start call order count--------------")
      let res = await OrderService.getAllOrderCount().catch((error)=>{
        console.log(error);
      });
      console.log(res.data); // ตรวจสอบข้อมูลที่ได้รับ

    // อัปเดตจำนวนออเดอร์
    dispatch(updateOrderCount(res.data.length));
      
  } catch (err) {
    dispatch(updateOrderCount(0)); // อัปเดตเป็น 0 เมื่อเกิดข้อผิดพลาด
    console.log(err);
  }

    dispatch(unLoading());
  };

  const handleLogout = () => {
    dispatch(showLoading());
    // clear all local storage
    TokenService.clearLocalStorage();
    dispatch(unLoading());
    window.location.href = "/";
  };
  //Setting Park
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
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
    justifyContent: "flex-end",
  }));

  function ScrollTop(props) {
    const { children, window } = props;
    // Note that you normally won't need to set the window ref as useScrollTrigger
    // will default to window.
    // This is only being set here because the demo is in an iframe.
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
          {/* <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={handleDrawerOpen}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton> */}
          <Link href="/main">
            <img
              src={logoPath}
              style={{ height: "30px" }}
              alt="Cosmy Online"
            ></img>
          </Link>

          <Box sx={{ flexGrow: 1 }} />
          <Box sx={{ display: { xs: "none", md: "flex" } }}>
            {/* Add to Card */}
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
            {/* Order History */}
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

            {/* Notification */}
            <IconButton
              size="large"
              aria-label="show 17 new notifications"
              color="inherit"
            >
              <Badge
                badgeContent={17}
                color="error"
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "right",
                }}
                sx={{ fontSize: "10px" }}
              >
                <NotificationsIcon sx={{ color: "primary.main" }} />
              </Badge>
            </IconButton>

            {/* Profile */}
            <ButtonBase onClick={handleClick} sx={{ marginLeft: "6px" }}>
              <Avatar size="sm"></Avatar>
            </ButtonBase>
            {/* End: Profile */}
            {/* Menu Tab */}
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
                  {/* <Button>Profile</Button>
                  <Divider /> */}
                  <Button onClick={handleLogout}>Log Out</Button>
                </FormGroup>
              </MenuItem>
            </Menu>
            {/* End: Menu Tab */}
          </Box>

          {/* Setting Part */}
          {/* <IconButton href="#">
            <ShoppingCartIcon sx={{ color: "primary.main" }} />
          </IconButton> */}

          {/* End: Setting Part    */}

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

        {/* Scroll To Top */}
        <ScrollTop {...props}>
          <Fab size="small" aria-label="scroll back to top">
            <KeyboardArrowUpIcon />
          </Fab>
        </ScrollTop>

        {/* End: Scroll to Top */}
      </AppBar>

      {renderMobileMenu}
      {/* sidebar */}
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





// // import {
// //   AppBar,
// //   Badge,
// //   Box,
// //   Button,
// //   ButtonBase,
// //   Divider,
// //   Drawer,
// //   Fab,
// //   FormControlLabel,
// //   FormGroup,
// //   IconButton,
// //   Link,
// //   List,
// //   ListItem,
// //   ListItemButton,
// //   ListItemIcon,
// //   ListItemText,
// //   Menu,
// //   MenuItem,
// //   Toolbar,
// //   Typography,
// //   styled,
// // } from "@mui/material";
// // import CartsService from "../../../services/CartsService";
// // import MenuIcon from "@mui/icons-material/Menu";
// // import PersonIcon from "@mui/icons-material/Person";
// // import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// // import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// // import React, { useEffect, useState } from "react";
// // import { tokens } from "../../../theme";
// // import useScrollTrigger from "@mui/material/useScrollTrigger";
// // import AutoGraphIcon from "@mui/icons-material/AutoGraph";
// // import Avatar from "../../../components/@extends/Avatar";
// // import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
// // import { Outlet } from "react-router-dom";
// // import logoPath from "../../../assets/images/logos/logo.jpg";
// // import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
// // import SearchIcon from "@mui/icons-material/Search";
// // import AccountCircle from "@mui/icons-material/AccountCircle";
// // import MailIcon from "@mui/icons-material/Mail";
// // import NotificationsIcon from "@mui/icons-material/Notifications";
// // import MoreIcon from "@mui/icons-material/MoreVert";
// // import DescriptionIcon from "@mui/icons-material/Description";
// // import LogoutIcon from "@mui/icons-material/Logout";
// // import { useDispatch, useSelector } from "react-redux";
// // import { showLoading, unLoading } from "../../../redux/action/loadingAction";
// // import TokenService from "../../../services/TokenService";
// // import { updateCartQuantity, updateCartSeqNo } from "../../../redux/action/updateCart";
// // import OrderSerivce from "../../../services/OrderService";
// // import { updateOrderCount } from "../../../redux/action/updateOrder";


// // const NavbarContent = (props) => {
// //   const dispatch = useDispatch();
// //   const [customerId, setCustomerId] = useState("");
// //   const [open, setOpen] = React.useState(false);
// //   const drawerWidth = 240;
// //   const quantity = useSelector((state) => state.cart.quantity);
// //   const order = useSelector((state) => state.order.order);

// //   useEffect(() => {
// //     setCustomerId(localStorage.getItem("id"));
// //   });

// //   useEffect(() => {
// //     if(customerId){
// //     getProductList(customerId);
// //     }
// //   });

// //   const getProductList = async (customerId) => {
// //     dispatch(showLoading());
// //     await CartsService.getCarts(customerId).then((res) => {
// //       const carts = res.data;
// //       let totalQty = 0;
// //       let maxSeqNo = 0;
// //       carts.products.forEach(product => {
// //           product.productDetails.forEach(detail => {
// //             detail.items.forEach(item => {
// //               totalQty += item.reqQty;

// //               if (item.seqNo > maxSeqNo) {
// //                 maxSeqNo = item.seqNo;
// //               }
// //             });
// //           });
// //         });
// //       dispatch(updateCartQuantity(totalQty));
// //       dispatch(updateCartSeqNo(maxSeqNo));
// //       console.log(`Total Quantity: ${totalQty}`);
// //       console.log(`Total SeqNo:${maxSeqNo}`);
// //       dispatch(unLoading());
// //     }).catch((err) => {
// //       dispatch(updateCartQuantity(0));
// //       dispatch(updateCartSeqNo(0));
// //       dispatch(unLoading());
// //       console.log(err);  
// //     });
// //   };


// //   const getOrderCount = async (customerId) => {
// //     dispatch(showLoading());
// //     try {
// //       const response = await OrderSerivce.getOrderByOrderNo(customerId);
// //       const orders = response.data;
// //       dispatch(updateOrderCount(orders.length));
// //       console.log(`Total Orders: ${orders.length}`);
// //     } catch (error) {
// //       dispatch(updateOrderCount(0));
// //       console.error(error);
// //     } finally {
// //       dispatch(unLoading());
// //     }
// //   };
  
// //   useEffect(() => {
// //     if (customerId) {
// //       getOrderCount(customerId);
// //     }
// //   }, [customerId]);

  
// //   const handleDrawerOpen = () => {
// //     setOpen(true);
// //   };
// //   const handleDrawerClose = () => {
// //     setOpen(false);
// //   };

// //   const handleLogout = () => {
// //     dispatch(showLoading());
// //     // clear all local storage
// //     TokenService.clearLocalStorage();
// //     dispatch(unLoading());
// //     window.location.href = "/";
// //   };
// //   //Setting Park
// //   const [anchorEl, setAnchorEl] = React.useState(null);
// //   const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState(null);

// //   const isOpen = Boolean(anchorEl);
// //   const isMenuOpen = Boolean(anchorEl);
// //   const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

// //   const handleProfileMenuOpen = (event) => {
// //     setAnchorEl(event.currentTarget);
// //   };
// //   const handleMobileMenuClose = () => {
// //     setMobileMoreAnchorEl(null);
// //   };

// //   const handleClick = (event) => {
// //     dispatch(unLoading());
// //     setAnchorEl(event.currentTarget);
// //   };
// //   const handleClose = () => {
// //     setAnchorEl(null);
// //   };

// //   const handleMobileMenuOpen = (event) => {
// //     setMobileMoreAnchorEl(event.currentTarget);
// //   };

// //   const menuList = [
// //     { name: "Main", link: "/main", icon: <AutoGraphIcon /> },
// //     {
// //       name: "Profile",
// //       link: "/profile",
// //       icon: <PersonIcon />,
// //     },
// //     {
// //       name: "Log Out",
// //       link: "/",
// //       icon: <LogoutIcon />,
// //     },
// //   ];

// //   const DrawerHeader = styled("div")(({ theme }) => ({
// //     display: "flex",
// //     alignItems: "center",
// //     padding: theme.spacing(0, 1),
// //     // necessary for content to be below app bar
// //     ...theme.mixins.toolbar,
// //     justifyContent: "flex-end",
// //   }));

// //   function ScrollTop(props) {
// //     const { children, window } = props;
// //     // Note that you normally won't need to set the window ref as useScrollTrigger
// //     // will default to window.
// //     // This is only being set here because the demo is in an iframe.
// //     const trigger = useScrollTrigger({
// //       target: window ? window() : undefined,
// //       disableHysteresis: true,
// //       threshold: 100,
// //     });

// //     const handleClick = (event) => {
// //       const anchor = (event.target.ownerDocument || document).querySelector(
// //         "#back-to-top-anchor"
// //       );

// //       if (anchor) {
// //         anchor.scrollIntoView({
// //           block: "center",
// //         });
// //       }
// //     };
// //   }
// //   const mobileMenuId = "primary-search-account-menu-mobile";
// //   const renderMobileMenu = (
// //     <Menu
// //       anchorEl={mobileMoreAnchorEl}
// //       anchorOrigin={{
// //         vertical: "top",
// //         horizontal: "right",
// //       }}
// //       id={mobileMenuId}
// //       keepMounted
// //       transformOrigin={{
// //         vertical: "top",
// //         horizontal: "right",
// //       }}
// //       open={isMobileMenuOpen}
// //       onClose={handleMobileMenuClose}
// //       sx={{ width: "101.3%" }}
// //     >
// //       <MenuItem>
// //         <IconButton size="large" aria-label="show 4 new mails" color="inherit">
// //           <Badge badgeContent={4} color="error">
// //             <MailIcon />
// //           </Badge>
// //         </IconButton>
// //         <p>Messages</p>
// //       </MenuItem>
// //       <MenuItem>
// //         <IconButton
// //           size="large"
// //           aria-label="show 17 new notifications"
// //           color="inherit"
// //         >
// //           <Badge badgeContent={17} color="error">
// //             <NotificationsIcon />
// //           </Badge>
// //         </IconButton>
// //         <p>Notifications</p>
// //       </MenuItem>
// //       <MenuItem onClick={handleProfileMenuOpen}>
// //         <IconButton
// //           size="large"
// //           aria-label="account of current user"
// //           aria-controls="primary-search-account-menu"
// //           aria-haspopup="true"
// //           color="inherit"
// //         >
// //           <AccountCircle />
// //         </IconButton>
// //         <p>Profile</p>
// //       </MenuItem>
// //     </Menu>
// //   );
// //   return (
// //     <Box sx={{ flexGrow: 3, mt: -1, ml: -1, width: "101%", boxShadow: 0 }}>
// //       <AppBar
// //         position="static"
// //         component="nav"
// //         sx={{ boxShadow: 2, background: "none" }}
// //       >
// //         <Toolbar>
// //           {/* <IconButton
// //             size="large"
// //             edge="start"
// //             color="inherit"
// //             aria-label="menu"
// //             onClick={handleDrawerOpen}
// //             sx={{ mr: 2 }}
// //           >
// //             <MenuIcon />
// //           </IconButton> */}
// //           <Link href="/main">
// //             <img
// //               src={logoPath}
// //               style={{ height: "30px" }}
// //               alt="Cosmy Online"
// //             ></img>
// //           </Link>

// //           <Box sx={{ flexGrow: 1 }} />
// //           <Box sx={{ display: { xs: "none", md: "flex" } }}>
// //             {/* Add to Card */}
// //             <IconButton
// //               id="cartIcon"
// //               size="large"
// //               aria-label="Shopping Cart"
// //               color="inherit"
// //               href="/shoppingcart"
// //             >
// //               <Badge
// //                 badgeContent={quantity > 99 ? '99+' : quantity}
// //                 color="error"
// //                 anchorOrigin={{
// //                   vertical: "bottom",
// //                   horizontal: "right",
// //                 }}
// //               >
// //                 <ShoppingCartIcon sx={{ color: "primary.main" }} />
// //               </Badge>
// //             </IconButton>
// //             {/* Order History */}
// //             <IconButton
// //               size="large"
// //               aria-label="History"
// //               color="inherit"
// //               href="/history"
// //             >
// //               <Badge
// //                 badgeContent={order > 99 ? '99+' : order}
// //                 color="error"
// //                 anchorOrigin={{
// //                   vertical: "bottom",
// //                   horizontal: "right",
// //                 }}
// //               >
// //                 <DescriptionIcon sx={{ color: "primary.main" }} />
// //               </Badge>
// //             </IconButton>

// //             {/* Notification */}
// //             <IconButton
// //               size="large"
// //               aria-label="show 17 new notifications"
// //               color="inherit"
// //             >
// //               <Badge
// //                 badgeContent={17}
// //                 color="error"
// //                 anchorOrigin={{
// //                   vertical: "bottom",
// //                   horizontal: "right",
// //                 }}
// //                 sx={{ fontSize: "10px" }}
// //               >
// //                 <NotificationsIcon sx={{ color: "primary.main" }} />
// //               </Badge>
// //             </IconButton>

// //             {/* Profile */}
// //             <ButtonBase onClick={handleClick} sx={{ marginLeft: "6px" }}>
// //               <Avatar size="sm"></Avatar>
// //             </ButtonBase>
// //             {/* End: Profile */}
// //             {/* Menu Tab */}
// //             <Menu
// //               anchorEl={anchorEl}
// //               open={isOpen}
// //               onClose={handleClose}
// //               id="positioned-demo-menu"
// //               aria-labelledby="positioned-demo-button"
// //               placement="bottom-end"
// //             >
// //               <MenuItem>
// //                 <FormGroup>
// //                   {/* <Button>Profile</Button>
// //                   <Divider /> */}
// //                   <Button onClick={handleLogout}>Log Out</Button>
// //                 </FormGroup>
// //               </MenuItem>
// //             </Menu>
// //             {/* End: Menu Tab */}
// //           </Box>

// //           {/* Setting Part */}
// //           {/* <IconButton href="#">
// //             <ShoppingCartIcon sx={{ color: "primary.main" }} />
// //           </IconButton> */}

// //           {/* End: Setting Part    */}

// //           <Box sx={{ display: { xs: "flex", md: "none" } }}>
// //             <IconButton
// //               size="large"
// //               aria-label="show more"
// //               aria-controls={mobileMenuId}
// //               aria-haspopup="true"
// //               onClick={handleMobileMenuOpen}
// //               color="primary.main"
// //             >
// //               <MoreIcon />
// //             </IconButton>
// //           </Box>
// //         </Toolbar>

// //         {/* Scroll To Top */}
// //         <ScrollTop {...props}>
// //           <Fab size="small" aria-label="scroll back to top">
// //             <KeyboardArrowUpIcon />
// //           </Fab>
// //         </ScrollTop>

// //         {/* End: Scroll to Top */}
// //       </AppBar>

// //       {renderMobileMenu}
// //       {/* sidebar */}
// //       <Drawer
// //         sx={{
// //           width: drawerWidth,
// //           flexShrink: 0,
// //           "& .MuiDrawer-paper": {
// //             width: drawerWidth,
// //             boxSizing: "border-box",
// //           },
// //         }}
// //         variant="persistent"
// //         anchor="left"
// //         open={open}
// //       >
// //         <DrawerHeader>
// //           <IconButton onClick={handleDrawerClose}>
// //             {tokens.direction === "ltr" ? (
// //               <ChevronLeftIcon />
// //             ) : (
// //               <ChevronRightIcon />
// //             )}
// //           </IconButton>
// //         </DrawerHeader>
// //         <Divider />
// //         <List>
// //           {menuList.map((menu, index) => (
// //             <ListItem key={menu.name} disablePadding>
// //               <ListItemButton href={menu.link}>
// //                 <ListItemIcon>{menu.icon}</ListItemIcon>
// //                 <ListItemText primary={menu.name} />
// //               </ListItemButton>
// //             </ListItem>
// //           ))}
// //         </List>
// //         <Divider />
// //       </Drawer>
// //       <Outlet />
// //     </Box>
// //   );
// // };

// // export default NavbarContent;
