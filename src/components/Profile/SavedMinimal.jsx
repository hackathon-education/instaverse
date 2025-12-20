import React, { useEffect, useState } from "react";
import { API_BASE } from "../../api/http";
import "../../styles/SavedMinimal.css";

function SavedMinimal() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setErr(null);
      try {
        const token =
          localStorage.getItem("accessToken") || localStorage.getItem("token");

        const res = await fetch(`${API_BASE}/api/v1/saved`, {
          headers: {
            Accept: "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          credentials: token ? "omit" : "include",
        });

        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(`${res.status} ${res.statusText} ${text}`);
        }

        const data = await res.json();
        if (!cancelled) setItems(Array.isArray(data) ? data : []);
      } catch (e) {
        if (!cancelled) setErr(e.message || "failed to load");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="saved-page">
        <div className="saved-title">저장됨</div>
        <div className="saved-subtitle">불러오는 중…</div>
        <div className="saved-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="saved-card skeleton">
              <div className="saved-thumb shimmer" />
              <div className="saved-meta">
                <div className="saved-line shimmer" />
                <div className="saved-line short shimmer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (err) {
    return (
      <div className="saved-page">
        <div className="saved-title">저장됨</div>
        <div className="saved-error">불러오기 실패: {err}</div>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="saved-page">
        <div className="saved-title">저장됨</div>
        <div className="saved-empty">
          <div className="saved-empty-icon">🔖</div>
          <div className="saved-empty-text">저장한 게시물이 없습니다.</div>
          <div className="saved-empty-sub">
            마음에 드는 게시물을 저장하면 여기에 모아볼 수 있어요.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="saved-page">
      <div className="saved-title">저장됨</div>
      <div className="saved-subtitle">{items.length}개</div>

      <div className="saved-grid">
        {items.map((it) => {
          const username = it.userId || "unknown";
          const avatarUrl = `/avatars/${username}.png`;

          return (
            <div key={it.id} className="saved-card">
              {/* 썸네일 자리 (나중에 이미지 넣을 자리) */}
              <div className="saved-thumb placeholder">
                <div className="saved-thumb-badge">Saved</div>
              </div>

              <div className="saved-info">
                <div className="saved-header">
                  <img
                    className="saved-avatar"
                    src={avatarUrl}
                    alt={username}
                    onError={(e) => {
                      e.currentTarget.onerror = null; // 무한 루프 방지
                      e.currentTarget.src = "/profilepic.png";
                    }}
                  />
                  <div className="saved-user">
                    <div className="saved-username">{username}</div>
                    <div className="saved-date">
                      {it.createdAt ? new Date(it.createdAt).toLocaleString() : "-"}
                    </div>
                  </div>
                </div>

                <div className="saved-foot">
                  <span className="saved-pill">post #{it.postId}</span>
                  <span className="saved-id">id: {it.id}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SavedMinimal;
