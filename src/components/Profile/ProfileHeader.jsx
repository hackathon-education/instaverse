import React from "react";
import "../../styles/ProfileHeader.css";

function ProfileHeader() {
  return (
    <div className="profile-header">
      <div className="profile-avatar-wrap">
        <img src="/profilepic.png" alt="Frontend" className="profile-avatar" />
      </div>

      <div className="profile-info">
        <div className="profile-row">
          <span className="profile-username">프론트엔드 개발자</span>
          <button className="edit-profile-btn">Edit Profile</button>
        </div>

        <div className="profile-stats">
          <span><b>4</b> Posts</span>
          <span><b>14977</b> Followers</span>
          <span><b>22</b> Following</span>
        </div>

        <div className="profile-bio">
          <span>로그인&회원가입 기능 구현과 게시물 저장 기능 구현</span>
        </div>
      </div>
    </div>
  );
}

export default ProfileHeader;
