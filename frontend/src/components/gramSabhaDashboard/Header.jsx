import {
    Bell,
    ChevronDown,
    Filter,
    Globe,
    Menu,
    Search,
    User
} from 'lucide-react';
import { useState } from 'react';

const Header = ({ onMenuClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [language, setLanguage] = useState('en');

  const notifications = [
    { id: 1, title: 'New Claim Submitted', message: 'A new forest rights claim has been submitted in Village A', time: '2 min ago', unread: true },
    { id: 2, title: 'Document Verification', message: 'Documents for Claim #1234 require verification', time: '15 min ago', unread: true },
    { id: 3, title: 'Meeting Scheduled', message: 'Gram Sabha meeting scheduled for tomorrow', time: '1 hour ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  ];

  return (
    <header className="bg-[#044e2b] shadow-lg border-b border-[#d4c5a9]">
      <div className="px-6">
        <div className="flex items-center justify-between h-16">
          {/* Left Section */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onMenuClick}
              className="p-2 rounded-lg bg-[#d4c5a9] text-[#044e2b] hover:bg-[#e8d5b7]"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="hidden lg:block">
              <h1 className="text-xl font-bold text-[#d4c5a9]">
                Gram Sabha Dashboard
              </h1>
            </div>
          </div>

          {/* Center Section - Search */}
          <div className="flex-1 max-w-md mx-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-[#044e2b]" />
              </div>
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-[#d4c5a9] rounded-lg bg-white text-[#044e2b] placeholder-[#044e2b] focus:outline-none focus:ring-2 focus:ring-[#d4c5a9]"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Filters */}
            <button className="p-2 rounded-lg bg-[#d4c5a9] text-[#044e2b] hover:bg-[#e8d5b7]">
              <Filter className="h-4 w-4" />
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="flex items-center space-x-2 p-2 rounded-lg bg-[#d4c5a9] text-[#044e2b] hover:bg-[#e8d5b7]"
            >
              <Globe className="h-4 w-4" />
              <span>{languages.find(lang => lang.code === language)?.flag}</span>
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-lg bg-[#d4c5a9] text-[#044e2b] hover:bg-[#e8d5b7]"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-[#d4c5a9] z-50">
                  <div className="bg-[#044e2b] p-3">
                    <h3 className="text-sm font-bold text-[#d4c5a9]">
                      Notifications
                    </h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className="p-3 border-b border-[#d4c5a9] hover:bg-gray-50"
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            notification.unread ? 'bg-[#044e2b]' : 'bg-gray-400'
                          }`} />
                          <div className="flex-1">
                            <h4 className="text-sm font-semibold text-[#044e2b]">
                              {notification.title}
                            </h4>
                            <p className="text-xs text-gray-600">
                              {notification.message}
                            </p>
                            <p className="text-xs text-[#044e2b] opacity-70">
                              {notification.time}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 p-2 rounded-lg bg-[#d4c5a9] text-[#044e2b] hover:bg-[#e8d5b7]"
              >
                <div className="w-8 h-8 bg-[#044e2b] rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-[#d4c5a9]" />
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-bold text-[#044e2b]">
                    Officer Sharma
                  </p>
                </div>
                <ChevronDown className="h-4 w-4 text-[#044e2b]" />
              </button>

              {/* Profile Menu */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-[#d4c5a9] z-50">
                  <div className="bg-[#044e2b] p-3">
                    <p className="text-sm font-bold text-[#d4c5a9]">
                      Officer Sharma
                    </p>
                  </div>
                  <div className="py-2">
                    <button className="w-full text-left px-4 py-2 text-sm text-[#044e2b] hover:bg-gray-50">
                      Profile Settings
                    </button>
                    <button className="w-full text-left px-4 py-2 text-sm text-[#044e2b] hover:bg-gray-50">
                      Help & Support
                    </button>
                    <div className="border-t border-[#d4c5a9] my-1"></div>
                    <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;