import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="min-h-screen bg-vault-bg flex items-center justify-center px-4 py-8">
      <Outlet />
    </div>
  );
}

export default AuthLayout;