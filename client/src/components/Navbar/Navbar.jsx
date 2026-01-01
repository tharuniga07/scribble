import React from "react";
import ProfileInfo from "../Cards/ProfileInfo";
import { useNavigate } from "react-router-dom";
import Searchbar from "../Searchbar/Searchbar";
import { useState } from "react";

const Navbar = ({ userInfo, onSearchNote, handleClearSearch }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const API_VERSION = "/api/v1";
  const onLogout = () => {
    localStorage.clear();
    navigate(`${API_VERSION}/login`);
  };

  const handleSearch = () => {
    if (searchQuery) {
      onSearchNote(searchQuery);
    }
  };

  const onClearSearch = () => {
    setSearchQuery("");
    handleClearSearch();
  };

  return (
    <div className="bg-white flex items-center justify-between px-6 py-2 drop-shadow">
      <h2 className="text-xl font-medium text-black py-2">Notes</h2>

      {userInfo && (
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <Searchbar
            value={searchQuery}
            onChange={({ target }) => {
              setSearchQuery(target.value);
            }}
            handleSearch={handleSearch}
            onClearSearch={onClearSearch}
          />
        </div>
      )}



      <div className="ml-auto">
        {userInfo && <ProfileInfo userInfo={userInfo} onLogout={onLogout} />}
      </div>

    </div>
  );
};
export default Navbar;