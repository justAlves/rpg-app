import * as React from "react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return <div className="h-full min-h-screen">{children}</div>;
};

export default AuthLayout;
