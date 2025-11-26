import * as React from "react";
import LoginForm from "./_components/login-form";

const LoginPage: React.FC = () => {
  return (
    <div className="min-h-screen h-full flex flex-col justify-center items-center">
      <LoginForm />
    </div>
  );
};

export default LoginPage;
