import mongoose, { Schema, Document, Model } from "mongoose";

export interface IEnquiry extends Document {
  fullName: string;
  countryCode: string;
  contactNumber: string;
  email: string;
  dateOfTravel: string;
  numberOfPeople: number;
  hotelCategory: "Standard" | "Deluxe" | "Luxury";
  numberOfChildren: number;
  createdAt: Date;
}

const enquirySchema = new Schema<IEnquiry>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    countryCode: {
      type: String,
      required: true,
    },

    contactNumber: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    dateOfTravel: {
      type: String,
      required: true,
    },

    numberOfPeople: {
      type: Number,
      required: true,
      min: 1,
    },

    hotelCategory: {
      type: String,
      enum: ["Standard", "Deluxe", "Luxury"],
      required: true,
    },

    numberOfChildren: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Enquiry: Model<IEnquiry> =
  mongoose.models.Enquiry ||
  mongoose.model<IEnquiry>("Enquiry", enquirySchema);

export default Enquiry;