
type SidebarProps={
   title: string,
   menuItems: string[], 
   selectedMenu: string, 
   setSelectedMenu: (menu:string)=>void };



function Sidebar({title,menuItems,selectedMenu,setSelectedMenu}:SidebarProps){
  return (
    <aside className="sidebar">
      <h2>{title}</h2>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <div
            className={selectedMenu === item ? "menu-item active" : "menu-item"}
            key={item}
            onClick={() => setSelectedMenu(item)}
          >
            {item}
          </div>
        ))}
      </nav>
    </aside>
  );
}
export default Sidebar;
