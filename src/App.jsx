import { useState, useEffect, useRef } from "react";
const OWNER = {
  sadapay: "03127379896",
  easypaisa: "03127379896",
  jazzcash: "03127379896",
  name: "GlobalMart Owner",
};
export default function App() {
  return (
    <div style={{
      fontFamily: "sans-serif",
      background: "#030712",
      minHeight: "100vh",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 24,
      flexDirection: "column",
      gap: 16
    }}>
      <div>🌍 GlobalMart Pro</div>
      <div style={{fontSize:14, color:"#4ade80"}}>
        ✅ Live! SadaPay: {OWNER.sadapay}
      </div>
    </div>
  );
}
