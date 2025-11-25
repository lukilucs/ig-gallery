import React from "react";

export default function CustomVideoPlayer({ src }: any) {
  return (
    <div className="w-full max-w-xl mx-auto my-8">
      <video
        src={src}
        className="w-full rounded-xl shadow-lg"
        controls
        loop
        muted
        playsInline
        preload="metadata"
      >
        Tu navegador no soporta el tag de video.
      </video>
    </div>
  );
}
