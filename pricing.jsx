import { useState } from "react";

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{flexShrink:0}}>
    <circle cx="9" cy="9" r="9" fill="#22c55e" fillOpacity="0.2"/>
    <path d="M5 9l3 3 5-5" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const XIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{flexShrink:0}}>
    <circle cx="9" cy="9" r="9" fill="rgba(255,255,255,0.04)"/>
    <path d="M6 6l6 6M12 6l-6 6" stroke="#334155" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const fmt = (n) => n === 0 ? "Miễn phí" : new Intl.NumberFormat("vi-VN").format(n) + "đ";

export default function App() {
  const [tab, setTab] = useState("koc");
  const [yearly, setYearly] = useState(false);

  const kocPlans = [
    {
      name: "Free", price: 0, yearlyPrice: 0,
      tagline: "Xây dựng profile, kết nối tự do",
      accent: "#64748b", highlight: false,
      features: [
        { label: "Profile công khai + URL cá nhân", v: true },
        { label: "Media Kit tự động", v: true },
        { label: "Hiển thị trong search", v: true },
        { label: "Nhận review từ brand", v: true },
        { label: "Nhắn tin với brand đã book", v: true },
        { label: "Verify miễn phí trong 48h", v: true },
        { label: "Số Gig active", v: "1 gig" },
        { label: "Read receipt tin nhắn", v: false },
        { label: "Cold InMail từ brand", v: false },
        { label: "Xem ai đã xem profile", v: false },
        { label: "Analytics portfolio", v: false },
        { label: "Ưu tiên trong matching", v: false },
        { label: "Badge & Verify nhanh 4h", v: false },
      ]
    },
    {
      name: "Creator", price: 49000, yearlyPrice: 39000,
      tagline: "Nano KOC bắt đầu nghiêm túc",
      accent: "#3b82f6", highlight: true, popular: true,
      features: [
        { label: "Profile công khai + URL cá nhân", v: true },
        { label: "Media Kit tự động", v: true },
        { label: "Hiển thị trong search", v: true },
        { label: "Nhận review từ brand", v: true },
        { label: "Nhắn tin với brand đã book", v: true },
        { label: "Verify miễn phí trong 48h", v: true },
        { label: "Số Gig active", v: "5 gigs" },
        { label: "Read receipt tin nhắn", v: true },
        { label: "Cold InMail từ brand", v: true },
        { label: "Xem ai đã xem profile", v: "7 ngày gần đây" },
        { label: "Analytics portfolio", v: "Basic" },
        { label: "Ưu tiên trong matching", v: true },
        { label: "Badge Creator + Verify nhanh 4h", v: false },
      ]
    },
    {
      name: "Pro", price: 149000, yearlyPrice: 119000,
      tagline: "Micro KOC chuyên nghiệp",
      accent: "#a855f7", highlight: false,
      features: [
        { label: "Profile công khai + URL cá nhân", v: true },
        { label: "Media Kit tự động", v: true },
        { label: "Hiển thị trong search", v: true },
        { label: "Nhận review từ brand", v: true },
        { label: "Nhắn tin với brand đã book", v: true },
        { label: "Verify miễn phí trong 48h", v: true },
        { label: "Số Gig active", v: "Không giới hạn" },
        { label: "Read receipt tin nhắn", v: true },
        { label: "Cold InMail từ brand", v: true },
        { label: "Xem ai đã xem profile", v: "30 ngày + chi tiết" },
        { label: "Analytics portfolio", v: "Full — view trend, conversion" },
        { label: "Ưu tiên trong matching", v: "Top matching" },
        { label: "Badge Verified Pro + Verify nhanh 4h", v: true },
      ]
    },
  ];

  const brandPlans = [
    {
      name: "Free", price: 0, yearlyPrice: 0,
      tagline: "Khám phá và tìm KOC",
      accent: "#64748b", highlight: false,
      features: [
        { label: "Browse KOC không giới hạn", v: true },
        { label: "Xem stats cơ bản KOC", v: true },
        { label: "Lấy contact Zalo KOC", v: true },
        { label: "Nhắn tin KOC đã apply job", v: true },
        { label: "Đăng Job tuyển KOC", v: "1 job/tháng" },
        { label: "Read receipt tin nhắn", v: false },
        { label: "Cold InMail nhắn bất kỳ KOC", v: false },
        { label: "Xem full stats + demographic", v: false },
        { label: "CRM Kanban quản lý campaign", v: false },
        { label: "TikTok link auto-tracking", v: false },
        { label: "Saved search + alert KOC mới", v: false },
        { label: "Analytics dashboard", v: false },
        { label: "Badge Verified Brand", v: false },
      ]
    },
    {
      name: "Starter", price: 199000, yearlyPrice: 159000,
      tagline: "SME nhỏ, shop online",
      accent: "#10b981", highlight: false,
      features: [
        { label: "Browse KOC không giới hạn", v: true },
        { label: "Xem stats cơ bản KOC", v: true },
        { label: "Lấy contact Zalo KOC", v: true },
        { label: "Nhắn tin KOC đã apply job", v: true },
        { label: "Đăng Job tuyển KOC", v: "5 jobs/tháng" },
        { label: "Read receipt tin nhắn", v: true },
        { label: "Cold InMail nhắn bất kỳ KOC", v: "10/tháng" },
        { label: "Xem full stats + demographic", v: true },
        { label: "CRM Kanban quản lý campaign", v: false },
        { label: "TikTok link auto-tracking", v: false },
        { label: "Saved search + alert KOC mới", v: false },
        { label: "Analytics dashboard", v: false },
        { label: "Badge Verified Brand", v: false },
      ]
    },
    {
      name: "Growth", price: 499000, yearlyPrice: 399000,
      tagline: "Brand đang scale campaign",
      accent: "#3b82f6", highlight: true, popular: true,
      features: [
        { label: "Browse KOC không giới hạn", v: true },
        { label: "Xem stats cơ bản KOC", v: true },
        { label: "Lấy contact Zalo KOC", v: true },
        { label: "Nhắn tin KOC đã apply job", v: true },
        { label: "Đăng Job tuyển KOC", v: "Không giới hạn" },
        { label: "Read receipt tin nhắn", v: true },
        { label: "Cold InMail nhắn bất kỳ KOC", v: "30/tháng" },
        { label: "Xem full stats + demographic", v: true },
        { label: "CRM Kanban quản lý campaign", v: true },
        { label: "TikTok link auto-tracking", v: true },
        { label: "Saved search + alert KOC mới", v: true },
        { label: "Analytics dashboard", v: "Basic" },
        { label: "Badge Verified Brand", v: true },
      ]
    },
    {
      name: "Pro", price: 999000, yearlyPrice: 799000,
      tagline: "Marketing team chuyên nghiệp",
      accent: "#a855f7", highlight: false,
      features: [
        { label: "Browse KOC không giới hạn", v: true },
        { label: "Xem stats cơ bản KOC", v: true },
        { label: "Lấy contact Zalo KOC", v: true },
        { label: "Nhắn tin KOC đã apply job", v: true },
        { label: "Đăng Job tuyển KOC", v: "Không giới hạn" },
        { label: "Read receipt tin nhắn", v: true },
        { label: "Cold InMail nhắn bất kỳ KOC", v: "Không giới hạn" },
        { label: "Xem full stats + demographic", v: true },
        { label: "CRM Kanban quản lý campaign", v: true },
        { label: "TikTok link auto-tracking", v: true },
        { label: "Saved search + alert KOC mới", v: true },
        { label: "Analytics dashboard", v: "Full + export PDF" },
        { label: "Badge Verified Brand + tick vàng", v: true },
      ]
    },
  ];

  const plans = tab === "koc" ? kocPlans : brandPlans;

  return (
    <div style={{ minHeight: "100vh", background: "#060912", fontFamily: "'DM Sans', sans-serif", color: "#f1f5f9" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { cursor: pointer; font-family: inherit; }
        button:hover { opacity: 0.88; }
      `}</style>

      {/* HERO */}
      <div style={{ position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse 900px 500px at 50% -80px, rgba(99,102,241,0.2) 0%, transparent 70%)",
        }}/>
        <div style={{ maxWidth: 740, margin: "0 auto", padding: "72px 24px 56px", textAlign: "center" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(99,102,241,0.12)", border: "1px solid rgba(129,140,248,0.35)",
            borderRadius: 99, padding: "5px 16px", marginBottom: 28,
          }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#818cf8", display: "inline-block", boxShadow: "0 0 8px #818cf8" }}/>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#c7d2fe", letterSpacing: "0.07em" }}>KOCVN — KOC MARKETPLACE VIETNAM</span>
          </div>

          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800, lineHeight: 1.1,
            fontSize: "clamp(28px, 5vw, 50px)", color: "#f8fafc", marginBottom: 18,
          }}>
            Kết nối KOC & Doanh nghiệp<br/>
            <span style={{ background: "linear-gradient(90deg, #a5b4fc, #e879f9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              tại Việt Nam
            </span>
          </h1>

          <p style={{ fontSize: 16, color: "#94a3b8", lineHeight: 1.8, maxWidth: 500, margin: "0 auto 36px" }}>
            Marketplace tự phục vụ cho Nano/Micro KOC và SME — kết nối tự do, portfolio thật từ deal thật, giao dịch có bảo vệ khi cần.
          </p>

          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 36 }}>
            {[
              { icon: "🔗", label: "Kết nối tự do", sub: "Không cần trả phí để gặp nhau" },
              { icon: "📈", label: "Trend Score thật", sub: "Portfolio xây từ deal có xác minh" },
              { icon: "🛡️", label: "Escrow tuỳ chọn", sub: "10%/deal khi muốn bảo vệ" },
            ].map(p => (
              <div key={p.label} style={{
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
                borderRadius: 14, padding: "14px 18px", textAlign: "left", flex: "1 1 155px", maxWidth: 210,
              }}>
                <div style={{ fontSize: 20, marginBottom: 5 }}>{p.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 2 }}>{p.label}</div>
                <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.5 }}>{p.sub}</div>
              </div>
            ))}
          </div>

          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.22)",
            borderRadius: 10, padding: "9px 16px", fontSize: 13, color: "#fde68a",
          }}>
            <span>⚡</span>
            <span><b>Escrow</b> là tuỳ chọn — tự kết nối ngoài nền tảng hoàn toàn được, tự chịu rủi ro.</span>
          </div>
        </div>
      </div>

      {/* PRICING */}
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 20px 80px" }}>

        {/* Controls */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14, marginBottom: 32 }}>
          <div style={{ display: "flex", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: 4 }}>
            {[{ key: "koc", label: "👤 Dành cho KOC" }, { key: "brand", label: "🏢 Dành cho Brand" }].map(t => (
              <button key={t.key} onClick={() => setTab(t.key)} style={{
                padding: "9px 22px", borderRadius: 9, border: "none", fontSize: 14, fontWeight: 600, transition: "all 0.18s",
                background: tab === t.key ? "#6366f1" : "transparent",
                color: tab === t.key ? "#fff" : "#64748b",
              }}>{t.label}</button>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 13, color: yearly ? "#475569" : "#cbd5e1" }}>Theo tháng</span>
            <div onClick={() => setYearly(y => !y)} style={{
              width: 42, height: 23, borderRadius: 12, background: yearly ? "#6366f1" : "#1e293b",
              position: "relative", transition: "background 0.2s", cursor: "pointer",
              border: "1px solid rgba(255,255,255,0.1)",
            }}>
              <div style={{
                width: 17, height: 17, borderRadius: "50%", background: "#fff",
                position: "absolute", top: 2, left: yearly ? 21 : 3, transition: "left 0.2s",
              }}/>
            </div>
            <span style={{ fontSize: 13, color: yearly ? "#a5b4fc" : "#475569" }}>Theo năm</span>
            {yearly && <span style={{ fontSize: 11, fontWeight: 700, color: "#4ade80", background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.25)", borderRadius: 99, padding: "2px 8px" }}>–20%</span>}
          </div>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${plans.length}, 1fr)`, gap: 14, alignItems: "start" }}>
          {plans.map(plan => {
            const price = yearly ? plan.yearlyPrice : plan.price;
            const isFree = price === 0;
            return (
              <div key={plan.name} style={{
                background: plan.highlight ? "rgba(99,102,241,0.1)" : "rgba(255,255,255,0.03)",
                border: `1.5px solid ${plan.highlight ? "rgba(99,102,241,0.45)" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 20, padding: "26px 20px", position: "relative",
              }}>
                {plan.popular && (
                  <div style={{
                    position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)",
                    background: "#6366f1", color: "#fff", fontSize: 11, fontWeight: 700,
                    letterSpacing: "0.06em", padding: "3px 14px", borderRadius: 99, whiteSpace: "nowrap",
                  }}>PHỔ BIẾN NHẤT</div>
                )}

                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: "#f8fafc", marginBottom: 4 }}>{plan.name}</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginBottom: 16, minHeight: 30 }}>{plan.tagline}</div>
                  <div>
                    {isFree ? (
                      <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: "#94a3b8" }}>Miễn phí</span>
                    ) : (
                      <>
                        <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800, color: "#f8fafc" }}>{fmt(price)}</span>
                        <span style={{ fontSize: 13, color: "#64748b" }}>/tháng</span>
                      </>
                    )}
                  </div>
                  {yearly && !isFree && <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>= {fmt(price * 12)}/năm</div>}
                </div>

                <button style={{
                  width: "100%", padding: "11px 0", borderRadius: 10, border: "none",
                  fontSize: 14, fontWeight: 600, marginBottom: 20, transition: "opacity 0.15s",
                  background: isFree ? "rgba(255,255,255,0.07)" : plan.highlight ? "#6366f1" : plan.accent,
                  color: isFree ? "#94a3b8" : "#fff",
                }}>
                  {isFree ? "Bắt đầu miễn phí" : `Chọn ${plan.name}`}
                </button>

                <div style={{ height: 1, background: "rgba(255,255,255,0.07)", marginBottom: 18 }}/>

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {plan.features.map((f, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      {f.v === false ? <XIcon /> : <Check />}
                      <div style={{ fontSize: 13, lineHeight: 1.5 }}>
                        <span style={{ color: f.v === false ? "#334155" : "#e2e8f0" }}>{f.label}</span>
                        {f.v !== true && f.v !== false && (
                          <span style={{ color: "#94a3b8", fontStyle: "italic" }}> — {f.v}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Escrow */}
        <div style={{
          marginTop: 24, background: "rgba(251,191,36,0.06)",
          border: "1px solid rgba(251,191,36,0.2)", borderRadius: 16, padding: "20px 24px",
          display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap",
        }}>
          <span style={{ fontSize: 26, flexShrink: 0 }}>🛡️</span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#fde68a", marginBottom: 6 }}>
              Escrow — Bảo vệ giao dịch (Tuỳ chọn · 10–12%/deal)
            </div>
            <div style={{ fontSize: 13, color: "#b45309", lineHeight: 1.7, maxWidth: 640 }}>
              <span style={{ color: "#fcd34d" }}>Khi dùng:</span>{" "}
              <span style={{ color: "#fbbf24" }}>Brand thanh toán vào escrow qua SePay — tiền chỉ giải ngân cho KOC sau khi brand approve. Tiền không nằm trong tài khoản nền tảng.</span>
              <br/>
              <span style={{ color: "#d97706" }}><b style={{ color: "#fcd34d" }}>Không dùng:</b> 2 bên tự liên hệ, tự chuyển khoản — tự do hoàn toàn, tự chịu rủi ro.</span>
            </div>
          </div>
        </div>

        {/* Other services */}
        <div style={{ marginTop: 72 }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: "#f8fafc", marginBottom: 8 }}>Dịch vụ khác</h2>
            <p style={{ fontSize: 14, color: "#64748b" }}>Liên hệ trực tiếp để tư vấn & báo giá tuỳ nhu cầu</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14 }}>
            {[
              {
                icon: "📣", color: "#38bdf8", title: "Campaign & Visibility",
                tag: "Contact Sales", tagBg: "rgba(14,165,233,0.12)", tagColor: "#38bdf8",
                items: ["Job Boost — push notification tới KOC phù hợp", "Urgent Badge — gắn nhãn tuyển gấp", "Managed Service — team lo toàn bộ campaign", "Consulting chiến lược influencer marketing"]
              },
              {
                icon: "🎓", color: "#fbbf24", title: "Knowledge Hub",
                tag: "Mua lẻ · 99K–299K", tagBg: "rgba(245,158,11,0.12)", tagColor: "#fbbf24",
                items: ["Khoá học KOC: Quay video, Xây portfolio, TikTok Affiliate", "Khoá học Brand: Influencer marketing, Viết Brief, Đo ROI", "Workshop & Webinar trực tuyến hàng tháng", "KOC Elite & brand thành công chia sẻ thực chiến"]
              },
              {
                icon: "📡", color: "#c084fc", title: "Data & API",
                tag: "Enterprise · Phase 3", tagBg: "rgba(139,92,246,0.12)", tagColor: "#c084fc",
                items: ["Analytics Report theo ngành — Top KOC, benchmark CPE", "API Access cho Agency tích hợp tool riêng", "Affiliate Commission Override Engine", "Build sau khi có đủ transaction data thật"]
              },
            ].map(s => (
              <div key={s.title} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "22px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <span style={{ fontSize: 22 }}>{s.icon}</span>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#f1f5f9" }}>{s.title}</div>
                    <span style={{ fontSize: 11, fontWeight: 600, background: s.tagBg, color: s.tagColor, border: `1px solid ${s.tagColor}44`, borderRadius: 99, padding: "1px 9px", display: "inline-block", marginTop: 2 }}>{s.tag}</span>
                  </div>
                </div>
                <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 14 }}/>
                {s.items.map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, fontSize: 13, color: "#94a3b8", lineHeight: 1.5, marginBottom: 8 }}>
                    <span style={{ color: s.color, flexShrink: 0 }}>›</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Principle */}
        <div style={{ marginTop: 64, textAlign: "center", background: "linear-gradient(135deg, rgba(99,102,241,0.09) 0%, rgba(168,85,247,0.09) 100%)", border: "1px solid rgba(99,102,241,0.22)", borderRadius: 24, padding: "52px 32px" }}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800, color: "#f8fafc", marginBottom: 12 }}>Nguyên tắc xuyên suốt</h2>
          <p style={{ fontSize: 14, color: "#64748b", maxWidth: 500, margin: "0 auto 32px", lineHeight: 1.8 }}>
            <span style={{ color: "#a5b4fc", fontWeight: 600 }}>Free</span> đủ để kết nối và phát triển thật sự.{" "}
            <span style={{ color: "#c084fc", fontWeight: 600 }}>Premium</span> giúp tăng tốc và có insight sâu hơn.{" "}
            <span style={{ color: "#e2e8f0", fontWeight: 600 }}>Không ai bị ép</span> — nhưng ai nghiêm túc sẽ tự thấy cần upgrade.
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <button style={{ padding: "12px 32px", borderRadius: 12, border: "none", background: "#6366f1", color: "#fff", fontSize: 14, fontWeight: 600 }}>Đăng ký miễn phí</button>
            <button style={{ padding: "12px 32px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.12)", background: "transparent", color: "#94a3b8", fontSize: 14, fontWeight: 600 }}>Xem demo</button>
          </div>
        </div>
      </div>
    </div>
  );
}
