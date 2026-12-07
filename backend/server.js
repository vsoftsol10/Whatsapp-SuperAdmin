
// const express = require("express");
// const cors = require("cors");
// const helmet = require("helmet");
// const rateLimit = require("express-rate-limit");
// const dotenv = require("dotenv");
// const cron = require("node-cron");

// const {
//   updateExpiredSubscriptions,
// } = require("./services/subscriptionExpiryService");

// const {
//   startSubscriptionExpiryJob,
// } = require("./jobs/subscriptionExpiryJob");

// dotenv.config();

// console.log("FRONTEND_URL:", process.env.FRONTEND_URL);

// const app = express();

// app.use(helmet());

// // Restrict CORS to known frontend origin(s).
// const allowedOrigins = [
//   "https://watupcrmsite.thevsoft.com",
//   "http://localhost:5173",
//   "http://localhost:5174",
//   "http://localhost:5175",
//   "https://watsupad.thevsoft.com",
//   "https://watsupcl.thevsoft.com",
// ];

// app.use(
//   cors({
//     origin: allowedOrigins,
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );

// app.use(express.json());

// // Basic brute-force protection on auth endpoints
// const authLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 20,
//   standardHeaders: true,
//   legacyHeaders: false,
//   message: {
//     success: false,
//     message: "Too many attempts. Please try again later.",
//   },
// });

// // ===============================
// // ROUTE IMPORTS
// // ===============================

// const emailVerificationRoutes = require("./routes/emailVerificationRoutes");
// const authRoutes = require("./routes/authRoutes");
// const companyRoutes = require("./routes/companyRoutes");
// const testimonialRoutes = require("./routes/testimonialRoutes");
// const subscriptionPlanRoutes = require("./routes/subscriptionPlanRoutes");
// const subscriptionRoutes = require("./routes/subscriptionRoutes");
// const subscriptionReminderRoutes = require("./routes/subscriptionReminderRoutes");
// const employeeRoutes = require("./routes/employeeRoutes");
// const supportTicketRoutes = require("./routes/supportTicketRoutes");
// const dashboardRoutes = require("./routes/dashboardRoutes");
// const notificationRoutes = require("./routes/notificationRoutes");
// const paymentRoutes = require("./routes/paymentRoutes");
// const razorpayRoutes = require("./routes/razorpayRoutes");
// const supportTicketNoteRoutes = require("./routes/supportTicketNoteRoutes");
// const superAdminUpgradeRequestRoutes = require("./routes/superAdminUpgradeRequestRoutes");
// const auditLogRoutes = require("./routes/auditLogRoutes");
// const publicPlanRoutes = require("./routes/publicPlanRoutes");
// const trialSignupRoutes = require("./routes/trialSignupRoutes");
// const demoRequestRoutes = require("./routes/demoRequestRoutes");

// // Super Admin Backup
// const superAdminBackupRoutes = require("./routes/superAdminBackupRoutes");

// // ===============================
// // ROUTES
// // ===============================

// app.use("/api/auth", authLimiter, authRoutes);

// app.use("/api/companies", companyRoutes);

// app.use("/api/testimonials", testimonialRoutes);

// app.use("/api/audit-logs", auditLogRoutes);

// app.use("/api/subscription-plans", subscriptionPlanRoutes);

// app.use("/api/public/plans", publicPlanRoutes);

// app.use("/api/public/trial-signup", trialSignupRoutes);

// app.use("/api/demo-requests", demoRequestRoutes);

// app.use("/api/subscriptions", subscriptionRoutes);

// app.use("/api/subscriptions", subscriptionReminderRoutes);

// app.use("/api/employees", employeeRoutes);

// app.use("/api/support-tickets", supportTicketRoutes);

// app.use("/api/dashboard", dashboardRoutes);

// app.use("/api/email-verification", emailVerificationRoutes);

// app.use("/api/notifications", notificationRoutes);

// app.use("/api/payments", paymentRoutes);

// app.use("/api/razorpay", razorpayRoutes);

// app.use(
//   "/api/superadmin/upgrade-requests",
//   superAdminUpgradeRequestRoutes
// );

// app.use(
//   "/api/support-tickets",
//   supportTicketNoteRoutes
// );

// // ===============================
// // SUPER ADMIN BACKUP ROUTES
// // ===============================

// app.use(
//   "/api/super-admin/backups",
//   superAdminBackupRoutes
// );
// console.log("✅ SUPER ADMIN BACKUP ROUTES REGISTERED");

// // ===============================
// // ROOT
// // ===============================

// app.get("/", (req, res) => {
//   res.json({
//     success: true,
//     message: "Super Admin Backend Running Successfully 🚀",
//   });
// });

// // ===============================
// // 404 HANDLER
// // Must come after all routes
// // ===============================

// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: "Route " + req.method + " " + req.originalUrl + " not found",
//   });
// });

// // ===============================
// // GLOBAL ERROR HANDLER
// // Must be the last middleware
// // ===============================

// // eslint-disable-next-line no-unused-vars
// app.use((err, req, res, next) => {
//   console.error("Unhandled error:", err);

//   res.status(err.status || 500).json({
//     success: false,
//     message:
//       process.env.NODE_ENV === "production"
//         ? "Something went wrong. Please try again later."
//         : err.message,
//   });
// });

// // ===============================
// // SERVER
// // ===============================

// const PORT = process.env.PORT || 5001;

