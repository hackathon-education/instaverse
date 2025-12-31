import React, { useState } from "react";
import ProfileHeader from "../Profile/ProfileHeader";
import ProfileTab from "../Profile/ProfileTab";
import ProfilePosts from "../Profile/ProfilePosts";
import "../../styles/ProfilePage.css";

function ProfilePage() {
  const [tab, setTab] = useState("posts");

  return (
    <div className="profile-page">
      {/* 상단 프로필 헤더 */}
      <div className="profile-header-section">
        <ProfileHeader />
      </div>

      {/* 탭 + 탭 콘텐츠 */}
      <div className="profile-content-section">
        <ProfileTab current={tab} onChange={setTab} />

        <div className="profile-tab-panel" style={{ marginTop: 16 }}>
          {tab === "posts" && <ProfilePosts />}
          {/* Saved 탭/콘텐츠 제거 */}
          {tab === "likes" && <div>Likes 탭 콘텐츠</div>}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
