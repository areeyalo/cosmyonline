
import React from "react";
import { Button } from "@mui/material";

const SessionPage = () => {
  const handleClick = () => {
    sessionStorage.setItem("username", "lorem");
  };

  return <Button onClick={handleClick}>Set Value</Button>;
};

export default SessionPage;
