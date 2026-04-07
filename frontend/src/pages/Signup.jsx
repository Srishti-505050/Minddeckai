import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, User, Loader2, CheckCircle2 } from "lucide-react";
import api from "../services/axios";
import logo from "../assets/logo.png";

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [strength, setStrength] = useState(0);

  // Validate form
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Password strength calculator
  useEffect(() => {
    const calcStrength = (pass) => {
      let score = 0;
      if (!pass) return setStrength(0);
      if (pass.length > 5) score += 1;
      if (pass.length > 8) score += 1;
      if (/[A-Z]/.test(pass)) score += 1;
      if (/[0-9]/.test(pass)) score += 1;
      if (/[^A-Za-z0-9]/.test(pass)) score += 1;
      setStrength(Math.min(score, 4));
    };
    calcStrength(formData.password);
  }, [formData.password]);

  const getStrengthColor = () => {
    if (strength === 0) return "bg-gray-200";
    if (strength === 1) return "bg-red-400";
    if (strength === 2) return "bg-orange-400";
    if (strength === 3) return "bg-yellow-400";
    return "bg-green-500";
  };
  
  const getStrengthLabel = () => {
    if (strength === 0) return "";
    if (strength === 1) return "Weak";
    if (strength === 2) return "Fair";
    if (strength === 3) return "Good";
    return "Strong";
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (errors[e.target.id]) {
      setErrors({ ...errors, [e.target.id]: null });
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;
    
    setLoading(true);
    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      };
      console.log("========== SIGNUP REQUEST ==========");
      console.log("Sending payload:", { name: payload.name, email: payload.email, password: "***" });

      const res = await api.post("/auth/register", payload);
      
      console.log("✅ Signup Successful! Response:", res.data);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error("❌ Signup API Error:", err);
      if (err.response) {
        console.error("Error data:", err.response.data);
        console.error("Error status:", err.response.status);
      } else if (err.request) {
        console.error("No response received. Check backend server and CORS.");
      }
      setServerError(err.response?.data?.message || err.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gray-50 overflow-hidden font-sans py-10">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-blue-400/20 blur-[120px]" />
        <div className="absolute top-[20%] -left-[10%] w-[40%] h-[60%] rounded-full bg-purple-400/20 blur-[120px]" />
        <div className="absolute -bottom-[20%] right-[20%] w-[60%] h-[50%] rounded-full bg-cyan-400/20 blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[460px] p-8 mx-4 bg-white/70 backdrop-blur-xl rounded-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-white/50"
      >
        <div className="text-center mb-8">
          <motion.div 
            initial={{ y: -20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.1 }}
            className="inline-block p-3 rounded-2xl bg-white shadow-sm border border-gray-100 mb-4 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img src={logo} alt="Logo" className="w-10 h-10 object-contain" />
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Create an account</h2>
          <p className="text-sm text-gray-500 mt-2">Start your journey with MindDeckAI</p>
        </div>

        <AnimatePresence>
          {serverError && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-6 overflow-hidden"
            >
              <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm text-center font-medium">
                {serverError}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSignup} className="space-y-5">
          {/* Name Field */}
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <User className="w-5 h-5" />
              </div>
              <input
                type="text"
                id="name"
                className={`peer w-full pl-11 pr-4 py-3.5 bg-white/50 border ${errors.name ? 'border-red-300 ring-4 ring-red-50' : 'border-gray-200 hover:border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10'} rounded-xl text-sm text-gray-900 transition-all outline-none`}
                placeholder=" "
                value={formData.name}
                onChange={handleChange}
              />
              <label 
                htmlFor="name" 
                className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-placeholder-shown:bg-transparent peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-9"
              >
                Full Name
              </label>
            </div>
            {errors.name && <p className="mt-1.5 text-xs text-red-500 pl-1">{errors.name}</p>}
          </div>

          {/* Email Field */}
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="email"
                id="email"
                className={`peer w-full pl-11 pr-4 py-3.5 bg-white/50 border ${errors.email ? 'border-red-300 ring-4 ring-red-50' : 'border-gray-200 hover:border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10'} rounded-xl text-sm text-gray-900 transition-all outline-none`}
                placeholder=" "
                value={formData.email}
                onChange={handleChange}
              />
              <label 
                htmlFor="email" 
                className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-placeholder-shown:bg-transparent peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-9"
              >
                Email address
              </label>
            </div>
            {errors.email && <p className="mt-1.5 text-xs text-red-500 pl-1">{errors.email}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Password Field */}
            <div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  className={`peer w-full pl-11 pr-10 py-3.5 bg-white/50 border ${errors.password ? 'border-red-300 ring-4 ring-red-50' : 'border-gray-200 hover:border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10'} rounded-xl text-sm text-gray-900 transition-all outline-none`}
                  placeholder=" "
                  value={formData.password}
                  onChange={handleChange}
                />
                <label 
                  htmlFor="password" 
                  className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-placeholder-shown:bg-transparent peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-9"
                >
                  Password
                </label>
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-xs text-red-500 pl-1">{errors.password}</p>}
            </div>

            {/* Confirm Password Field */}
            <div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  className={`peer w-full pl-11 pr-10 py-3.5 bg-white/50 border ${errors.confirmPassword ? 'border-red-300 ring-4 ring-red-50' : 'border-gray-200 hover:border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10'} rounded-xl text-sm text-gray-900 transition-all outline-none`}
                  placeholder=" "
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                <label 
                  htmlFor="confirmPassword" 
                  className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-placeholder-shown:bg-transparent peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-9 whitespace-nowrap"
                >
                  Confirm Password
                </label>
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1.5 text-xs text-red-500 pl-1">{errors.confirmPassword}</p>}
            </div>
          </div>

          {/* Password Strength Indicator */}
          {formData.password.length > 0 && (
            <div className="mt-2 pl-1 pr-1">
              <div className="flex gap-1.5 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full flex-1 transition-colors duration-500 ${strength > 0 ? getStrengthColor() : "bg-transparent"}`}></div>
                <div className={`h-full flex-1 transition-colors duration-500 ${strength > 1 ? getStrengthColor() : "bg-transparent"}`}></div>
                <div className={`h-full flex-1 transition-colors duration-500 ${strength > 2 ? getStrengthColor() : "bg-transparent"}`}></div>
                <div className={`h-full flex-1 transition-colors duration-500 ${strength > 3 ? getStrengthColor() : "bg-transparent"}`}></div>
              </div>
              <p className={`text-[11px] mt-1.5 font-medium text-right ${strength < 2 ? 'text-red-500' : strength < 4 ? 'text-yellow-600' : 'text-green-600'}`}>
                {getStrengthLabel()} password
              </p>
            </div>
          )}

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 px-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-sm font-medium transition-colors shadow-lg shadow-gray-900/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Creating account...
              </>
            ) : (
              "Sign up"
            )}
          </motion.button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <span 
            onClick={() => navigate("/signin")}
            className="font-semibold text-blue-600 hover:text-blue-700 cursor-pointer transition-colors"
          >
            Log in
          </span>
        </p>
      </motion.div>
    </div>
  );
}
