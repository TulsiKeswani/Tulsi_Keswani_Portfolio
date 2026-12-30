import mongoose from "mongoose";

const { Schema, model } = mongoose;
const text = (maxlength) => ({ type: String, required: true, trim: true, maxlength });

export const Project = model(
  "Project",
  new Schema({
    slug: { type: String, required: true, unique: true },
    order: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    title: text(120),
    tagline: text(200),
    points: [String],
    tech: [String],
    image: String,
    links: [{ _id: false, label: String, url: String }],
  }),
);

export const Message = model(
  "Message",
  new Schema(
    {
      name: { ...text(80), required: "Please add your name." },
      email: {
        ...text(160),
        required: "Please add your email.",
        lowercase: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "That email doesn't look right."],
      },
      message: {
        ...text(4000),
        required: "Please write a message.",
        minlength: [10, "Please write at least 10 characters."],
      },
    },
    { timestamps: true },
  ),
);
