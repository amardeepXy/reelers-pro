import { models, model, Schema, Document, Model } from "mongoose";

export const VIDEO_DIMENTSIONS = {
  width: 1080,
  height: 1920,
} as const;

export interface IVideoModel extends Document {
  title: string;
  description: string;
  owner: Schema.Types.ObjectId | string;
  videoUrl: string;
  thumbnailUrl: string;
  controls: boolean;
  transformation?: {
    height: number;
    width: number;
    quality: number;
  };
}

const videoSchema = new Schema<IVideoModel>(
  {
    title: {
      type: String,
      required: true,
      maxLength: 1000,
    },
    description: {
      type: String,
      required: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    videoUrl: {
      type: String,
      required: true,
    },
    thumbnailUrl: {
      type: String,
      required: true,
    },
    controls: {
      type: Boolean,
      default: true,
    },
    transformation: {
      height: {
        type: Number,
        default: VIDEO_DIMENTSIONS.height,
      },
      width: {
        type: Number,
        default: VIDEO_DIMENTSIONS.width,
      },
      quality: {
        type: Number,
        min: 1,
        max: 100,
      },
    },
  },
  { timestamps: true },
);

export const Video =
  (models?.Video as Model<IVideoModel>) ||
  model<IVideoModel>("Video", videoSchema);
