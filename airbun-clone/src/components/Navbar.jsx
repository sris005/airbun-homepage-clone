function Navbar({ savedCount }) {
  return (
    <div style={{ padding: "20px 40px", borderBottom: "1px solid #eee" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ color: "#ff385c" }}>airbun</h2>

        <div style={{ fontSize: "14px" }}>
          ❤️ Saved ({savedCount})
        </div>
      </div>
    </div>
  );
}

export default Navbar;
