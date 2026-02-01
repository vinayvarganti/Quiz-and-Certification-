
const mongoose = require('mongoose');

const checkLocal = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/test_db', {
        serverSelectionTimeoutMS: 2000
    });
    console.log("LOCAL_MONGO_SUCCESS");
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.log("LOCAL_MONGO_FAIL");
    process.exit(1);
  }
};

checkLocal();
