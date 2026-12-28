import { ImageKitProvider } from "@imagekit/next";
import React from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ImageKitProvider
      urlEndpoint={process.env.NEXT_PUBLIC_IMAGEKIT_ENDPOINT as string}
    >
      {children}
    </ImageKitProvider>
  );
}
