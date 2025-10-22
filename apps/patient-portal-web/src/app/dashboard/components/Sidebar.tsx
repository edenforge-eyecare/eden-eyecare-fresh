"use client";

import { 
  LayoutGrid, 
  Calendar, 
  FileText, 
  Smartphone, 
  ShoppingCart, 
  X,
  Activity,
  Pill,
  MessageSquare,
  CreditCard,
  Shield,
  Glasses,
  User,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  LogOut,
  Settings,
  Heart,
  Stethoscope,
  Clipboard,
  Eye,
  FileBarChart,
  ListChecks
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";

interface SubNavItem {
  id: string;
  label: string;
}

interface NavItem {
  id: string;
  label: string;
  icon: string;
  badge?: number;
  subItems?: SubNavItem[];
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const iconMap = {
  "layout-grid": LayoutGrid,
  calendar: Calendar,
  "file-text": FileText,
  activity: Activity,
  pill: Pill,
  "message-square": MessageSquare,
  "credit-card": CreditCard,
  shield: Shield,
  "shopping-cart": ShoppingCart,
  glasses: Glasses,
  smartphone: Smartphone,
  user: User,
  stethoscope: Stethoscope,
  clipboard: Clipboard,
  heart: Heart,
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [collapsed, setCollapsed] = useState(true);
  const [hoverEnabled, setHoverEnabled] = useState(true);
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({
    'medical-records': false
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-expand sidebar when opened on mobile
  useEffect(() => {
    if (isOpen && typeof window !== 'undefined' && window.innerWidth < 1024) {
      setCollapsed(false);
    }
  }, [isOpen]);

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const handleMouseEnter = () => {
    if (hoverEnabled && collapsed) {
      setCollapsed(false);
    }
  };

  const handleMouseLeave = () => {
    if (hoverEnabled && !collapsed) {
      setCollapsed(true);
    }
  };

  const handleToggleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newCollapsedState = !collapsed;
    setCollapsed(newCollapsedState);
    setHoverEnabled(false);
    setTimeout(() => setHoverEnabled(true), 300);
  };

  const navSections: NavSection[] = [
    {
      title: "Overview",
      items: [
        { id: "dashboard", label: "Dashboard", icon: "layout-grid" },
      ]
    },
    {
      title: "Care",
      items: [
        { id: "appointments", label: "Appointments", icon: "calendar" },
        { id: "messages", label: "Messages", icon: "message-square", badge: 3 },
        { id: "prescriptions", label: "Prescriptions", icon: "pill", badge: 2 },
      ]
    },
    {
      title: "Health Information",
      items: [
        { 
          id: "medical-records", 
          label: "Medical Records", 
          icon: "file-text",
          subItems: [
            { id: "vision-tests", label: "Vision Tests" },
            { id: "imaging", label: "Eye Imaging" },
            { id: "visit-summaries", label: "Visit Summaries" },
            { id: "problem-list", label: "Problem List" },
          ]
        },
        { id: "lab-results", label: "Lab Results", icon: "activity", badge: 2 },
        { id: "devices", label: "Linked Devices", icon: "smartphone" },
      ]
    },
    {
      title: "Services",
      items: [
        { id: "pharmacy", label: "Pharmacy", icon: "shopping-cart" },
        { id: "optical-shop", label: "Optical Shop", icon: "glasses" },
      ]
    },
    {
      title: "Account",
      items: [
        { id: "billing", label: "Billing", icon: "credit-card" },
        { id: "insurance", label: "Insurance", icon: "shield" },
        { id: "profile", label: "Profile", icon: "user" },
      ]
    }
  ];

  const handleSignOut = () => {
    document.cookie = 'session_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    router.push('/auth');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        role="navigation"
        aria-label="Main navigation"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        suppressHydrationWarning
        className={`
          fixed lg:sticky top-0 left-0 z-50 h-screen
          bg-white border-r border-gray-200
          flex flex-col transition-all duration-300 ease-in-out
          ${collapsed ? 'w-20' : 'w-72'}
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header with logo and toggle */}
        <div className={`flex-shrink-0 p-4 border-b border-gray-200 ${mounted && collapsed ? 'px-3' : ''}`} suppressHydrationWarning>
          <div className="flex items-center justify-between" suppressHydrationWarning>
            {mounted && !collapsed && (
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-base font-bold text-gray-900 tracking-tight">EyeCare</span>
                  <span className="text-xs text-gray-500 font-medium">Patient Portal</span>
                </div>
              </div>
            )}
            
            {(!mounted || collapsed) && (
              <div className="flex justify-center w-full">
                <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
              </div>
            )}

            {/* Toggle Button - Desktop only (mobile uses full sidebar) */}
            {mounted && (
              <button
                onClick={handleToggleClick}
                className="hidden lg:flex p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {collapsed ? (
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronLeft className="w-4 h-4 text-gray-500" />
                )}
              </button>
            )}

            {/* Mobile close button */}
            {mounted && (
              <button
                onClick={onClose}
                className="lg:hidden p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Close sidebar"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation - Scrollable with hidden scrollbar */}
        <nav className="flex-1 px-3 py-3 overflow-y-auto scrollbar-hide">
          <div className="space-y-1">
            {navSections.map((section) => (
              <div key={section.title}>
                {section.items.map((item) => {
                  const Icon = iconMap[item.icon as keyof typeof iconMap];
                  const isActive = pathname === `/dashboard/${item.id}` || (item.id === 'dashboard' && pathname === '/dashboard');
                  const hasSubItems = item.subItems && item.subItems.length > 0;
                  const isExpanded = expandedItems[item.id];
                  const isSubItemActive = hasSubItems && item.subItems?.some(subItem => 
                    pathname === `/dashboard/${item.id}/${subItem.id}`
                  );

                  return (
                    <div key={item.id}>
                      {/* Main item button */}
                      <button
                        onClick={() => {
                          if (hasSubItems && !collapsed) {
                            toggleExpanded(item.id);
                          } else {
                            const path = item.id === 'dashboard' ? '/dashboard' : `/dashboard/${item.id}`;
                            router.push(path);
                            onClose();
                          }
                        }}
                        className={`
                          w-full flex items-center gap-3 px-3 py-2 rounded-lg
                          transition-all duration-200 group relative
                          ${collapsed ? 'justify-center' : ''}
                          ${isActive || isSubItemActive
                            ? "bg-emerald-50 text-emerald-700 font-medium border-l-2 border-emerald-600"
                            : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                          }
                        `}
                        title={collapsed ? item.label : ''}
                        aria-label={item.label}
                        aria-expanded={hasSubItems ? isExpanded : undefined}
                      >
                        <Icon className={`${collapsed ? 'w-5 h-5' : 'w-5 h-5'} flex-shrink-0 ${isActive || isSubItemActive ? 'text-emerald-600' : 'text-gray-500'}`} />
                        {!collapsed && (
                          <>
                            <span className="text-sm flex-1 text-left">{item.label}</span>
                            {item.badge && !hasSubItems && (
                              <span className="bg-emerald-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                                {item.badge}
                              </span>
                            )}
                            {hasSubItems && (
                              isExpanded ? 
                                <ChevronUp className="w-4 h-4 text-gray-400" /> : 
                                <ChevronDown className="w-4 h-4 text-gray-400" />
                            )}
                          </>
                        )}
                        {collapsed && item.badge && (
                          <span className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                            {item.badge}
                          </span>
                        )}
                      </button>

                      {/* Sub-items (expandable) */}
                      {hasSubItems && !collapsed && isExpanded && (
                        <div className="mt-0.5 ml-6 space-y-0.5 border-l-2 border-gray-200 pl-2">
                          {item.subItems?.map((subItem) => {
                            const isSubActive = pathname === `/dashboard/${item.id}/${subItem.id}`;
                            
                            return (
                              <button
                                key={subItem.id}
                                onClick={() => {
                                  router.push(`/dashboard/${item.id}/${subItem.id}`);
                                  onClose();
                                }}
                                className={`
                                  w-full flex items-center gap-2 px-3 py-1.5 rounded-md
                                  text-sm transition-all duration-200
                                  ${isSubActive
                                    ? "bg-emerald-100 text-emerald-700 font-medium"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                  }
                                `}
                                aria-label={subItem.label}
                              >
                                <span className="text-left flex-1">{subItem.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </nav>

        {/* Bottom section - Settings & Sign Out */}
        <div className={`flex-shrink-0 border-t border-gray-200 p-3 space-y-0.5 ${collapsed ? 'px-2' : ''}`}>
          <button
            onClick={() => router.push('/dashboard/settings')}
            className={`
              w-full flex items-center gap-3 px-3 py-2 rounded-lg
              text-gray-700 hover:bg-gray-50 hover:text-gray-900
              transition-all duration-200
              ${collapsed ? 'justify-center' : ''}
            `}
            title={collapsed ? "Settings" : ''}
            aria-label="Settings"
          >
            <Settings className={`${collapsed ? 'w-5 h-5' : 'w-5 h-5'} text-gray-500`} />
            {!collapsed && <span className="text-sm">Settings</span>}
          </button>
          
          <button
            onClick={handleSignOut}
            className={`
              w-full flex items-center gap-3 px-3 py-2 rounded-lg
              text-red-600 hover:bg-red-50 hover:text-red-700
              transition-all duration-200
              ${collapsed ? 'justify-center' : ''}
            `}
            title={collapsed ? "Sign Out" : ''}
            aria-label="Sign Out"
          >
            <LogOut className={`${collapsed ? 'w-5 h-5' : 'w-5 h-5'}`} />
            {!collapsed && <span className="text-sm font-medium">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Custom CSS for hiding scrollbar */}
      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
}
