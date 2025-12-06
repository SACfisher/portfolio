import React from "react";

export default function App() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", padding: 24 }}>
      <header style={{ textAlign: "center", marginBottom: 32 }}>
        <h1 style={{ fontSize: 36, margin: 0 }}>Fisher Joseph</h1>
        <p style={{ margin: "6px 0 0", color: "#374151" }}>React Native / JavaScript Developer</p>
      </header>

      <section style={{ maxWidth: 900, margin: "0 auto", background: "#fff", padding: 20, borderRadius: 16, boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
        <h2 style={{ marginTop: 0 }}>Projects</h2>

        <div style={{ marginBottom: 18 }}>
          <h3>Trip Planner & Packing List App</h3>
          <p>A React Native + Expo app with templates, JWT auth, SecureStore, and packing checklist CRUD via REST API.</p>
          <p><strong>Tech:</strong> React Native, Expo, SecureStore, Context API, Node.js</p>
          <p><a href="https://github.com/SACfisher/portfolio" target="_blank" rel="noreferrer">GitHub</a></p>
        </div>

        <div style={{ marginBottom: 18 }}>
          <h3>Authentication Flow App</h3>
          <p>Login/Signup, JWT protected routes, secure token persistence using SecureStore / AsyncStorage.</p>
        </div>

        <div style={{ marginBottom: 18 }}>
          <h3>AI Chat UI</h3>
          <p>Simple mobile UI demonstrating LLM integration, message list and persistence.</p>
        </div>

        {/* If you later add images place them in src/assets and use <img src="/src/assets/login.jpg" ...> */}
      </section>

      <section style={{ maxWidth: 900, margin: "24px auto", textAlign: "center" }}>
        <h3>Contact</h3>
        <p>Email: fishermofiyin@gmail.com</p>
        <p>Phone: +2339054564143</p>
        <p>GitHub: <a href="https://github.com/SACfisher" target="_blank" rel="noreferrer">github.com/SACfisher</a></p>
      </section>
    </div>
  );
}
