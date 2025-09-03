import mongoose, {connect} from "mongoose";

export const ConnectMongoDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo DB connected");
  } catch (err) {
    console.log(err)
    console.log("DB Connection Errro: ");
  }
};