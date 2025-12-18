import { Header } from './Header.jsx';
import { Sidebar } from './Sidebar.jsx';
import './Layout.css';

export const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Header />
      <div className="layout-body">
        <Sidebar />
        <main className="layout-main">
          {children}
        </main>
      </div>
    </div>
  );
};
