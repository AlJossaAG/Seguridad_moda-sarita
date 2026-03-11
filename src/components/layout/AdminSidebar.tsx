import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Store, Package, Users, 
  Settings, LogOut, Truck, BarChart3, Menu
} from 'lucide-react';
import styles from '../../styles/AdminSidebar.module.css';

interface AdminSidebarProps {
  role: 'admin' | 'empleado';
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ role }) => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  
  const getLinkClass = (path: string) => {
    return location.pathname === path 
      ? `${styles.navLink} ${styles.navLinkActive}` 
      : styles.navLink;
  };

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.sidebarCollapsed : ''}`}>

      {/* Toggle siempre visible */}
      <div className={styles.toggleRow}>
        <button className={styles.toggleBtn} onClick={() => setCollapsed(!collapsed)}>
          <Menu size={18} />
        </button>
      </div>

      {/* Profile */}
      <div className={styles.profileSection}>
        <div className={styles.avatar}>
          {role === 'admin' ? 'AD' : 'EM'}
        </div>
        {!collapsed && (
          <>
            <div className={styles.userName}>
              {role === 'admin' ? 'Administrador' : 'Empleado'}
            </div>
            <div className={styles.userRole}>Panel de Control</div>
          </>
        )}
      </div>

      {/* Navigation */}
      <nav className={styles.navigation}>
        <Link to="/admin/dashboard" className={getLinkClass('/admin/dashboard')}>
          <LayoutDashboard size={20} className={styles.icon} />
          {!collapsed && <span>Inicio</span>}
        </Link>

        <Link to="/admin/pos" className={getLinkClass('/admin/pos')}>
          <Store size={20} className={styles.icon} />
          {!collapsed && <span>Punto de Venta</span>}
        </Link>

        <Link to="/admin/orders" className={getLinkClass('/admin/orders')}>
          <Truck size={20} className={styles.icon} />
          {!collapsed && <span>Pedidos</span>}
        </Link>

        <Link to="/admin/inventory" className={getLinkClass('/admin/inventory')}>
          <Package size={20} className={styles.icon} />
          {!collapsed && <span>Inventario</span>}
        </Link>

        <Link to="/admin/customers" className={getLinkClass('/admin/customers')}>
          <Users size={20} className={styles.icon} />
          {!collapsed && <span>Gestión de Clientes</span>}
        </Link>

        {role === 'admin' && (
          <>
            {!collapsed && (
              <div className={styles.adminSectionTitle}>Administración</div>
            )}
            <Link to="/admin/reports" className={getLinkClass('/admin/reports')}>
              <BarChart3 size={20} className={styles.icon} />
              {!collapsed && <span>Reportes</span>}
            </Link>
            <Link to="/admin/settings" className={getLinkClass('/admin/settings')}>
              <Settings size={20} className={styles.icon} />
              {!collapsed && <span>Ajustes</span>}
            </Link>
          </>
        )}
      </nav>

      {/* Logout */}
      <button className={styles.logoutButton}>
        <LogOut size={20} className={styles.icon} />
        {!collapsed && <span>Cerrar Sesión</span>}
      </button>

    </aside>
  );
};

export default AdminSidebar;