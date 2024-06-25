import React, { useEffect, useState, useCallback } from "react";
import { ButtonGroup, Button, IconButton, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useSelector, useDispatch, useStore } from "react-redux";
// import { increaseProduct, reduceProduct } from "../../redux/actions/cartAction";

const ButtonQty = (props) => {
  const dispatch = useDispatch();
  const [qty, setQty] = useState(props.product);

  console.log("ButtonQty", props.product);

  const addQty = () => {
    setQty(qty + 1);
  };

  const removeQty = () => {
    if (qty > 0) {
      setQty(qty - 1);
    }
  };

  const handleQtyChange = (event) => {
    const value = parseInt(event.target.value, 10);
    if (!isNaN(value)) {
      setQty(value);
    }
  };

  return (
    <>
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
        onClick={removeQty}
      >
        <RemoveIcon />
      </Button>
      {/* <Button variant="text" sx={{
        font: 'normal normal bold 16px NotoSansThai',
      }}>
        {qty}
      </Button> */}

      <TextField
        sx={{
          font: 'bold 16px NotoSansThai',
          width: '70px',
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              border: 'none',
              borderBottom: '1px solid black',
            },
          },
        }}
        size="small"
        value={qty}
        onChange={handleQtyChange}
      />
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
        onClick={addQty}
      >
        <AddIcon />
      </Button>
    </>
  );
};

export default ButtonQty;
