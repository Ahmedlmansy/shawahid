// Footer.jsx
import React from "react";

const EMAIL = "ahmedelmansy579@gmail.com";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={styles.footer} className="pt-3">
      <div className="container  position-relative">
        <div style={styles.container}>
          {/* Logo + tagline */}
          <div style={styles.brand}>
            <img src="/public/img/logo.png" style={{ width: "50px" }} />
            <span style={styles.tagline}>
              نصنع فرقاً في عالم التشطيب والدهانات
            </span>
          </div>

          {/* Copyright */}
          <div style={styles.copyBlock}>
            <a
              href={`mailto:${EMAIL}`}
              style={styles.emailLink}
              aria-label={`راسل ${EMAIL}`}
            >
              © {year} جميع الحقوق محفوظة — Ahmed Elmansy
            </a>
            <div style={styles.small}>تصميم وتنفيذ بواسطة شواهد</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    color: "#fff",
    padding: "24px 12px",
  },
  container: {
    maxWidth: 1100,
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: 12,
    alignItems: "center",
    textAlign: "center",
    borderTop: "1px solid #a47c68",
    paddingTop: "20px",
  },
  brand: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
  },
  logoText: {
    fontSize: 22,
    fontWeight: 800,
    letterSpacing: 0.6,
    display: "inline-block",
  },
  tagline: {
    fontSize: 14,
    opacity: 0.85,
  },
  copyBlock: {
    marginTop: 6,
    display: "flex",
    flexDirection: "column",
    gap: 4,
    alignItems: "center",
  },
  emailLink: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: 600,
  },
  small: {
    fontSize: 12,
    opacity: 0.6,
  },
};
