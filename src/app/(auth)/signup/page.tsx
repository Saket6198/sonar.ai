/**
 * Renders the Signup page UI.
 *
 * Currently displays a centered "Registration Disabled" card with guidance to contact an administrator
 * and a link to the login page. The component does not provide an active signup form or submit behavior.
 *
 * @returns The signup page JSX element.
 */
export default function Signup() {
    // const [formData, setFormData] = useState({
    //     name: "",
    //     email: "",
    //     password: "",
    //     confirmPassword: ""
    // });
    // const [isLoading, setIsLoading] = useState(false);
    // const router = useRouter();

    // const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     setFormData(prev => ({
    //         ...prev,
    //         [e.target.name]: e.target.value
    //     }));
    // };

    // const handleSubmit = async (e: React.FormEvent) => {
    //     e.preventDefault();
    //     setIsLoading(true);

    //     try {
    //         const response = await fetch("/api/auth/register", {
    //             method: "POST",
    //             headers: {
    //                 "Content-Type": "application/json",
    //             },
    //             body: JSON.stringify(formData),
    //         });

    //         const data = await response.json();

    //         if (response.ok) {
    //             toast.success("Account created successfully! Please log in.");
    //             router.push("/login");
    //         } else {
    //             toast.error(data.error || "Something went wrong");
    //         }
    //     } catch (error) {
    //         toast.error("Network error. Please try again.");
    //     } finally {
    //         setIsLoading(false);
    //     }
    // };
    // return (
    //     <div className="font-[Inter] flex items-center justify-center p-4">
    //         <Card className="w-full rounded-2xl shadow-lg w-[400px]">
    //             <CardContent className="p-6 space-y-6">
    //                 <div className="mx-auto mb-4 text-center space-y-2">
    //                     <h2 className="text-2xl font-bold text-center">Sign Up</h2>
    //                     <p>Create your account to get started</p>
    //                 </div>
    //                 {/* Signup Form */}
    //                 <form className="space-y-4" onSubmit={handleSubmit}>
    //                     <div className="space-y-1">
    //                         <Label htmlFor="fullName">Full Name</Label>
    //                         <Input
    //                             id="fullName"
    //                             name="name"
    //                             type="text"
    //                             placeholder="Enter your full name"
    //                             autoComplete="name"
    //                             value={formData.name}
    //                             onChange={handleInputChange}
    //                             required
    //                         />
    //                     </div>
    //                     <div className="space-y-1">
    //                         <Label htmlFor="email">Email</Label>
    //                         <Input
    //                             id="email"
    //                             name="email"
    //                             type="email"
    //                             placeholder="Enter your email"
    //                             autoComplete="email"
    //                             value={formData.email}
    //                             onChange={handleInputChange}
    //                             required
    //                         />
    //                     </div>
    //                     <div className="space-y-1">
    //                         <Label htmlFor="password">Password</Label>
    //                         <Input
    //                             id="password"
    //                             name="password"
    //                             type="password"
    //                             placeholder="Enter your password"
    //                             autoComplete="new-password"
    //                             value={formData.password}
    //                             onChange={handleInputChange}
    //                             required
    //                         />
    //                     </div>
    //                     <div className="space-y-1">
    //                         <Label htmlFor="confirmPassword">Confirm Password</Label>
    //                         <Input
    //                             id="confirmPassword"
    //                             name="confirmPassword"
    //                             type="password"
    //                             placeholder="Confirm your password"
    //                             autoComplete="new-password"
    //                             value={formData.confirmPassword}
    //                             onChange={handleInputChange}
    //                             required
    //                         />
    //                     </div>
    //                     <Button className="w-full" size="lg" type="submit" disabled={isLoading}>
    //                         {isLoading ? "Creating Account..." : "Sign Up"}
    //                     </Button>
    //                 </form>

    //                 <div className="text-center text-sm">
    //                     Already have an account?{" "}
    //                     <Link href="/login" className="text-blue-600 hover:underline">
    //                         Login
    //                     </Link>
    //                 </div>
    //             </CardContent>
    //         </Card>
    //     </div>
    // );
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full bg-card border rounded-2xl shadow-lg p-6 text-center">
        <h2 className="text-2xl font-semibold">Registration Disabled</h2>
        <p className="mt-2 text-sm text-muted-foreground">Signups are currently restricted. If you need an account, please contact your administrator.</p>
        <div className="mt-6">
          <a href="/login" className="inline-block rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground">Go to Login</a>
        </div>
      </div>
    </div>
  )
}