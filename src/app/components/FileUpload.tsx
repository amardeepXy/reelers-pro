"use client"; // This component must be a client component

import { validateFile } from "@/utility/imagekit";
import {
  ImageKitAbortError,
  ImageKitInvalidRequestError,
  ImageKitServerError,
  ImageKitUploadNetworkError,
  upload,
} from "@imagekit/next";
import { ImageIcon, Upload, Video } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

type FileUploadProps = {
  fileType: "video" | "image";
};

// UploadExample component demonstrates file uploading using ImageKit's Next.js SDK.
const FileUpload = ({ fileType }: FileUploadProps) => {
  // State to keep track of the current upload progress (percentage)
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Create a ref for the file input element to access its files easily
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Create an AbortController instance to provide an option to cancel the upload if needed.
  const abortController = new AbortController();

  /**
   * Authenticates and retrieves the necessary upload credentials from the server.
   *
   * This function calls the authentication API endpoint to receive upload parameters like signature,
   * expire time, token, and publicKey.
   *
   * @returns {Promise<{signature: string, expire: string, token: string, publicKey: string}>} The authentication parameters.
   * @throws {Error} Throws an error if the authentication request fails.
   */
  const authenticator = async (): Promise<{
    signature: string;
    expire: number;
    token: string;
    publicKey: string;
  }> => {
    try {
      // Perform the request to the upload authentication endpoint.
      const response = await fetch("/api/upload-auth");
      if (!response.ok) {
        // If the server response is not successful, extract the error text for debugging.
        const errorText = await response.text();
        throw new Error(
          `Request failed with status ${response.status}: ${errorText}`,
        );
      }

      // Parse and destructure the response JSON for upload credentials.
      const data = await response.json();
      const { signature, expire, token, publicKey } = data;
      return { signature, expire, token, publicKey };
    } catch (error) {
      // Log the original error for debugging before rethrowing a new error.
      throw new Error("Authentication request failed");
    }
  };

  /**
   * Handles the file upload process.
   *
   * This function:
   * - Validates file selection.
   * - Retrieves upload authentication credentials.
   * - Initiates the file upload via the ImageKit SDK.
   * - Updates the upload progress.
   * - Catches and processes errors accordingly.
   */
  const handleUpload = async () => {
    // Access the file input element using the ref
    const fileInput = fileInputRef.current;
    if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
      setError("Please select a file to upload");
      return;
    }

    // Extract the first file from the file input
    const file = fileInput.files[0];

    // Validate selected file
    const valdRes = validateFile(fileType, file);
    if (!valdRes.isOk) {
      setError(valdRes.error);
      return;
    }

    // Retrieve authentication parameters for the upload.
    let authParams;
    try {
      authParams = await authenticator();
    } catch (authError) {
      if (typeof authError == "object" && authError && "message" in authError) {
        setError(authError.message as string);
        return;
      }

      setError("Login is required");
      return;
    }
    const { signature, expire, token, publicKey } = authParams;

    // Call the ImageKit SDK upload function with the required parameters and callbacks.
    try {
      const uploadResponse = await upload({
        // Authentication parameters
        expire,
        token,
        signature,
        publicKey,
        file,
        fileName: file.name, // Optionally set a custom file name
        // Progress callback to update upload progress state
        onProgress: (event) => {
          setProgress((event.loaded / event.total) * 100);
        },
        // Abort signal to allow cancellation of the upload if needed.
        abortSignal: abortController.signal,
      });
      console.log("Upload response:", uploadResponse);
    } catch (error) {
      // Handle specific error types provided by the ImageKit SDK.
      if (error instanceof ImageKitAbortError) {
        console.error("Upload aborted:", error.reason);
      } else if (error instanceof ImageKitInvalidRequestError) {
        console.error("Invalid request:", error.message);
      } else if (error instanceof ImageKitUploadNetworkError) {
        console.error("Network error:", error.message);
      } else if (error instanceof ImageKitServerError) {
        console.error("Server error:", error.message);
      } else {
        // Handle any other errors that may occur.
        console.error("Upload error:", error);
      }

      if (error instanceof Error) setError(error.message);
    }
  };

  return (
    <div className="bg-background rounded-xl w-full max-w-xl">
      <div className=" rounded-2xl border-rose-100 p-5 shadow-sm sm:p-7">
        {/* <div className="mb-6 flex items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
            {fileType === "image" ? (
              <ImageIcon aria-hidden="true" size={23} />
            ) : (
              <Video aria-hidden="true" size={23} />
            )}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground/90">
              Upload a {fileType}
            </h2>
            <p className="mt-1 text-sm text-foreground/70">
              Choose a {fileType} from your device to get started.
            </p>
          </div>
        </div> */}

        {fileInputRef.current &&
          fileInputRef.current.files &&
          fileInputRef.current.files[0] && (
            <div className="mb-5 overflow-hidden rounded-xl border border-zinc-200 bg-background/90 text-center text-sm text-foreground/70">
              <Image
                src={URL.createObjectURL(fileInputRef.current.files[0])}
                alt="Preview"
                width={300}
                height={300}
                className="mx-auto max-h-72 w-full object-contain"
              />
            </div>
          )}

        <label className="block cursor-pointer rounded-xl border-dashed border-rose-200 bg-background/60 p-5 transition-colors hover:border-rose-400 hover:bg-background/1 sm:p-6">
          <span className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground/90">
            <Upload aria-hidden="true" className="text-rose-600" size={18} />
            Select {fileType}
          </span>
          <input
            type="file"
            ref={fileInputRef}
            className="block w-full cursor-pointer text-sm text-foreground/80 file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-rose-600 file:px-4 file:py-2 file:font-medium file:text-white hover:file:bg-rose-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-2"
          />
        </label>

        <button
          type="button"
          className="mt-5 w-full rounded-xl bg-foreground text-background px-4 py-3 text-sm font-semibold shadow-sm transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-2"
          onClick={handleUpload}
        >
          Upload {fileType}
        </button>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {progress != 0 && (
          <div className="mt-5">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-medium text-zinc-700">Upload progress</span>
              <span className="text-zinc-500">{Math.round(progress)}%</span>
            </div>
            <progress
              className="h-2 w-full overflow-hidden rounded-full accent-rose-600"
              value={progress}
              max={100}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
