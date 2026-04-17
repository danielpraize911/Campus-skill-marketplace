import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./src/models/User.js";
import Job from "./src/models/Job.js";
import Message from "./src/models/Message.js";
import Transaction from "./src/models/Transaction.js";
import Review from "./src/models/Review.js";
import connectDB from "./src/config/database.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to the database
    await connectDB();

    console.log("🌱 Seeding database...\n");

    // Clear existing data
    await User.deleteMany({});
    await Job.deleteMany({});
    await Message.deleteMany({});
    await Transaction.deleteMany({});
    await Review.deleteMany({});

    console.log("🗑️  Cleared existing data");

    // Create admin user first
    const admin = await User.create({
      firstName: "Admin",
      lastName: "User",
      email: "admin@csm.com",
      password: "admin123",
      role: "admin",
      profilePicture: "https://i.pravatar.cc/150?img=12",
    });

    console.log("✅ Created admin user (admin@csm.com / admin123)\n");

    // Create test users
    const students = await User.create([
      {
        firstName: "Alex",
        lastName: "Thompson",
        email: "alex@example.com",
        password: "password123",
        role: "student",
        profilePicture: "https://i.pravatar.cc/150?img=1",
        bio: "Full-stack developer with 3 years experience",
        location: "San Francisco, CA",
        skills: ["React", "Node.js", "MongoDB", "JavaScript"],
        rating: 4.8,
        completedJobs: 12,
      },
      {
        firstName: "Emily",
        lastName: "Davis",
        email: "emily@example.com",
        password: "password123",
        role: "student",
        profilePicture: "https://i.pravatar.cc/150?img=2",
        bio: "UI/UX Designer specializing in web design",
        location: "New York, NY",
        skills: ["Figma", "UI Design", "CSS", "Responsive Design"],
        rating: 4.9,
        completedJobs: 18,
      },
      {
        firstName: "John",
        lastName: "Smith",
        email: "john@example.com",
        password: "password123",
        role: "student",
        profilePicture: "https://i.pravatar.cc/150?img=3",
        bio: "Content writer and copyeditor",
        location: "Boston, MA",
        skills: ["Writing", "Editing", "SEO", "Content Marketing"],
        rating: 4.7,
        completedJobs: 25,
      },
    ]);

    const clients = await User.create([
      {
        firstName: "Sarah",
        lastName: "Johnson",
        email: "sarah@company.com",
        password: "password123",
        role: "client",
        profilePicture: "https://i.pravatar.cc/150?img=4",
        companyName: "TechStartup Inc",
        companyWebsite: "techstartup.com",
        postedJobs: 5,
      },
      {
        firstName: "Michael",
        lastName: "Brown",
        email: "michael@business.com",
        password: "password123",
        role: "client",
        profilePicture: "https://i.pravatar.cc/150?img=5",
        companyName: "Digital Marketing Agency",
        companyWebsite: "digimarket.com",
        postedJobs: 8,
      },
    ]);

    console.log(
      `✅ Created ${students.length} students and ${clients.length} clients\n`,
    );

    // Create test jobs
    const jobs = await Job.create([
      {
        title: "Build React Web Application",
        description:
          "Need a modern React application with authentication and database integration",
        category: "programming",
        client: clients[0]._id,
        budget: 2500,
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        skillsRequired: ["React", "Node.js", "MongoDB"],
        duration: "one-month",
        experienceLevel: "intermediate",
        status: "open",
      },
      {
        title: "UI/UX Design for Mobile App",
        description: "Design complete UI/UX for our new mobile marketplace app",
        category: "design",
        client: clients[1]._id,
        budget: 1800,
        deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
        skillsRequired: ["Figma", "UI Design", "Mobile Design"],
        duration: "one-to-two-weeks",
        experienceLevel: "expert",
        status: "open",
      },
      {
        title: "Blog Post Writing (5 Articles)",
        description:
          "Write 5 high-quality blog posts on tech topics for our website",
        category: "writing",
        client: clients[0]._id,
        budget: 500,
        deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        skillsRequired: ["Writing", "SEO", "Tech Knowledge"],
        duration: "one-to-two-weeks",
        experienceLevel: "beginner",
        status: "open",
      },
    ]);

    console.log(`✅ Created ${jobs.length} jobs\n`);

    // Create messages
    const messages = await Message.create([
      {
        sender: students[0]._id,
        receiver: clients[0]._id,
        content:
          "Hi! I am interested in your React project. I have 3 years of experience.",
        jobReference: jobs[0]._id,
      },
      {
        sender: clients[0]._id,
        receiver: students[0]._id,
        content:
          "Thanks for your interest! Can you share your previous portfolio?",
      },
      {
        sender: students[1]._id,
        receiver: clients[1]._id,
        content:
          "I love your project! I can definitely deliver the UI design as per requirements.",
        jobReference: jobs[1]._id,
      },
    ]);

    console.log(`✅ Created ${messages.length} messages\n`);

    // Create transactions
    const transactions = await Transaction.create([
      {
        client: clients[0]._id,
        student: students[0]._id,
        job: jobs[0]._id,
        amount: 2500,
        paymentMethod: "credit-card",
        transactionType: "payment",
        status: "completed",
        platformFee: 250,
        totalAmount: 2750,
        completedAt: new Date(),
      },
      {
        client: clients[1]._id,
        student: students[1]._id,
        job: jobs[1]._id,
        amount: 1800,
        paymentMethod: "credit-card",
        transactionType: "payment",
        status: "pending",
        platformFee: 180,
        totalAmount: 1980,
      },
    ]);

    console.log(`✅ Created ${transactions.length} transactions\n`);

    // Create reviews
    const reviews = await Review.create([
      {
        reviewer: clients[0]._id,
        reviewee: students[0]._id,
        job: jobs[0]._id,
        rating: 5,
        categoryRatings: {
          communication: 5,
          quality: 5,
          timeliness: 4,
          professionalism: 5,
        },
        title: "Excellent Developer!",
        comment:
          "Alex delivered exceptional work on time and communicated clearly throughout the project.",
        reviewType: "client-review",
      },
      {
        reviewer: students[1]._id,
        reviewee: clients[0]._id,
        job: jobs[1]._id,
        rating: 5,
        title: "Great Client",
        comment:
          "Very professional and clear about requirements. Happy to work with them again.",
        reviewType: "student-review",
      },
    ]);

    console.log(`✅ Created ${reviews.length} reviews\n`);

    console.log("✨ Database seeded successfully!\n");
    console.log("📊 Summary:");
    console.log(`   - 1 Admin (admin@csm.com / admin123)`);
    console.log(`   - ${students.length} Students`);
    console.log(`   - ${clients.length} Clients`);
    console.log(`   - ${jobs.length} Jobs`);
    console.log(`   - ${messages.length} Messages`);
    console.log(`   - ${transactions.length} Transactions`);
    console.log(`   - ${reviews.length} Reviews`);
    console.log("\n🔐 Admin Login:");
    console.log(`   - Email: admin@csm.com`);
    console.log(`   - Password: admin123`);
    console.log(`   - Login URL: http://localhost:5173/admin-login`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  }
};

// Run the seeder
seedDatabase();
