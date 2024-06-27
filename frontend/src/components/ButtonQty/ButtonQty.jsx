import React, { useEffect, useState, useCallback } from "react";
import { ButtonGroup, Button, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useSelector, useDispatch, useStore } from "react-redux";
// import { increaseProduct, reduceProduct } from "../../redux/actions/cartAction";

const ButtonQty = (props) => {
  const store = useStore();
  const dispatch = useDispatch();
  const [product, setProduct] = useState({});

  const [qty, setQty] = useState(props.qty);
  // const state = useSelector((state) => state.store.cart);
  console.log("ButtonQty", props.product);

  // useEffect(() => {
  //   setProduct(
  //     state.find(
  //       (el) =>
  //         el.clothingCatId == props.product.clothingCatId &&
  //         el.size == props.product.size
  //     )
  //   );
  // }, []);

  //   const removeQty = async (e) => {
  //     await dispatch(reduceProduct(props.product));
  //   };

  //   const addQtyCart = async (e) => {
  //     await dispatch(increaseProduct(props.product));
  //   };
  return (
    <>
      {/* <ButtonGroup
        size="small"
        variant="contained"
      > */}
      <Button
        variant="contained"
        aria-label="remove"
        size="small"
        sx={{
          borderRadius: '50%',
          width: '36px',
          height: '36px',
          minWidth: 0,
          padding: 0,
        }}
      // onClick={(e) => removeQty()}
      >
        <RemoveIcon />
      </Button>
      <Button variant="text" sx={{
        font: 'normal normal bold 16px NotoSansThai',

      }} >
        {props.product}
      </Button>
      <Button
        variant="contained"
        aria-label="add"
        size="small"
        sx={{
          borderRadius: '50%',
          width: '36px',
          height: '36px',
          minWidth: 0,
          padding: 0,
        }}
      // onClick={(e) => addQtyCart(1)}
      >
        <AddIcon />
      </Button>
      {/* </ButtonGroup> */}
    </>
  );
};

export default ButtonQty;
