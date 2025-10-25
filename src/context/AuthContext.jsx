import React, { createContext, useContext, useState, useEffect } from "react";
import PropTypes from 'prop-types';

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider =({children}) => {
    const [user, setUser] = useState(null);

    useEffect(()=>{
        try{
            const stored = localStorage.getItem("user");
            if(stored){
                setUser(JSON.parse(stored));
            }
        }catch(err){
            void err; // ignore parse error
        }
    },[])
    const login = (userData)=>{
        setUser(userData);
                try{
                    localStorage.setItem("user",JSON.stringify(userData));
                }catch(err){ void err; }
    }
    const logout = ()=>{
        setUser(null)
        localStorage.removeItem("user")
    }
    return(
        <AuthContext.Provider value={{user,login,logout}}>
            {children}
        </AuthContext.Provider>
    )
}

AuthProvider.propTypes = {
  children: PropTypes.node,
};
