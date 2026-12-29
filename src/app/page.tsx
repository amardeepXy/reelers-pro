import { Video } from "@/features/video/model";
import Image from "next/image";
import {Video as IKVideo} from "@imagekit/next"

export default async function Home() {

  const videos = await Video.find();

  return (
    <div className="flex min-h-screen flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full flex-col items-center justify-between py-10 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 sm:items-start">
          <h1 className="text-xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-2xl">
            Home 
          </h1>  
        </div>

        <div className="mt-12 flex w-full max-w-sm flex-col gap-4">
          {videos.map((video) => (
            <div>
              <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">
                {video.title}
              </h2>
            <IKVideo
              key={video.id}
              path={video.videoUrl}
              transformation={[{ height: "300", width: "300" }]}
              className="rounded-lg"
            />
          </div>))}
        </div>
          </main>
    </div>
  );
}
