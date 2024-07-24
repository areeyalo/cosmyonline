import React, { useEffect, useState, useCallback } from "react";
import { ButtonGroup, Button, IconButton, TextField } from "@mui/material";
import { useSelector, useDispatch, useStore } from "react-redux";

const ButtonQty = (props) => {
  const dispatch = useDispatch();
  const [qty, setQty] = useState(props.product);

  const addQty = () => {
    setQty(qty + 1);
    props.onQtyChange(qty + 1); 
  };

  const removeQty = () => {
    if (qty > 0) {
      // if (qty - 1 === 0) {
      //    const confirmDelete = window.confirm('Do you want to delete this item?');
      //    if (!confirmDelete) {
      //     return;
      //    }
      // }
      setQty(qty - 1);
      props.onQtyChange(qty - 1);
    }
  };

  const handleQtyChange = (event) => {
    const value = parseInt(event.target.value, 10);
    if (!isNaN(value)) {
      // if (value === 0) {
      //   const confirmDelete = window.confirm('Do you want to delete this item?');
      //    if (!confirmDelete) {
      //     return;
      //   }
      // }
      setQty(value);
      props.onQtyChange(value); 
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
        -
      </Button>

      <TextField
        sx={{
          width: '70px',
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              border: 'none',
              borderBottom: '1px solid black',
              justifyContent: 'center'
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
        +
      </Button>
    </>
  );
};

export default ButtonQty;
