import { model, Schema } from "mongoose";

const BlogSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    content: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    dat: {
      type: Date,
      required: true,
      default: new Date(),
    },
  },
  { timestamps: true }
);
const Blog = model("Blog", BlogSchema);
export default Blog;
