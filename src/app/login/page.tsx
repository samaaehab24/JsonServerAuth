import LeftSideAuth from "../../shared/components/organisms/LeftSideAuth";
import RightSideAuth from "../../shared/components/organisms/RightSideAuth";
import loginImg from "@/assets/Images/login.jpg";
import { UserRound, UsersRound, Webhook,LogIn, Layers, Mail, Lock } from "@/assets/Icons/Icons";
export default function Page() {
  const loginFeatures = [
    { title: "Authentication", text: "Register & Login", icon: <UserRound className="w-6 h-6" /> },
    { title: "User Management", text: "CRUD Operations", icon: <UsersRound className="w-6 h-6" /> },
    { title: "REST API Ready", text: "For Front-End Integration", icon: <Webhook className="w-6 h-6" /> },
  ];
  const loginFields = [
    { name: "email", type: "email", label: "Email", placeholder: "Enter your email", leftIcon: <Mail className="w-5 h-5" /> },
    { name: "password", type: "password", label: "Password", placeholder: "Enter your password", leftIcon: <Lock className="w-5 h-5" /> },
  ];
  return (
    <div className="flex items-center justify-center min-h-screen p-4 ds-bg">
      
      <div className="flex flex-col lg:flex-row w-full max-w-5xl h-[650px] shadow-2xl rounded-xl overflow-hidden bg-white">
        <div className="w-full lg:w-1/2 h-full">
          <LeftSideAuth
      title="Json Server Auth"
      description="Simple authentication and user management using JSON Server."
      features={loginFeatures}
      bgImage={loginImg}
    />
        </div>
        <div className="w-full lg:w-1/2 h-full">
          <RightSideAuth 
      logoIcon={<Layers className="w-10 h-10"/>}
      logoTitle="Json Server Auth"
      heading="Welcome Back"
      subheading="Login to your account to access the dashboard"
      fields={loginFields}
      submitText="Login"
      submitIcon={<LogIn className="w-5 h-5"/>}
      showRememberMe={true}
      bottomText="Don't have an account?"
      bottomLinkText="Create an account"
      bottomLinkHref="/Register"
    />
        </div>
      </div>
    </div>
  );
}
