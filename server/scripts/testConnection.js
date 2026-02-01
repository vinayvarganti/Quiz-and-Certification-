const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const testConnection = async () => {
  console.log("🔍 Testing MongoDB connection...\n");

  if (!process.env.MONGODB_URI) {
    console.error("❌ ERROR: MONGODB_URI not found in .env file");
    console.log("\n📝 Please update server/.env with your MongoDB connection string:");
    console.log("   MONGODB_URI=your_connection_string_here\n");
    process.exit(1);
  }

  console.log("📡 Connection string found");
  console.log(`🔗 Connecting to: ${process.env.MONGODB_URI.replace(/\/\/.*@/, "//***:***@")}\n`);

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });

    console.log("✅ SUCCESS! MongoDB Connected");
    console.log(`📍 Host: ${conn.connection.host}`);
    console.log(`🗄️  Database: ${conn.connection.name}`);
    console.log(`🔌 Port: ${conn.connection.port || "N/A (Atlas)"}`);
    console.log(`📊 Ready State: ${conn.connection.readyState === 1 ? "Connected" : "Not Connected"}`);

    // List collections
    const collections = await conn.connection.db.listCollections().toArray();
    console.log(`\n📚 Collections (${collections.length}):`);
    if (collections.length === 0) {
      console.log("   (No collections yet - run 'npm run seed' to create sample data)");
    } else {
      collections.forEach((col) => {
        console.log(`   - ${col.name}`);
      });
    }

    console.log("\n✨ Connection test successful!");
    console.log("\n🚀 Next steps:");
    console.log("   1. Run 'npm run seed' to populate sample quizzes");
    console.log("   2. Run 'npm start' to start the server");

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("\n❌ CONNECTION FAILED!");
    console.error(`\n🔴 Error: ${error.message}\n`);

    if (error.message.includes("authentication failed")) {
      console.log("💡 Possible solutions:");
      console.log("   1. Check your username and password in the connection string");
      console.log("   2. Make sure the database user exists in MongoDB Atlas");
      console.log("   3. Verify the password doesn't contain special characters (or URL encode them)");
    } else if (error.message.includes("ENOTFOUND") || error.message.includes("ETIMEDOUT")) {
      console.log("💡 Possible solutions:");
      console.log("   1. Check your internet connection");
      console.log("   2. Verify the cluster URL is correct");
      console.log("   3. Make sure your IP is whitelisted in MongoDB Atlas Network Access");
      console.log("   4. Try whitelisting 0.0.0.0/0 (allow from anywhere) for testing");
    } else if (error.message.includes("ECONNREFUSED")) {
      console.log("💡 Possible solutions:");
      console.log("   1. Make sure MongoDB is running locally");
      console.log("   2. Check if MongoDB service is started");
      console.log("   3. Verify the connection string uses correct port (default: 27017)");
    } else {
      console.log("💡 General troubleshooting:");
      console.log("   1. Double-check your MONGODB_URI in server/.env");
      console.log("   2. Make sure the connection string format is correct");
      console.log("   3. For Atlas: mongodb+srv://username:password@cluster.mongodb.net/dbname");
      console.log("   4. For Local: mongodb://localhost:27017/dbname");
    }

    console.log("\n📖 For detailed setup instructions, see:");
    console.log("   - MONGODB_SETUP_GUIDE.md");
    console.log("   - server/README_MONGODB.md\n");

    process.exit(1);
  }
};

testConnection();
