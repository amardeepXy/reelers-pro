"use client";

import { PostForm } from "../components/PostForm";

export default function PostPage() {
  return (
    <div className="flex min-h-screen flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full flex-col items-center justify-between py-10 px-16 bg-white dark:bg-black sm:items-start">
        {/* Header */}
        <div className="flex flex-col items-center gap-6 sm:items-start">
          <h1 className="text-xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-2xl">
            Post Page
          </h1>  
        </div>

<PostForm />
        
      </main>
    </div>
  );
}