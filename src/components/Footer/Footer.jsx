import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__name">Developed by Dylan Silver</p>
      <p className="footer__year">{new Date().getFullYear()}</p>
    </footer>
  );
}
