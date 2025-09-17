import mongoose, { Schema, models } from "mongoose";

const ReservationSchema = new Schema(
  {
    reservationId: {
      type: String,
      required: true,
    },
    userId: {
      type: String,
      required: true,
    },
    accomodationId: {
      type: String,
      required: true,
    },
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: false,
    },
    date: {
      type: Object,
      required: true,
    },
    note: {
      type: String,
      required: false,
    },
    paymentType: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Reservation = models.Reservation || mongoose.model("Reservation", ReservationSchema);
export default Reservation;
