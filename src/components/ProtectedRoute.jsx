import React from 'react';
import PropTypes from 'prop-types';
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
        const {user} = useAuth();
        return user ? children : <Navigate to="/pages/Auth/Login.jsx" />
}

ProtectedRoute.propTypes = {
    children: PropTypes.node,
};

export default ProtectedRoute;