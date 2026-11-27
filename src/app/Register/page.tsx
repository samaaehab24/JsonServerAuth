import LeftSideAuth from "../../shared/components/organisms/LeftSideAuth";
import RightSideAuth from "../../shared/components/organisms/RightSideAuth";
import registerImg from "@/assets/Images/register.jpg";
import { Check,UserPlus, Layers, Mail, Lock, User  } from "@/assets/Icons/Icons";
export default function Page() {
  const registerFeatures = [
    { title: "Create your account", text: "", icon: <Check className="w-5 h-5 text-white" /> },
    { title: "Secure authentication", text: "", icon: <Check className="w-5 h-5 text-white" /> },
    { title: "Manage users & data", text: "", icon: <Check className="w-5 h-5 text-white" /> },
  ];
  const registerFields = [
    { name: "name", type: "text", label: "Full Name", placeholder: "Enter your full name", leftIcon: <User className="w-5 h-5" /> },
    { name: "email", type: "email", label: "Email", placeholder: "Enter your email", leftIcon: <Mail className="w-5 h-5" /> },
    { name: "password", type: "password", label: "Password", placeholder: "Create a password", leftIcon: <Lock className="w-5 h-5" /> },
    { name: "confirmPassword", type: "password", label: "Confirm Password", placeholder: "Confirm your password", leftIcon: <Lock className="w-5 h-5" /> },
  ];
  return (
    <div className="flex items-center justify-center min-h-screen p-4 ds-bg">
      
      <div className="flex flex-col lg:flex-row w-full max-w-5xl min-h-[650px] shadow-2xl rounded-xl overflow-hidden bg-white items-stretch">
        <div className="w-full lg:w-1/2 ">
          <LeftSideAuth
      title="Join Us Today"
      description="Create your account and get started in seconds."
      features={registerFeatures}
      bgImage={registerImg}
    />
        </div>
        <div className="w-full lg:w-1/2 ">
          <RightSideAuth 
      logoIcon={<Layers className="w-10 h-10"/>}
      logoTitle="Json Server Auth"
      heading="Create Account "
      subheading="Join now and start managing users."
      fields={registerFields}
      submitText="Create Account"
      submitIcon={<UserPlus className="w-5 h-5"/>}
      bottomText="Already have an account?"
      bottomLinkText="Login"
      bottomLinkHref="/login"
    />
        </div>
      </div>
    </div>
  );
}
