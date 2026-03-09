require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

(async () => {
  try {
    console.log("📡 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);

    console.log("🧹 Clearing old users...");
    await User.deleteMany({});

    await User.create({
      name: "Admin",
      email: "admin@hostelease.com",
      password: "admin123", // plain password
      role: "admin",
    });
    
    
    // Student user
    await User.create({
      name: "Student One",
      email: "student1@hostelease.com",
      password: "student123", // plain text
      role: "student",
    });



    console.log("🌱 Seeding complete!");
    console.log("✅ Admin -> email: admin@hostelease.com | password: admin123");

    process.exit();
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
})();
