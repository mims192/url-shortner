import { createContext, useState ,useEffect, useContext} from "react";
import { getcurrentuser } from "./db/apiAuth";
import useFetch from "./hooks/usefetch";

export const UrlContext = createContext();

const UrlProvider = ({ children }) => {
  const {data:user,loading,fn:fetchUser}=useFetch(getcurrentuser)

  const isAuthenticated=user?.role==="authenticated";
  useEffect(()=>{
    fetchUser();
  },[])  

  return (
    <UrlContext.Provider value={{user,fetchUser,loading,isAuthenticated }}>
      {children}
    </UrlContext.Provider>
  );
};
export const UrlState=()=>{
    return useContext(UrlContext)
}

export default UrlProvider;
