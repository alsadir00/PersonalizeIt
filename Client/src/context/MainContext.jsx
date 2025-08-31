import { createContext ,useState} from "react";



export const MainContext = createContext();



const MainContextProvider = ({ children }) => {





  const [dark, setDark] = useState(false);


  const highlight = (num) =>{
   let  result = false
    if(num > 0 ){
      result = true
    }

    return result;
  }

  


    const value = {
      dark, 
      setDark,
      highlight,

    }


  return (
    <MainContext.Provider value={value}>
      {children}
    </MainContext.Provider>
  );
};

export default MainContextProvider;