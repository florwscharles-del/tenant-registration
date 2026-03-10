import { useState, useEffect } from "react";

const ADMIN_PASSWORD = "admin123";

const initialForm = {
  fullName: "",
  phone: "",
  numPeople: "",
  numPets: "",
  employment: "",
};

function SuccessScreen({ name, onBack }) {
  return (
    <div style={{ minHeight: "100vh", background: "#0b0e1a", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Georgia', serif" }}>
      <div style={{ textAlign: "center", color: "#fff", padding: "40px" }}>
        <div style={{ fontSize: "72px", marginBottom: "20px" }}>✓</div>
        <h2 style={{ fontSize: "2rem", color: "#c9a96e", marginBottom: "12px" }}>Registration Complete</h2>
        <p style={{ color: "#9ca3af", fontSize: "1.1rem", marginBottom: "32px" }}>
          Thank you, <strong style={{ color: "#fff" }}>{name}</strong>. Your details have been received.
        </p>
        <button onClick={onBack} style={{ background: "transparent", border: "1px solid #c9a96e", color: "#c9a96e", padding: "12px 32px", borderRadius: "4px", cursor: "pointer", fontSize: "0.95rem", letterSpacing: "1px" }}>
          REGISTER ANOTHER
        </button>
      </div>
    </div>
  );
}

function RegistrationForm({ onSubmit }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [focused, setFocused] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^[\+]?[\d\s\-().]{7,17}$/.test(form.phone)) e.phone = "Enter a valid phone number";
    if (!form.numPeople) e.numPeople = "Required";
    if (form.numPets === "") e.numPets = "Required";
    if (!form.employment) e.employment = "Please select employment status";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onSubmit({ ...form, id: Date.now(), registeredAt: new Date().toLocaleString() });
  };

  const Field = ({ label, id, children, error }) => (
    <div style={{ marginBottom: "24px" }}>
      <label style={{ display: "block", color: "#c9a96e", fontSize: "0.75rem", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px" }}>{label}</label>
      {children}
      {error && <p style={{ color: "#f87171", fontSize: "0.78rem", marginTop: "6px" }}>{error}</p>}
    </div>
  );

  const inputStyle = (id) => ({
    width: "100%", boxSizing: "border-box",
    background: focused === id ? "rgba(201,169,110,0.05)" : "rgba(255,255,255,0.03)",
    border: `1px solid ${errors[id] ? "#f87171" : focused === id ? "#c9a96e" : "rgba(255,255,255,0.12)"}`,
    borderRadius: "6px", padding: "14px 16px", color: "#fff", fontSize: "1rem", outline: "none",
    transition: "all 0.2s", fontFamily: "inherit"
  });

  const selectStyle = (id) => ({ ...inputStyle(id), appearance: "none", cursor: "pointer", colorScheme: "light" });

  return (
    <div style={{ minHeight: "100vh", background: "#0b0e1a", display: "flex", fontFamily: "'Georgia', serif" }}>
      {/* Left panel */}
      <div style={{ width: "42%", background: "linear-gradient(160deg, #1a1225 0%, #0d1520 100%)", padding: "60px 48px", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,169,110,0.08) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "40px", left: "-60px", width: "200px", height: "200px", borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "48px" }}>
            <div style={{ width: "36px", height: "36px", background: "#c9a96e", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>🏠</div>
            <span style={{ color: "#c9a96e", fontSize: "0.8rem", letterSpacing: "3px", textTransform: "uppercase" }}>Tenant Portal</span>
          </div>
          <h1 style={{ color: "#fff", fontSize: "2.8rem", fontWeight: "400", lineHeight: "1.2", marginBottom: "24px" }}>
            Start Your<br /><em style={{ color: "#c9a96e" }}>Application</em>
          </h1>
          <p style={{ color: "#6b7280", lineHeight: "1.8", fontSize: "0.95rem" }}>
            Complete the registration form to begin your tenancy application. Your information will be reviewed by our team.
          </p>
          <div style={{ marginTop: "48px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {["Secure & Confidential", "Quick 2-Minute Process", "Instant Confirmation"].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#c9a96e" }} />
                <span style={{ color: "#9ca3af", fontSize: "0.88rem" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form */}
      <div style={{ flex: 1, padding: "48px", overflowY: "auto", display: "flex", alignItems: "center" }}>
        <div style={{ width: "100%", maxWidth: "520px", margin: "0 auto" }}>
          <h2 style={{ color: "#fff", fontSize: "1.6rem", fontWeight: "400", marginBottom: "8px" }}>Tenant Registration</h2>
          <p style={{ color: "#6b7280", fontSize: "0.88rem", marginBottom: "36px", letterSpacing: "0.5px" }}>Fill in your details below</p>

          <Field label="Full Name" id="fullName" error={errors.fullName}>
            <input value={form.fullName} onChange={e => { setForm({...form, fullName: e.target.value}); setErrors({...errors, fullName: ""}); }}
              onFocus={() => setFocused("fullName")} onBlur={() => setFocused(null)}
              placeholder="e.g. John Mitchell" style={inputStyle("fullName")} />
          </Field>

          <Field label="Phone Number" id="phone" error={errors.phone}>
            <input value={form.phone} onChange={e => { setForm({...form, phone: e.target.value}); setErrors({...errors, phone: ""}); }}
              onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
              placeholder="(555) 000-0000" style={inputStyle("phone")} />
          </Field>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <Field label="People Moving In" id="numPeople" error={errors.numPeople}>
              <select value={form.numPeople} onChange={e => { setForm({...form, numPeople: e.target.value}); setErrors({...errors, numPeople: ""}); }}
                onFocus={() => setFocused("numPeople")} onBlur={() => setFocused(null)} style={selectStyle("numPeople")}>
                <option value="">Select</option>
                {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? "person" : "people"}</option>)}
              </select>
            </Field>
            <Field label="Number of Pets" id="numPets" error={errors.numPets}>
              <select value={form.numPets} onChange={e => { setForm({...form, numPets: e.target.value}); setErrors({...errors, numPets: ""}); }}
                onFocus={() => setFocused("numPets")} onBlur={() => setFocused(null)} style={selectStyle("numPets")}>
                <option value="">Select</option>
                {[0,1,2,3,4,5].map(n => <option key={n} value={n}>{n} {n === 1 ? "pet" : "pets"}</option>)}
              </select>
            </Field>
          </div>

          <Field label="Employment Status" id="employment" error={errors.employment}>
            <select value={form.employment} onChange={e => { setForm({...form, employment: e.target.value}); setErrors({...errors, employment: ""}); }}
              onFocus={() => setFocused("employment")} onBlur={() => setFocused(null)} style={selectStyle("employment")}>
              <option value="">Select status</option>
              <option value="Employed Full-Time">Employed Full-Time</option>
              <option value="Employed Part-Time">Employed Part-Time</option>
              <option value="Self-Employed">Self-Employed</option>
              <option value="Student">Student</option>
              <option value="Retired">Retired</option>
              <option value="Unemployed">Unemployed</option>
            </select>
          </Field>

          <button onClick={handleSubmit}
            style={{ width: "100%", background: "linear-gradient(135deg, #c9a96e, #b8924a)", border: "none", color: "#0b0e1a", padding: "16px", borderRadius: "6px", fontSize: "0.9rem", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", marginTop: "8px" }}>
            Submit Registration
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminLogin({ onLogin, onBack }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  return (
    <div style={{ minHeight: "100vh", background: "#0b0e1a", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Georgia', serif" }}>
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "48px", width: "360px" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ fontSize: "36px", marginBottom: "12px" }}>🔐</div>
          <h2 style={{ color: "#fff", fontWeight: "400", margin: 0 }}>Admin Access</h2>
          <p style={{ color: "#6b7280", fontSize: "0.85rem", marginTop: "8px" }}>Enter your password to continue</p>
        </div>
        <input type="password" value={pw}
          onChange={e => { setPw(e.target.value); setErr(""); }}
          onKeyDown={e => e.key === "Enter" && (pw === ADMIN_PASSWORD ? onLogin() : setErr("Incorrect password"))}
          placeholder="Password"
          style={{ width: "100%", boxSizing: "border-box", background: "rgba(255,255,255,0.04)", border: `1px solid ${err ? "#f87171" : "rgba(255,255,255,0.12)"}`, borderRadius: "6px", padding: "14px 16px", color: "#fff", fontSize: "1rem", outline: "none", fontFamily: "inherit", marginBottom: "8px" }} />
        {err && <p style={{ color: "#f87171", fontSize: "0.8rem", marginBottom: "12px" }}>{err}</p>}
        <button onClick={() => pw === ADMIN_PASSWORD ? onLogin() : setErr("Incorrect password")}
          style={{ width: "100%", background: "linear-gradient(135deg, #c9a96e, #b8924a)", border: "none", color: "#0b0e1a", padding: "14px", borderRadius: "6px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", cursor: "pointer", fontSize: "0.88rem", marginBottom: "16px" }}>
          Login
        </button>
        <button onClick={onBack}
          style={{ width: "100%", background: "transparent", border: "1px solid rgba(255,255,255,0.1)", color: "#9ca3af", padding: "12px", borderRadius: "6px", cursor: "pointer", fontSize: "0.85rem" }}>
          ← Back to Registration
        </button>
        <p style={{ textAlign: "center", color: "#4b5563", fontSize: "0.75rem", marginTop: "16px" }}>Demo password: admin123</p>
      </div>
    </div>
  );
}

function AdminDashboard({ registrations, onLogout }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = registrations.filter(r =>
    r.fullName.toLowerCase().includes(search.toLowerCase()) ||
    r.phone.includes(search) ||
    r.employment.toLowerCase().includes(search.toLowerCase())
  );

  const badge = (label, color) => (
    <span style={{ background: `${color}22`, color, border: `1px solid ${color}44`, padding: "3px 10px", borderRadius: "20px", fontSize: "0.75rem", fontWeight: "600" }}>{label}</span>
  );

  const empColor = (s) => s.includes("Employed") ? "#34d399" : s === "Student" ? "#60a5fa" : s === "Retired" ? "#a78bfa" : "#f87171";

  return (
    <div style={{ minHeight: "100vh", background: "#0b0e1a", fontFamily: "'Georgia', serif", color: "#fff" }}>
      <div style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "20px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: "32px", height: "32px", background: "#c9a96e", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>🏠</div>
          <div>
            <div style={{ color: "#c9a96e", fontSize: "0.7rem", letterSpacing: "3px", textTransform: "uppercase" }}>Tenant Portal</div>
            <div style={{ color: "#fff", fontSize: "1.1rem" }}>Admin Dashboard</div>
          </div>
        </div>
        <button onClick={onLogout} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.15)", color: "#9ca3af", padding: "8px 20px", borderRadius: "4px", cursor: "pointer", fontSize: "0.82rem" }}>Logout</button>
      </div>

      <div style={{ padding: "40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "36px" }}>
          {[
            { label: "Total Registrations", value: registrations.length, icon: "👥" },
            { label: "Total Occupants", value: registrations.reduce((a, r) => a + Number(r.numPeople), 0), icon: "🏡" },
            { label: "Total Pets", value: registrations.reduce((a, r) => a + Number(r.numPets), 0), icon: "🐾" },
            { label: "Employed", value: registrations.filter(r => r.employment.includes("Employed") || r.employment === "Self-Employed").length, icon: "💼" },
          ].map((s, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "10px", padding: "24px" }}>
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>{s.icon}</div>
              <div style={{ fontSize: "2rem", color: "#c9a96e", fontWeight: "600" }}>{s.value}</div>
              <div style={{ color: "#6b7280", fontSize: "0.8rem", marginTop: "4px" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: "24px" }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, phone, or employment..."
            style={{ width: "100%", maxWidth: "420px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "12px 16px", color: "#fff", fontSize: "0.9rem", outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
        </div>

        {registrations.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px", color: "#4b5563" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📋</div>
            <p>No registrations yet. Share the registration link with applicants.</p>
          </div>
        ) : (
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "10px", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "rgba(201,169,110,0.06)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                  {["#", "Full Name", "Phone", "People", "Pets", "Employment", "Registered", ""].map((h, i) => (
                    <th key={i} style={{ padding: "14px 16px", textAlign: "left", color: "#c9a96e", fontSize: "0.72rem", letterSpacing: "1.5px", textTransform: "uppercase", fontWeight: "600" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr key={r.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", transition: "background 0.15s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.02)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ padding: "14px 16px", color: "#4b5563", fontSize: "0.85rem" }}>{i + 1}</td>
                    <td style={{ padding: "14px 16px", color: "#fff", fontWeight: "500" }}>{r.fullName}</td>
                    <td style={{ padding: "14px 16px", color: "#9ca3af", fontSize: "0.9rem" }}>{r.phone}</td>
                    <td style={{ padding: "14px 16px" }}>{badge(r.numPeople + " ppl", "#60a5fa")}</td>
                    <td style={{ padding: "14px 16px" }}>{badge(r.numPets + " pets", "#a78bfa")}</td>
                    <td style={{ padding: "14px 16px" }}>{badge(r.employment, empColor(r.employment))}</td>
                    <td style={{ padding: "14px 16px", color: "#6b7280", fontSize: "0.8rem" }}>{r.registeredAt}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <button onClick={() => setSelected(r)} style={{ background: "transparent", border: "1px solid rgba(201,169,110,0.3)", color: "#c9a96e", padding: "4px 12px", borderRadius: "4px", cursor: "pointer", fontSize: "0.78rem" }}>View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: "40px", color: "#4b5563" }}>No results match your search.</div>
            )}
          </div>
        )}
      </div>

      {selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }} onClick={() => setSelected(null)}>
          <div style={{ background: "#111827", border: "1px solid rgba(201,169,110,0.3)", borderRadius: "12px", padding: "40px", width: "420px", maxWidth: "90vw" }} onClick={e => e.stopPropagation()}>
            <h3 style={{ color: "#c9a96e", marginBottom: "24px", fontWeight: "400", fontSize: "1.2rem" }}>Applicant Details</h3>
            {[
              ["Full Name", selected.fullName],
              ["Phone Number", selected.phone],
              ["People Moving In", selected.numPeople],
              ["Number of Pets", selected.numPets],
              ["Employment Status", selected.employment],
              ["Registered", selected.registeredAt],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ color: "#6b7280", fontSize: "0.85rem" }}>{k}</span>
                <span style={{ color: "#fff", fontSize: "0.9rem", fontWeight: "500" }}>{v}</span>
              </div>
            ))}
            <button onClick={() => setSelected(null)} style={{ width: "100%", marginTop: "24px", background: "transparent", border: "1px solid rgba(255,255,255,0.1)", color: "#9ca3af", padding: "12px", borderRadius: "6px", cursor: "pointer" }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const getScreenFromHash = () => {
    const hash = window.location.hash;
    if (hash === "#/admin" || hash === "#/admin-login") return "admin-login";
    return "register";
  };

  const [screen, setScreen] = useState(getScreenFromHash);
  const [registrations, setRegistrations] = useState(() => {
    try {
      const saved = localStorage.getItem("tenant-registrations");
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [lastName, setLastName] = useState("");

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#/admin" || hash === "#/admin-login") {
        setScreen("admin-login");
      } else if (hash === "") {
        setScreen("register");
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const save = (data) => {
    try { localStorage.setItem("tenant-registrations", JSON.stringify(data)); } catch {}
  };

  const handleSubmit = (entry) => {
    const updated = [entry, ...registrations];
    setRegistrations(updated);
    save(updated);
    setLastName(entry.fullName);
    setScreen("success");
  };

  const goAdmin = () => { window.location.hash = "#/admin"; setScreen("admin-login"); };
  const goRegister = () => { window.location.hash = ""; setScreen("register"); };
  const goAdminDash = () => setScreen("admin");

  if (screen === "success") return <SuccessScreen name={lastName} onBack={goRegister} />;
  if (screen === "admin-login") return <AdminLogin onLogin={goAdminDash} onBack={goRegister} />;
  if (screen === "admin") return <AdminDashboard registrations={registrations} onLogout={goRegister} />;
  return <RegistrationForm onSubmit={handleSubmit} />;
}