// app.listen(PORT, async () => {
//   console.log(`Server running on http://localhost:${PORT}`);

//   await startSubscriptionExpiryJob();
// });

// // ===============================
// // DAILY SUBSCRIPTION EXPIRY CHECK
// // ===============================

// cron.schedule("0 0 * * *", async () => {
//   console.log("Running daily subscription expiry check...");

//   await updateExpiredSubscriptions();
// });




const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const dotenv = require("dotenv");
const cron = require("node-cron");

const {
  updateExpiredSubscriptions,
} = require("./services/subscriptionExpiryService");

const {
  startSubscriptionExpiryJob,
} = require("./jobs/subscriptionExpiryJob");

dotenv.config();

console.log("FRONTEND_URL:", process.env.FRONTEND_URL);

const app = express();
app.set("trust proxy", 1);

app.use(helmet());

// Restrict CORS to known frontend origin(s).
const allowedOrigins = [
  "https://vatupcrm.in",
  "https://www.vatupcrm.in",
  "https://admin.vatupcrm.in",
  "https://watupcrmsite.thevsoft.com",
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
  "https://watsupad.thevsoft.com",
  "https://watsupcl.thevsoft.com",
];

// app.use(
//   cors({
//     origin: allowedOrigins,
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );


app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      console.warn("CORS blocked origin:", origin);   // Render logs-la paakkalaam
      return cb(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

// Basic brute-force protection on auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many attempts. Please try again later.",
  },
});

// ===============================
// ROUTE IMPORTS
// ===============================

const emailVerificationRoutes = require("./routes/emailVerificationRoutes");
const authRoutes = require("./routes/authRoutes");
const companyRoutes = require("./routes/companyRoutes");
const testimonialRoutes = require("./routes/testimonialRoutes");
const subscriptionPlanRoutes = require("./routes/subscriptionPlanRoutes");
const subscriptionRoutes = require("./routes/subscriptionRoutes");
const subscriptionReminderRoutes = require("./routes/subscriptionReminderRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const supportTicketRoutes = require("./routes/supportTicketRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const razorpayRoutes = require("./routes/razorpayRoutes");
const supportTicketNoteRoutes = require("./routes/supportTicketNoteRoutes");
const superAdminUpgradeRequestRoutes = require("./routes/superAdminUpgradeRequestRoutes");
const auditLogRoutes = require("./routes/auditLogRoutes");
const publicPlanRoutes = require("./routes/publicPlanRoutes");
const trialSignupRoutes = require("./routes/trialSignupRoutes");
const demoRequestRoutes = require("./routes/demoRequestRoutes");

// Super Admin Backup
const superAdminBackupRoutes = require("./routes/superAdminBackupRoutes");

// AI Management (chatbot settings, knowledge base, usage)
const aiManagementRoutes = require("./routes/aiManagementRoutes");
const companyUsageRoutes = require("./routes/companyUsageRoutes");

// ===============================
// ROUTES
// ===============================

app.use("/api/auth", authLimiter, authRoutes);

app.use("/api/companies", companyRoutes);

app.use("/api/testimonials", testimonialRoutes);

app.use("/api/audit-logs", auditLogRoutes);

app.use("/api/subscription-plans", subscriptionPlanRoutes);

app.use("/api/public/plans", publicPlanRoutes);

app.use("/api/public/trial-signup", trialSignupRoutes);

app.use("/api/demo-requests", demoRequestRoutes);

app.use("/api/subscriptions", subscriptionRoutes);

app.use("/api/subscriptions", subscriptionReminderRoutes);

app.use("/api/employees", employeeRoutes);

app.use("/api/support-tickets", supportTicketRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/email-verification", emailVerificationRoutes);

app.use("/api/notifications", notificationRoutes);

app.use("/api/payments", paymentRoutes);

app.use("/api/razorpay", razorpayRoutes);

app.use(
  "/api/superadmin/upgrade-requests",
  superAdminUpgradeRequestRoutes
);

app.use(
  "/api/support-tickets",
  supportTicketNoteRoutes
);

// ===============================
// SUPER ADMIN BACKUP ROUTES
// ===============================

app.use(
  "/api/super-admin/backups",
  superAdminBackupRoutes
);
console.log("✅ SUPER ADMIN BACKUP ROUTES REGISTERED");

// ===============================
// AI MANAGEMENT (SUPER ADMIN)
// ===============================

app.use("/api/ai-management", aiManagementRoutes);

// ===============================
// COMPANY USAGE (AI, WhatsApp, Facebook, Instagram, campaigns, templates)
// ===============================

app.use("/api/company-usage", companyUsageRoutes);

// ===============================
// ROOT
// ===============================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Super Admin Backend Running Successfully 🚀",
  });
});

// ===============================
// 404 HANDLER
// Must come after all routes
// ===============================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route " + req.method + " " + req.originalUrl + " not found",
  });
});

// ===============================
// GLOBAL ERROR HANDLER
// Must be the last middleware
// ===============================

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);

  res.status(err.status || 500).json({
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Something went wrong. Please try again later."
        : err.message,
  });
});

// ===============================
// SERVER
// ===============================

const PORT = process.env.PORT || 5001;

app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`);

  await startSubscriptionExpiryJob();
});

// ===============================
// DAILY SUBSCRIPTION EXPIRY CHECK
// ===============================

cron.schedule("0 0 * * *", async () => {
  console.log("Running daily subscription expiry check...");

  await updateExpiredSubscriptions();
});


 