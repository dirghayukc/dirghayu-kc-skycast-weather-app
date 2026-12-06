import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-container not-found">
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1>This page is off the map.</h1>
      <p>The address may be incorrect or the page may have moved.</p>
      <Link className="primary-button inline-button" to="/">Return home</Link>
    </div>
  );
}