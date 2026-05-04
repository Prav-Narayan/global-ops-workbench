import CasesPage from "../Pages/CasesPage";
import DashboardPage from "../Pages/DashboardPage";
import EmailComposerPage from "../Pages/EmailComposerPage";
import NotificationPage from "../Pages/NotificationPage";
import SearchPage from "../Pages/SearchPage";
import SettingsPage from "../Pages/SettingsPage";
import AlertPage from "../Pages/AlertPage";
import CounterPage from "../Pages/CounterPage";

type selectedMenuProp = {
  selectedMenu: string;
};


function MainContent({ selectedMenu }: selectedMenuProp) {
  
    switch (selectedMenu) {
    case "Dashboard":
      return <DashboardPage />;
      

    case "Cases":
      return <CasesPage />;
      

    case "Email Composer":
      return <EmailComposerPage />;
      

    case "Search":
      return <SearchPage />;
      

    case "Settings":
      return <SettingsPage />;

      case "Notification":
      return <NotificationPage />

       case "Alert":
      return <AlertPage />

      case "Counter":
      return <CounterPage />
     

    default:
      return <h1>Page Not Found</h1>;
  }
 
  
}

export default MainContent;
