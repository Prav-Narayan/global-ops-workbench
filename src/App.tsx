import "./App.css";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MainnContent from "./components/MainContent.jsx" 


function App() {
  const menuItems = [
    "Dashboard",
    "Search",
    "Cases",
    "Email Composer",
    "Settings",
    "Notification",
    "Alert",
    "Counter"
  ];

  const [selectedMenu,setSelectedMenu]=useState("Dashboard");


  return (
    <div className="app-shell">
    
       <Header title="Global Operations Workbench"/>

      <div className="content-layout">

          <Sidebar title="Operations"
          menuItems={menuItems}
          selectedMenu={selectedMenu}
          setSelectedMenu={setSelectedMenu}
          
        />
        
  <MainnContent selectedMenu={selectedMenu}/>
 
       
      </div>
    </div>
  );
}

export default App;
