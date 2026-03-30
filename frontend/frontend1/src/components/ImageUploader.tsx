import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  imagePreview: string | null;
  onClear: () => void;
}

const ImageUploader = ({ onImageSelect, imagePreview, onClear }: ImageUploaderProps) => {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (file.type.startsWith("image/")) onImageSelect(file);
    },
    [onImageSelect]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  if (imagePreview) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden rounded-xl border border-border"
      >
        <img
          src={imagePreview}
          alt="Preview"
          className="mx-auto max-h-80 w-full object-contain bg-muted/30"
        />
        <button
          onClick={onClear}
          className="absolute right-3 top-3 rounded-full bg-foreground/70 p-1.5 text-background transition hover:bg-foreground/90"
        >
          <X className="h-4 w-4" />
        </button>
      </motion.div>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={onDrop}
      onClick={() => inputRef.current?.click()}
      className={`upload-zone flex cursor-pointer flex-col items-center justify-center gap-4 px-6 py-16 ${
        dragOver ? "drag-over" : ""
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
      <motion.div
        animate={{ y: dragOver ? -4 : 0 }}
        className="rounded-2xl bg-primary/10 p-4"
      >
        <Upload className="h-8 w-8 text-primary" />
      </motion.div>
      <div className="text-center">
        <p className="text-sm font-medium text-foreground">
          Drop your image here or{" "}
          <span className="text-primary underline underline-offset-2">browse</span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          PNG, JPG, WEBP up to 10MB
        </p>
      </div>
    </div>
  );
};

export default ImageUploader;
