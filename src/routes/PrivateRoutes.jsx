import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { routePath } from "./routePath";

const PrivateRoutes = ({ children }) => {
  const navigate = useNavigate();

  const getToken = true;

  useEffect(() => {
    if (getToken === null) {
      return navigate(routePath.login);
    }
  }, []);

  return children;
};

export default PrivateRoutes;
