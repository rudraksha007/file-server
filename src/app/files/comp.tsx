'use client';
import { ArrowLeft, File } from "lucide-react";
import { useState } from "react";

export default function FileClient({ files }: { files: string[] }) {
    const [currentFile, setCurrentFile] = useState<string | null>(null);
    return (
        currentFile ? <Player file={currentFile} setFile={setCurrentFile} /> : (
            <div className="container mx-auto px-4 py-4 sm:py-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">Files</h1>
                <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {files.map((file) => {
                        return (
                            <div
                                key={file}
                                onClick={() => {
                                    setCurrentFile(file);
                                }}
                                className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg cursor-pointer border border-gray-200 active:scale-95 transition-transform"
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <File className="w-5 h-5 text-blue-500" />
                                    </div>
                                    <span className="text-gray-700 font-medium truncate text-sm sm:text-base">{file}</span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        )
    )
}

function Player({ file, setFile }: { file: string, setFile: (file: string | null) => void }) {
    if (!file) return null;
    return (
        <div className="h-screen w-screen flex flex-col bg-black">
            <button
                onClick={() => setFile(null)}
                className="absolute top-4 left-4 z-10 bg-black bg-opacity-50 text-white p-3 sm:p-2 rounded-full hover:bg-opacity-70 transition-opacity touch-manipulation"
            >
                <div className="flex gap-2">
                    <ArrowLeft className="w-6 h-6 sm:w-5 sm:h-5" />
                    <span>{file}</span>
                </div>
            </button>
            <video
                className="w-full h-full object-contain sm:object-cover"
                controls
                autoPlay
                playsInline
                preload="metadata"
            >
                <source src={`files/${file}`} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
        </div>
    )
}