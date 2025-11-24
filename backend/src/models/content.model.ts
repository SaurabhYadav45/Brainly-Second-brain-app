import { model, Schema, Document, Types } from "mongoose";

export interface IContent extends Document {
  title: string;
  type: "tweet" | "video" | "article" | "document" | "notes"|"blog";
  link?: string;
  tags?: string[];
  userId: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const ContentSchema = new Schema<IContent>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["tweet", "video", "article", "notes"],
      required: true,
    },
    link: {
      type: String,
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true, // ✅ auto-adds createdAt & updatedAt
  }
);

const ContentModel = model<IContent>("Content", ContentSchema);
export default ContentModel;
