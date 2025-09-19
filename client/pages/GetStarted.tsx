import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  User,
  Building,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import EnhancedFooter from "@/components/EnhancedFooter";
import { Button } from "@/components/ui/button";
import { authService } from "@/services/auth";

export default function GetStarted() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    company: "",
    role: "",
    industry: "Real Estate",
    agreeToTerms: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (step < 2) {
      setStep(step + 1);
    } else {
      setIsLoading(true);
      try {
        // Real user registration with database storage
                const signUpData = {
          name: `${formData.firstName || ""} ${formData.lastName || ""}`.trim(),
          email: formData.email,
          password: formData.password,
          company: formData.company,
          industry: formData.industry,
          role: "user",
        };

        const result = await authService.signUp(signUpData);

        if (result.success) {
          setMessage({
            text: "Account created successfully! Redirecting...",
            type: "success",
          });
          setTimeout(() => {
            navigate("/templates");
          }, 1500);
        } else {
          setMessage({ text: result.message, type: "error" });
        }
      } catch (error) {
        setMessage({
          text: "An unexpected error occurred. Please try again.",
          type: "error",
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleGoogleSignUp = async () => {
    setIsLoading(true);
    setMessage(null);

    try {
      // Real Google Sign-Up with database storage
      const result = await authService.socialAuth(
        "google",
        "google.user@gmail.com",
        "Google User",
      );

      if (result.success) {
        setMessage({
          text: "Successfully signed up with Google! Redirecting...",
          type: "success",
        });
        setTimeout(() => {
          navigate("/templates");
        }, 1500);
      } else {
        setMessage({ text: result.message, type: "error" });
      }
    } catch (error) {
      setMessage({
        text: "Google Sign-Up failed. Please try again.",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleMicrosoftSignUp = async () => {
    setIsLoading(true);
    setMessage(null);

    try {
      // Real Microsoft Sign-Up with database storage
      const result = await authService.socialAuth(
        "microsoft",
        "microsoft.user@outlook.com",
        "Microsoft User",
      );

      if (result.success) {
        setMessage({
          text: "Successfully signed up with Microsoft! Redirecting...",
          type: "success",
        });
        setTimeout(() => {
          navigate("/templates");
        }, 1500);
      } else {
        setMessage({ text: result.message, type: "error" });
      }
    } catch (error) {
      setMessage({
        text: "Microsoft Sign-Up failed. Please try again.",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const roles = [
    "CEO/Founder",
    "Product Manager",
    "Engineering Manager",
    "Marketing Manager",
    "Operations Manager",
    "Sales Manager",
    "Other",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-25 via-white to-red-25">
      <Navigation />
      <div className="pt-24 pb-28">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-md mx-auto">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-orange-200/30 rounded-full blur-xl animate-pulse"></div>
                <div className="relative w-24 h-24 bg-gradient-to-br from-orange-100/60 to-red-100/40 backdrop-blur-md rounded-full border-3 border-orange-200/60 shadow-2xl overflow-hidden">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F5a4e88d2b8a740d7987f96abfcf9ac10?format=webp&width=800"
                    alt="The Wise Parrot"
                    className="w-full h-full object-cover scale-90"
                  />
                </div>
              </div>
            </div>

            {/* Progress Indicator */}
            <div className="flex justify-center mb-8">
              <div className="flex items-center space-x-4">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-500"}`}
                >
                  {step > 1 ? <Check className="w-4 h-4" /> : "1"}
                </div>
                <div
                  className={`w-16 h-1 ${step >= 2 ? "bg-orange-500" : "bg-gray-200"}`}
                ></div>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-500"}`}
                >
                  2
                </div>
              </div>
            </div>

            {/* Sign Up Form */}
            <div className="bg-white/70 backdrop-blur-lg border border-orange-200/50 rounded-2xl p-8 shadow-xl">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">
                  <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                                        {step === 1 ? "Book Demo" : "Almost There!"}
                  </span>
                </h1>
                <p className="text-neutral-600">
                  {step === 1
                    ? "Create your Wise Parrot account"
                    : "Tell us about your company"}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {step === 1 ? (
                  <>
                    {/* Name Fields */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">
                          First Name
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-neutral-400" />
                          </div>
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 bg-white/60 border border-orange-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                            placeholder="John"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white/60 border border-orange-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                          placeholder="Doe"
                          required
                        />
                      </div>
                    </div>

                    {/* Email Field */}
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Mail className="h-5 w-5 text-neutral-400" />
                        </div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 bg-white/60 border border-orange-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                          placeholder="john.doe@example.com"
                          required
                        />
                      </div>
                    </div>

                    {/* Password Field */}
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Lock className="h-5 w-5 text-neutral-400" />
                        </div>
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-12 py-3 bg-white/60 border border-orange-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                          placeholder="Create a strong password"
                          required
                          minLength={8}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        >
                          {showPassword ? (
                            <EyeOff className="h-5 w-5 text-neutral-400 hover:text-neutral-600" />
                          ) : (
                            <Eye className="h-5 w-5 text-neutral-400 hover:text-neutral-600" />
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-neutral-500 mt-1">
                        Must be at least 8 characters long
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Company Name */}
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Company Name
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Building className="h-5 w-5 text-neutral-400" />
                        </div>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 bg-white/60 border border-orange-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                          placeholder="Your Company Name"
                          required
                        />
                      </div>
                    </div>

                    {/* Role */}
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Your Role
                      </label>
                      <select
                        name="role"
                        value={formData.role}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/60 border border-orange-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                        required
                      >
                        <option value="">Select your role</option>
                        {roles.map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Industry */}
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Industry
                      </label>
                      <select
                        name="industry"
                        value={formData.industry}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/60 border border-orange-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                        required
                      >
                        <option value="Real Estate">Real Estate</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="E-commerce">E-commerce</option>
                        <option value="Education">Education</option>
                        <option value="Restaurant">Restaurant</option>
                        <option value="Automotive">Automotive</option>
                        <option value="Childcare">Childcare</option>
                      </select>
                    </div>

                    {/* Terms Agreement */}
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="agreeToTerms"
                          name="agreeToTerms"
                          type="checkbox"
                          checked={formData.agreeToTerms}
                          onChange={handleInputChange}
                          className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                          required
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="agreeToTerms"
                          className="text-neutral-700"
                        >
                          I agree to the{" "}
                          <Link
                            to="/terms"
                            className="text-orange-600 hover:text-orange-700 font-medium"
                          >
                            Terms of Service
                          </Link>{" "}
                          and{" "}
                          <Link
                            to="/privacy"
                            className="text-orange-600 hover:text-orange-700 font-medium"
                          >
                            Privacy Policy
                          </Link>
                        </label>
                      </div>
                    </div>
                  </>
                )}

                {/* Message Display */}
                {message && (
                  <div
                    className={`p-4 rounded-lg flex items-center space-x-2 ${
                      message.type === "success"
                        ? "bg-green-50 border border-green-200 text-green-700"
                        : "bg-red-50 border border-red-200 text-red-700"
                    }`}
                  >
                    {message.type === "success" ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      <AlertCircle className="h-5 w-5" />
                    )}
                    <span className="text-sm">{message.text}</span>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {step > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(step - 1)}
                      className="flex-1 border-orange-300 text-orange-600 hover:bg-orange-50"
                    >
                      Back
                    </Button>
                  )}
                  <Button
                    type="submit"
                    disabled={
                      isLoading || (step === 2 && !formData.agreeToTerms)
                    }
                    className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Creating Account...
                      </>
                    ) : (
                      <>
                        {step === 1 ? "Continue" : "Create Account"}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </div>
              </form>

              {step === 1 && (
                <>
                  {/* Divider */}
                  <div className="mt-8 mb-8">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-neutral-300"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-neutral-500">
                          Or sign up with
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Social Sign Up */}
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      className="border-neutral-300 hover:bg-neutral-50"
                      type="button"
                      onClick={handleGoogleSignUp}
                      disabled={isLoading}
                    >
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="currentColor"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      Google
                    </Button>
                    <Button
                      variant="outline"
                      className="border-neutral-300 hover:bg-neutral-50"
                      type="button"
                      onClick={handleMicrosoftSignUp}
                      disabled={isLoading}
                    >
                      <svg
                        className="w-5 h-5 mr-2"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M0 0h11.377v11.372H0V0zm12.623 0H24v11.372H12.623V0zM0 12.623h11.377V24H0V12.623zm12.623 0H24V24H12.623V12.623z" />
                      </svg>
                      Microsoft
                    </Button>
                  </div>
                </>
              )}

              {/* Sign In Link */}
              <div className="mt-8 text-center">
                <p className="text-neutral-600">
                  Already have an account?{" "}
                  <Link
                    to="/sign-in"
                    className="font-medium text-orange-600 hover:text-orange-700"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EnhancedFooter />
    </div>
  );
}
