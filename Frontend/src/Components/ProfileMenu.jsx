import React, { useState } from 'react';
import './ProfileMenu.css';
import { Bell, UserCircle } from 'lucide-react';

const ProfileMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="profile-menu-container">
      {/* Notification icon */}
      <button className="icon-button">
        <Bell size={24} />
      </button>

      {/* Profile icon */}
      <div className="profile-wrapper">
        <button className="profile-icon" onClick={() => setOpen(!open)}>
          <UserCircle size={32} />
        </button>

        {open && (
          <div className="dropdown">
            <div className="profile-image">
              <UserCircle size={40} />
            </div>
            <div className="settings-label">settings</div>
            <button className="logout-button">Logout</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileMenu;
