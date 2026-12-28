type ValidateFileRet = {
  isOk: boolean;
  error: string | null;
};

export function validateFile(
  fileType: "image" | "video",
  file: File,
): ValidateFileRet {
  // First validate if fileType allowed is image
  const VALID_TYPES = ["image/jpeg", "image/webp", "image/png", "image/jpg"];

  const status: ValidateFileRet = {
    isOk: true,
    error: null,
  };

  const setError = (str: string) => {
    status.error = str;
    status.isOk = false;
  };

  if (fileType == "image") {
    // return and setError when selected file is not image
    if (!file.type.startsWith("image/")) {
      setError("Please upload image file");
    }

    if (!VALID_TYPES.includes(file.type)) {
      setError("Allowed image types are jpeg,webp,png and jpg");
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size cannot exceed 5MB");
    }

    // If allowed file type is vidoe
  } else if (fileType == "video") {
    // return and setError if selected file is not video type
    if (!file.type.startsWith("video/")) {
      setError("Please upload video file");
    }

    if (file.size > 100 * 1024 * 1024) {
      setError("Video size cannot exceed 100MB");
    }
  }

  return status;
}
