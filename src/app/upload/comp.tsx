'use client';
import { CloudUpload, Folder, File, X } from 'lucide-react';
import { useCallback, useState, type ChangeEvent } from 'react';

export default function UploadClient() {
    const [items, setItems] = useState<File[] | null>(null);
    const [dragOver, setDragOver] = useState(false);
    const [progress, setProgress] = useState(0);
    const [uploading, setUploading] = useState(false);

    const onFilesSelected = useCallback((files: FileList | null) => {
        if (!files) return setItems(null);
        setItems(Array.from(files));
    }, []);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        onFilesSelected(e.target.files);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragOver(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length) {
            onFilesSelected(e.dataTransfer.files);
        }
    };

    const clear = () => setItems(null);

    const upload = async () => {
        if (!items || items.length === 0) return;

        const formData = new FormData();
        for (const file of items) {
            formData.append("files[]", file, file.webkitRelativePath);
        }

        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/upload", true);

        xhr.upload.onprogress = (event) => {
            if (event.lengthComputable) {
                const percent = Math.round((event.loaded / event.total) * 100);
                setProgress(percent);
            }
        };

        xhr.onloadstart = () => setUploading(true);
        xhr.onloadend = () => setUploading(false);

        xhr.onload = () => {
            if (xhr.status === 200) {
                alert("✅ Upload complete!");
                setProgress(100);
            } else {
                alert("❌ Upload failed.");
            }
        };

        xhr.send(formData);
    };
    return (
        <div className="container mx-auto px-4 py-6 sm:py-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">Upload</h1>

            <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`bg-white rounded-lg shadow-md p-6 border border-gray-200 transition-all ${dragOver ? 'ring-2 ring-blue-300' : ''}`}
            >
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <CloudUpload className="w-6 h-6 text-blue-500" />
                        </div>
                        <div>
                            <div className="text-gray-700 font-medium">Select files or a folder</div>
                            <div className="text-xs text-gray-500">You can choose individual files or pick a folder (supported in many browsers).</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <label className="inline-flex items-center gap-2 cursor-pointer bg-gray-50 border border-gray-200 px-3 py-2 rounded-md text-sm hover:bg-gray-100">
                            <input
                                type="file"
                                onChange={handleInputChange}
                                className="hidden"
                                multiple
                                webkitdirectory="true"
                                directory="true"
                            />
                            <span className="text-sm">Choose</span>
                        </label>

                        <button
                            onClick={upload}
                            disabled={uploading}
                            className={`px-4 py-2 rounded-md text-sm ${uploading ? 'bg-gray-400 text-white cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                        >
                            {uploading ? `Uploading ${progress}%` : 'Upload'}
                        </button>
                    </div>
                </div>

                { /* Progress bar */ }
                {uploading && (
                    <div className="mt-4">
                        <div className="w-full bg-gray-200 rounded h-2 overflow-hidden">
                            <div className="bg-blue-600 h-2" style={{ width: `${progress}%` }} />
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{progress}%</div>
                    </div>
                )}

                <div className="border border-dashed border-gray-200 rounded-md p-4 text-center text-sm text-gray-500">
                    {items && items.length > 0 ? (
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <div className="text-sm text-gray-700 font-medium">{items.length} item(s) selected</div>
                                <div className="flex items-center gap-2">
                                    <button onClick={clear} className="text-xs text-red-500 inline-flex items-center gap-1">
                                        <X className="w-4 h-4" /> Clear
                                    </button>
                                </div>
                            </div>

                            {items.length > 50 ? (
                                <div className="py-8 text-gray-500 text-sm">
                                    There are {items.length} files selected — can't show all of them.
                                </div>
                            ) : (
                                <div className="grid gap-2 max-h-44 overflow-auto">
                                    {items.map((f, i) => (
                                        <div key={i} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                                            <div className="flex items-center gap-2">
                                                <div className="w-7 h-7 bg-blue-100 rounded flex items-center justify-center">
                                                    {f.type.startsWith('image') || f.type.startsWith('video') ? (
                                                        <File className="w-4 h-4 text-blue-500" />
                                                    ) : (
                                                        <Folder className="w-4 h-4 text-blue-500" />
                                                    )}
                                                </div>
                                                <div className="text-sm text-gray-700 truncate max-w-xs">{f.webkitRelativePath || f.name}</div>
                                            </div>
                                            <div className="text-xs text-gray-500">{formatBytes(f.size)}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="py-8 text-gray-400">Drop files here or use the Choose button to select files / folders.</div>
                    )}
                </div>
            </div>
        </div>
    );
}

function formatBytes(bytes: number) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}
