"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, User, Eye, EyeOff, LogOut, Calendar, Users, TrendingUp, DollarSign } from "lucide-react";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "flora2026";

// Mock data for admin dashboard
const mockBookings = [
  { id: 1, name: "Priya Sharma", service: "Bridal Makeup", date: "2026-05-20", phone: "+91 98765 43210", status: "Confirmed" },
  { id: 2, name: "Ananya Patel", service: "Party Makeup", date: "2026-05-22", phone: "+91 98765 43211", status: "Pending" },
  { id: 3, name: "Riya Gupta", service: "Hair Styling", date: "2026-05-25", phone: "+91 98765 43212", status: "Confirmed" },
  { id: 4, name: "Sneha Reddy", service: "Skincare", date: "2026-05-28", phone: "+91 98765 43213", status: "Pending" },
];

const stats = [
  { label: "Total Bookings", value: "48", icon: Calendar, color: "#C9A96E" },
  { label: "New Clients", value: "12", icon: Users, color: "#E8D5A3" },
  { label: "Revenue", value: "₹2.4L", icon: DollarSign, color: "#F5E6E0" },
  { label: "Growth", value: "+24%", icon: TrendingUp, color: "#E8C4C4" },
];

function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    setTimeout(() => {
      if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        onLogin();
      } else {
        setError("Invalid credentials. Please try again.");
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-flora-black px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-gold flex items-center justify-center mb-4">
            <span className="font-display text-flora-black font-bold text-2xl">F</span>
          </div>
          <h1 className="font-display text-3xl text-flora-cream">FLORA</h1>
          <p className="text-sm tracking-[0.3em] text-flora-gold uppercase mt-1">Admin Portal</p>
        </div>

        {/* Login Card */}
        <div className="glass-card rounded-2xl p-8">
          <h2 className="font-display text-xl text-flora-cream mb-6 text-center">Sign In</h2>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-elegant text-center"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-elegant text-flora-cream/60 mb-2">Username</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-flora-gold/40" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-flora-black/50 border border-flora-gold/20 rounded-lg text-flora-cream font-elegant focus:outline-none focus:border-flora-gold/50 transition-colors"
                  placeholder="Enter username"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-elegant text-flora-cream/60 mb-2">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-flora-gold/40" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-12 pr-12 py-3 bg-flora-black/50 border border-flora-gold/20 rounded-lg text-flora-cream font-elegant focus:outline-none focus:border-flora-gold/50 transition-colors"
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-flora-gold/40 hover:text-flora-gold transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-luxury text-flora-black font-semibold rounded-lg py-4 disabled:opacity-50"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-flora-black/30 border-t-flora-black rounded-full animate-spin" />
                ) : (
                  "Sign In"
                )}
              </span>
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-flora-cream/30 font-elegant">
              Default: admin / flora2026
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a href="/" className="text-sm text-flora-gold/60 hover:text-flora-gold font-elegant transition-colors">
            ← Back to Website
          </a>
        </div>
      </motion.div>
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="min-h-screen bg-flora-black">
      {/* Header */}
      <header className="border-b border-flora-gold/10 bg-flora-black-soft/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
              <span className="font-display text-flora-black font-bold">F</span>
            </div>
            <div>
              <h1 className="font-display text-lg text-flora-cream">FLORA Admin</h1>
              <p className="text-[10px] tracking-[0.2em] text-flora-gold uppercase">Dashboard</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg glass-card text-flora-cream/60 hover:text-flora-gold hover:border-flora-gold/30 transition-all text-sm font-elegant"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: `${stat.color}15` }}
                >
                  <stat.icon size={24} style={{ color: stat.color }} />
                </div>
              </div>
              <div className="font-display text-3xl text-flora-cream mb-1">{stat.value}</div>
              <div className="text-sm text-flora-cream/50 font-elegant">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Bookings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-2xl overflow-hidden"
        >
          <div className="p-6 border-b border-flora-gold/10">
            <h2 className="font-display text-xl text-flora-cream">Recent Bookings</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-flora-gold/10">
                  <th className="text-left px-6 py-4 text-sm font-elegant text-flora-cream/50 uppercase tracking-wider">Client</th>
                  <th className="text-left px-6 py-4 text-sm font-elegant text-flora-cream/50 uppercase tracking-wider">Service</th>
                  <th className="text-left px-6 py-4 text-sm font-elegant text-flora-cream/50 uppercase tracking-wider">Date</th>
                  <th className="text-left px-6 py-4 text-sm font-elegant text-flora-cream/50 uppercase tracking-wider">Phone</th>
                  <th className="text-left px-6 py-4 text-sm font-elegant text-flora-cream/50 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockBookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-flora-gold/5 hover:bg-flora-gold/5 transition-colors">
                    <td className="px-6 py-4 text-flora-cream font-elegant">{booking.name}</td>
                    <td className="px-6 py-4 text-flora-cream/70 font-elegant">{booking.service}</td>
                    <td className="px-6 py-4 text-flora-cream/70 font-elegant">{booking.date}</td>
                    <td className="px-6 py-4 text-flora-cream/70 font-elegant">{booking.phone}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-elegant tracking-wider ${
                          booking.status === "Confirmed"
                            ? "bg-green-500/10 text-green-400 border border-green-500/20"
                            : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {isLoggedIn ? (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Dashboard onLogout={() => setIsLoggedIn(false)} />
        </motion.div>
      ) : (
        <motion.div
          key="login"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <LoginForm onLogin={() => setIsLoggedIn(true)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
