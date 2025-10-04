import { createContext, useEffect, useState } from "react";


export const AuthContext = createContext()

export const AuthProvider = ({children}) => {

  const savedToken = localStorage.getItem("token")
  const savedLoggedIn = (savedToken) ? true : false

    const [isLogin,setIsLogin] = useState(savedLoggedIn)
    const [token,setToken] = useState(savedToken)
    
    const logout = () => {
        setIsLogin(false);
        setToken(null);
        localStorage.removeItem("token");
    }



    useEffect(() => {
        if(token && isLogin) {
            localStorage.setItem("token", token);

        } else {
            localStorage.removeItem("token");
        }


    }, [token, isLogin]);
  return(
     <AuthContext.Provider value={{isLogin,setIsLogin,token,setToken ,logout}} >
     {children}
     </AuthContext.Provider>
  )
}