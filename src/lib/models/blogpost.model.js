import mongoose from "mongoose";

const blogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    summary: { type: String, default: "" },
    category: { type: String, required: true, trim: true },
    // A post appears in public search only after it is explicitly published.
    published: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.models.BlogPost ||
  mongoose.model("BlogPost", blogPostSchema);
