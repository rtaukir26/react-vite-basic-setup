import React from "react";
import { Link } from "react-router-dom";
import { routePath } from "../../routes/routePath";

const Login = () => {
  return (
    <div>
      LoginLogin
      <Link to={routePath.dashboard}>Home</Link>
    </div>
  );
};

export default Login;
