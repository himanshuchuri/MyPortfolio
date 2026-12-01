// src/components/Footer.jsx
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>© {year} Himanshu Churi</p>
      <p className="footer-sub">Built with React &amp; Vite.</p>
    </footer>
  );
}
