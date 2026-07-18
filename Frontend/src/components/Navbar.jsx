import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { IconBell, IconUser, IconBuilding, IconLogout, IconCrown, IconSettings, IconBookmark, IconBriefcase, IconSun, IconMoon, IconFileText, IconFlame, IconMessageCircle, IconSword, IconCalendar } from "@tabler/icons-react";
import { usePremium } from "@/context/PremiumContext";
import { useTheme } from "@/context/ThemeContext";
import { io } from "socket.io-client";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const { isPremium, userRole: contextUserRole, changeUserRole } = usePremium();
  const { theme, setTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef(null);
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (storedToken && storedUser) {
      setIsLoggedIn(true);
      try {
        const userObj = JSON.parse(storedUser);
        setCurrentUser(userObj);
      } catch (e) {
        console.error("Failed to parse stored user:", e);
        setIsLoggedIn(false);
      }
    } else {
      setIsLoggedIn(false);
      setCurrentUser(null);
    }
  }, [location.pathname]);

  // Use the actual user role if logged in, otherwise fallback to context/mock
  const userType = currentUser?.role || contextUserRole || "user";

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setCurrentUser(null);
    setShowProfileMenu(false);
    navigate("/login");
  };

  // Real Notifications State
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!currentUser) return;

    // Fetch initial DB notifications
    const fetchNotifs = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/notifications/${currentUser.id}?type=${userType}`);
        if (res.ok) {
          const data = await res.json();
          setNotifications(data);
        }
      } catch (err) {
        console.error("Error fetching notifications:", err);
      }
    };
    fetchNotifs();

    // Setup Socket.io
    const socket = io("http://localhost:4000");
    socket.emit("join_room", currentUser.id);

    // Listen for live pushes
    socket.on("receive_notification", (newNotif) => {
      setNotifications((prev) => [newNotif, ...prev]);
    });

    return () => {
      socket.disconnect();
    };
  }, [currentUser, userType]);

  const markAllAsRead = async () => {
    if (!currentUser) return;
    try {
      await fetch("http://localhost:4000/api/notifications/read-all", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: currentUser.id, type: userType })
      });
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch (error) {
      console.error("Failed to mark read:", error);
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="bg-white border-b border-[#AEB4C1]/30 relative z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <div className="text-xl font-bold text-[#1A75E8] cursor-pointer">
            FreCom
          </div>
        </Link>
        {/* Navigation */}
        <nav className="hidden md:flex gap-8 text-sm text-[#0F1137]">
          <Link to="/" className="hover:text-[#1A75E8] transition cursor-pointer">Home</Link>
          <Link to="/remote-jobs" className="hover:text-[#1A75E8] transition cursor-pointer">Remote Jobs</Link>
          <Link to="/companies" className="hover:text-[#1A75E8] transition cursor-pointer">Companies</Link>
          <Link to="/community" className="hover:text-[#1A75E8] transition cursor-pointer">Community</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">

          {/* 🛠️ DEV TOOLS TOGGLE (For Demo) */}
          {/* <div className="hidden lg:flex items-center gap-2 mr-4 px-3 py-1 bg-gray-100 rounded text-xs">
            <button onClick={() => setIsLoggedIn(!isLoggedIn)} className="font-bold hover:text-blue-600">
              {isLoggedIn ? "Log Out" : "Log In"}
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={() => changeUserRole(userType === "user" ? "company" : "user")}
              className="font-bold hover:text-blue-600 uppercase"
              disabled={!isLoggedIn}
            >
              {userType} View
            </button>
          </div> */}

          {!isLoggedIn ? (
            <>
              {/* <Link to="/login">
                <button className="text-sm text-[#0F1137] hover:text-[#1A75E8] transition">
                  Login
                </button>
              </Link> */}
              <Link to="/login">
                <button className="px-4 py-2 border border-[#AEB4C1] text-[#0F1137] rounded text-sm hover:border-[#1A75E8] transition">
                  Login
                </button>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-4">

              {/* UPGRADE LINK */}
              {!isPremium && (
                <Link to="/pricing">
                  <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-200 to-yellow-400 text-yellow-900 text-xs font-bold rounded-full hover:shadow-md transition transform hover:-translate-y-0.5">
                    <IconCrown size={14} />
                    Go Premium
                  </button>
                </Link>
              )}

              {/* PREMIUM BADGE */}
              {isPremium && (
                <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 bg-black text-[#FFD700] rounded-full text-[10px] font-bold tracking-wide border border-[#FFD700]/30 shadow-sm">
                  <IconCrown size={12} fill="#FFD700" /> PRO
                </div>
              )}

              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
                title="Toggle Theme"
              >
                {theme === 'dark' ? <IconSun size={22} /> : <IconMoon size={22} />}
              </button>

              {/* NOTIFICATION BELL */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative transition-colors"
                >
                  <IconBell size={22} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                  )}
                </button>

                {/* NOTIFICATION DROPDOWN */}
                {showNotifications && (
                  <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="p-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                      <h3 className="font-semibold text-gray-900 text-sm">
                        {userType === "user" ? "Job Alerts" : "Applicant Alerts"}
                      </h3>
                      <button onClick={markAllAsRead} className="text-xs text-[#1A75E8] font-medium hover:underline">Mark all as read</button>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((notif) => (
                          <div key={notif.id} className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${!notif.isRead ? "bg-blue-50/20" : ""}`}>
                            <div className="flex gap-3">
                              <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${!notif.isRead ? "bg-[#1A75E8]" : "bg-transparent"}`}></div>
                              <div>
                                <p className="text-sm text-gray-800 leading-snug mb-1">{notif.message}</p>
                                <span className="text-xs text-gray-400 font-medium">{new Date(notif.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center text-gray-500 text-sm">
                          No notifications
                        </div>
                      )}
                    </div>
                    <div className="p-3 border-t border-gray-50 bg-gray-50/50 text-center">
                      <button className="text-xs text-gray-500 font-medium hover:text-gray-900">View All Notifications</button>
                    </div>
                  </div>
                )}
              </div>

              {/* PROFILE DROPDOWN */}
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors shadow-sm"
                  title="My Profile"
                >
                  <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-gray-600 shadow-sm border border-gray-100">
                    {userType === "user" ? <IconUser size={16} /> : <IconBuilding size={16} />}
                  </div>
                  <span className="text-sm font-semibold text-gray-700 max-w-[100px] truncate">
                    {currentUser?.name || "Profile"}
                  </span>
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="p-4 border-b border-gray-50 bg-gray-50/50">
                      <p className="text-sm font-bold text-gray-900">
                        {currentUser?.name || "User"}
                      </p>
                      <p className="text-xs text-gray-500 truncate capitalize">
                        {userType}
                      </p>
                    </div>
                    <div className="py-2">
                      <Link
                        to={userType === "company" ? "/company/view" : "/profile/view"}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                        onClick={() => setShowProfileMenu(false)}
                      >
                        {userType === "company" ? <IconBuilding size={16} /> : <IconUser size={16} />}
                        View Profile
                      </Link>

                      {userType === "user" && (
                        <>
                          <Link
                            to="/user/applications"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                            onClick={() => setShowProfileMenu(false)}
                          >
                            <IconBriefcase size={16} />
                            My Applications
                          </Link>
                          <Link
                            to="/user-messages"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                            onClick={() => setShowProfileMenu(false)}
                          >
                            <IconMessageCircle size={16} />
                            Messages
                          </Link>
                          <Link
                            to="/user/saved-jobs"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                            onClick={() => setShowProfileMenu(false)}
                          >
                            <IconBookmark size={16} />
                            Saved Jobs
                          </Link>
                          {/* <Link
                            to="/user/resume-builder"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-purple-600 hover:bg-purple-50 hover:text-purple-700 transition-colors"
                            onClick={() => setShowProfileMenu(false)}
                          >
                            <IconFileText size={16} />
                            AI Resume Builder
                          </Link> */}
                          {/* <Link
                            to="/user/daily-challenge"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-orange-600 hover:bg-orange-50 hover:text-orange-700 transition-colors"
                            onClick={() => setShowProfileMenu(false)}
                          >
                            <IconFlame size={16} />
                            Daily Challenge 🔥
                          </Link> */}
                          {/* <Link
                            to="/user/peer-review"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                            onClick={() => setShowProfileMenu(false)}
                          >
                            <IconMessageCircle size={16} />
                            Peer Review 🤝
                          </Link> */}
                          {/* <Link
                            to="/user/blind-battles"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                            onClick={() => setShowProfileMenu(false)}
                          >
                            <IconSword size={16} />
                            Blind Battles ⚔️
                          </Link> */}
                        </>
                      )}

                      {userType === "company" && (
                        <>

                          <Link
                            to="/messages"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                            onClick={() => setShowProfileMenu(false)}
                          >
                            <IconMessageCircle size={16} />
                            Messages
                          </Link>

                          {/* <Link
                            to="/company/post-battle"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                            onClick={() => setShowProfileMenu(false)}
                          >
                            <IconSword size={16} />
                            Post Battle ⚔️
                          </Link> */}
                        </>
                      )}


                    </div>
                    <div className="border-t border-gray-50 py-2">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                      >
                        <IconLogout size={16} />
                        Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>

            </div>
          )}

        </div>

      </div>
    </header>
  )
}
