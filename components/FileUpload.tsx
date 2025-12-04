"use client";

import { useState, useRef } from "react";
import { Upload, FileText, X } from "lucide-react";
import { twMerge } from "tailwind-merge";

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
}

export function FileUpload({ onFileSelect }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.type === "application/pdf") {
      setSelectedFile(file);
      onFileSelect(file);
    } else {
      alert("Please upload a PDF file.");
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    onFileSelect(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="w-full">
      <div
        className={twMerge(
          "relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-black bg-white transition-all duration-300 ease-in-out cursor-pointer overflow-hidden group",
          dragActive
            ? "bg-yellow-50 border-solid scale-[1.01]"
            : "hover:bg-gray-50",
          selectedFile ? "border-solid bg-green-50" : ""
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !selectedFile && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept=".pdf"
          onChange={handleChange}
        />

        {selectedFile ? (
          <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300 w-full p-6">
            <div className="p-4 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-none mb-4">
              <FileText className="w-8 h-8 text-black" />
            </div>
            <p className="text-lg font-bold text-black mb-1 font-mono break-all text-center max-w-full">
              {selectedFile.name}
            </p>
            <p className="text-sm text-gray-600 font-mono border-t-2 border-black pt-2 mt-2">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeFile();
              }}
              className="absolute top-3 right-3 p-1.5 bg-red-500 text-white border-2 border-black hover:bg-red-600 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[2px] active:shadow-none"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center p-6">
            <div className="p-4 bg-black text-white border-2 border-black mb-4 group-hover:-translate-y-1 transition-transform duration-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
              <Upload className="w-6 h-6" />
            </div>
            <p className="text-lg font-bold text-black mb-2">
              Drop your resume here
            </p>
            <p className="text-sm text-gray-500 font-mono">
              or click to browse (PDF only)
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
