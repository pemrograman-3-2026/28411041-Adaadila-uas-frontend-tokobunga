'use client'


import { useRouter } from "next/navigation";
import { logoutAction } from "./logout";

export default function Navbar(
  { 
    onToggleSidebar, 
    onToggleCollapse
  } : {
    onToggleSidebar: () => void,
    onToggleCollapse: () => void,
  }
) {

  const router = useRouter()

  const Logout = () => {
    logoutAction()
    router.push('/')
  }

  return (
    <nav className="navbar navbar-light border-bottom px-3" style={{ backgroundColor: '#FFE4E1' }}>
      <div className="d-flex align-items-center gap-2">
        <button
          className="btn btn-sm btn-outline-secondary d-md-none"
          onClick={onToggleSidebar}
        >
          ☰
        </button>
        <button
          className="btn btn-sm btn-outline-secondary d-none d-md-inline-flex"
          onClick={onToggleCollapse}
        >
          ☰
        </button>
        <span className="small fw-semibold" style={{ color: '#D87093' }}>Admin</span>
      </div>

      <div className="d-flex align-items-center gap-2">
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={Logout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}