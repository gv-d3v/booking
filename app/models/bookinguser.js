import mongoose, { Schema, models } from "mongoose";

const bookingUserSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    images: {
      type: Array,
      required: false,
    },
    role: {
      type: String,
      required: false,
    },
  },
  { timestamps: true }
);

const BookingUser = models.BookingUser || mongoose.model("BookingUser", bookingUserSchema);
export default BookingUser;
