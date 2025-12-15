const express = require("express");
const app = express();

/* ===== Logger Middleware ===== */
/*
   Logs:
   - HTTP method
   - Request URL
   - Current date and time
   Applied to ALL routes
*/
app.use((req, res, next) => {
  const dateTime = new Date().toLocaleString();
  console.log(`[${dateTime}] ${req.method} ${req.originalUrl}`);
  next(); // Continue to the next middleware or route
});

/* ===== Authorization Middleware ===== */
/*
   Checks if the query parameter user=admin exists
   If not, returns 403 Access Denied
*/
function adminAuthorization(req, res, next) {
  if (req.query.user !== "admin") {
    return res.status(403).send("Access Denied");
  }
  next(); // User is authorized
}

/* ===== Routes ===== */

// Home page
app.get("/", (req, res) => {
  res.send("Welcome to the home page!");
});

// Public page (accessible to everyone)
app.get("/public", (req, res) => {
  res.send("This is a public page.");
});

// Admin page (protected route)
app.get("/admin", adminAuthorization, (req, res) => {
  res.send("Welcome to the admin page!");
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
