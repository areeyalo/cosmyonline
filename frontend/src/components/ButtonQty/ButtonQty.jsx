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
          borderRadius: "50%",
          width: "18px",
          height: "18px",
          marginTop: "0px",
          minWidth: 0,
          padding: 0,
          fontSize:"20px",
          boxShadow:"none",
        }}
        onClick={removeQty}
      >
        -
      </Button>

      <TextField
        variant="standard"
        sx={{
          font: "bold 16px NotoSansThai",
          width: "35px",
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              border: "none",
              borderBottom: "1px solid black",
            },
          },
        }}
        size="small"
        value={qty}
        onChange={handleQtyChange}
        inputProps={{ style: { textAlign: "center" } }}
      />

      <Button
        variant="contained"
        aria-label="add"
        size="small"
        sx={{
          borderRadius: "50%",
          width: "18px",
          height: "18px",
          marginTop: "0px",
          minWidth: 0,
          padding: 0,                                                                
          fontSize:"18px",
          boxShadow:"none",
        }}
        onClick={addQty}
      >
        +
      </Button>
    </>
  );
};

export default ButtonQty;
