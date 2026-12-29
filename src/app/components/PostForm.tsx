"use cleient";

import { useForm } from "react-hook-form";
import FileUpload from "./FileUpload";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiClient } from "@/lib/api-client";
import { useState } from "react";

const uploadFileSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
})

export function PostForm(){
    
    const [error, setError] = useState<string | null>(null);

    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: zodResolver(uploadFileSchema),
        defaultValues: {
            title: "",
            description: "",
        }
    })

    const onSubmit = async (data: any) => {
       try {
        await apiClient.createVideo(data); 
       } catch (error) {
       setError("Failed to create video. Please try again."); 
       } 
    }


    return (
        <div className="flex min-h-screen flex-col flex-1 items-center px-4 py-4 bg-zinc-50 font-sans dark:bg-black w-full">
            
          <FileUpload fileType="video" /> 

          <form className="mt-6 w-full max-w-xl space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-foreground/90">
                Title
              </label>
              <input
                type="text"
                id="title"
                {...register("title")}
                name="title"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-rose-500 px-3 py-2 text-foreground focus:ring focus:ring-rose-500 focus:ring-opacity-50 sm:text-sm"
                placeholder="Enter title"
              />
                {errors.title && (
                  <p className="mt-1 text-sm text-rose-600">{errors.title.message}</p>
                )}
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-foreground/90">
                Description
              </label>
              <textarea
                id="description"
                rows={4}
                {...register("description")} 
                name="description"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-rose-500 focus:ring text-foreground px-3 py-2 focus:ring-rose-500 focus:ring-opacity-50 sm:text-sm"
                placeholder="Enter description"
              ></textarea>
              {errors.description && (
                <p className="mt-1 text-sm text-rose-600">{errors.description.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
            >
              Submit
            </button>
          </form>
        </div>
    )
}

