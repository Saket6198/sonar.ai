import LoginForm from "@/components/login-form";
import { WarpBackground } from "@/components/warp-background";

export default function Login() {
  return (
    <>
       <div className="relative flex items-center justify-center min-h-screen bg-black p-4">
        <WarpBackground>
         <LoginForm />
       </WarpBackground>
       </div>
    </>
  );
}1