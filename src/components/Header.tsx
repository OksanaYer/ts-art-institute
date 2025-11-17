export function Header() {
  return (
    <header
      style={{
        backgroundColor: "#ffffff",
        padding: "16px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #e0d8ee",
      }}
    >
      {/* LEFT — ЛЕВАЯ НАВИГАЦИЯ */}
      <nav style={{ display: "flex", gap: "20px" }}>
        <a
          href="/"
          style={{
            color: "#3d2b56",
            fontWeight: "bold",
            textDecoration: "none",
          }}
        >
          Home
        </a>

        <a
          href="/gallery"
          style={{
            color: "#3d2b56",
            fontWeight: "bold",
            textDecoration: "none",
          }}
        >
          Gallery
        </a>
      </nav>

      {/* CENTER — НАЗВАНИЕ */}
      <h1
        style={{
          margin: 0,
          fontWeight: "bold",
          fontSize: "22px",
          background: "linear-gradient(90deg, #3d2b56, #d88bd3, #eecff2)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Art Institute of Chicago
      </h1>

      {/* RIGHT — SEARCH BAR */}
      <div>
        <input
          placeholder="Search..."
          style={{
            padding: "6px 10px",
            borderRadius: "6px",
            border: "1px solid #cab6d9",
            color: "#3d2b56",
          }}
        />
      </div>
    </header>
  );
}
