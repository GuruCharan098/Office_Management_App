import React from "react";
function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()}
        {" "}
        Office Management System.
        All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;