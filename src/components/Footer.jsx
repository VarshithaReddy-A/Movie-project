function Footer() {
  return (
    <footer style={{
      textAlign: "center",
      padding: "20px",
      marginTop: "auto", // Pushes the footer to the bottom
      borderTop: "1px solid rgba(255, 255, 255, 0.1)",
      color: "#94a3b8",
      fontSize: "0.9rem"
    }}>
      <p>© {new Date().getFullYear()} UniMart E-commerce System. All rights reserved.</p>
    </footer>
  );
}

export default Footer;