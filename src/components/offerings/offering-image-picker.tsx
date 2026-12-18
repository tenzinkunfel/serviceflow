"use client";

import { useState, useRef, useEffect } from "react";
import { Camera, Upload, X, RefreshCw, Image as ImageIcon, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { processAndStripImageFile, captureFrameFromVideo } from "@/lib/media/image-upload";

interface OfferingImagePickerProps {
  value: string;
  onChange: (nextUrl: string) => void;
}

export function OfferingImagePicker({ value, onChange }: OfferingImagePickerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mobileCameraRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, []);

  const handleSelectedFile = async (file?: File | null) => {
    if (!file) return;
    setErrorMsg(null);
    setIsProcessing(true);
    try {
      const cleanDataUrl = await processAndStripImageFile(file, 800);
      onChange(cleanDataUrl);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Could not process image");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleOpenCamera = async () => {
    setErrorMsg(null);

    // If mediaDevices is not available (e.g. non-secure context or unsupported), fall back to native capture input
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      mobileCameraRef.current?.click();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);

      // Attach stream once video element mounts
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 50);
    } catch {
      // Fallback to native device camera picker if webcam permission denied or absent
      mobileCameraRef.current?.click();
    }
  };

  const handleCaptureSnapshot = () => {
    if (!videoRef.current) return;
    try {
      const dataUrl = captureFrameFromVideo(videoRef.current, 800);
      onChange(dataUrl);
      stopCameraStream();
      setCameraOpen(false);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Could not capture photo");
    }
  };

  const handleCloseCamera = () => {
    stopCameraStream();
    setCameraOpen(false);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-foreground">Offering photo</label>
        <button
          type="button"
          onClick={() => setShowUrlInput((prev) => !prev)}
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <Link2 className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>{showUrlInput ? "Hide URL input" : "Use image URL"}</span>
        </button>
      </div>

      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          handleSelectedFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <input
        ref={mobileCameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => {
          handleSelectedFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      {/* Live Camera Viewfinder */}
      {cameraOpen ? (
        <div className="rounded-[12px] border border-border bg-black overflow-hidden space-y-0">
          <div className="relative aspect-video bg-black flex items-center justify-center">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-3 bg-card border-t border-border flex items-center justify-between gap-2">
            <Button type="button" variant="outline" size="sm" onClick={handleCloseCamera}>
              Cancel
            </Button>
            <Button type="button" size="sm" onClick={handleCaptureSnapshot} className="gap-1.5">
              <Camera className="w-4 h-4" strokeWidth={1.5} />
              Capture photo
            </Button>
          </div>
        </div>
      ) : value ? (
        /* Preview State */
        <div className="relative rounded-[12px] border border-border bg-secondary/40 p-3 flex items-center gap-4">
          <div className="w-20 h-20 rounded-[8px] overflow-hidden border border-border bg-card shrink-0">
            <img src={value} alt="Offering preview" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0 space-y-2">
            <p className="text-xs font-medium text-foreground">Photo ready</p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                className="gap-1.5 text-xs"
              >
                <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.5} />
                Replace
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleOpenCamera}
                className="gap-1.5 text-xs"
              >
                <Camera className="w-3.5 h-3.5" strokeWidth={1.5} />
                Retake
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onChange("")}
                className="gap-1 text-xs text-muted-foreground hover:text-destructive"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                Remove
              </Button>
            </div>
          </div>
        </div>
      ) : (
        /* Dropzone + Camera & Upload Triggers */
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleSelectedFile(e.dataTransfer.files?.[0]);
          }}
          className={`rounded-[12px] border border-dashed p-5 text-center space-y-3 transition-colors ${
            isDragging
              ? "border-foreground bg-secondary/70"
              : "border-border bg-secondary/30 hover:border-foreground/30"
          }`}
        >
          <div className="w-9 h-9 mx-auto rounded-[8px] bg-card border border-border flex items-center justify-center">
            <ImageIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
          </div>

          <div className="space-y-0.5">
            <p className="text-xs font-medium text-foreground">
              {isProcessing ? "Optimizing photo" : "Click a photo or upload an image"}
            </p>
            <p className="text-xs text-muted-foreground">
              JPG, PNG, or WebP up to 5 MB · Metadata stripped automatically
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isProcessing}
              onClick={() => fileInputRef.current?.click()}
              className="gap-1.5"
            >
              <Upload className="w-3.5 h-3.5" strokeWidth={1.5} />
              Upload photo
            </Button>

            <Button
              type="button"
              variant="default"
              size="sm"
              disabled={isProcessing}
              onClick={handleOpenCamera}
              className="gap-1.5"
            >
              <Camera className="w-3.5 h-3.5" strokeWidth={1.5} />
              Take photo
            </Button>
          </div>
        </div>
      )}

      {/* Optional Fallback URL Input */}
      {showUrlInput && (
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://images.unsplash.com/..."
          aria-label="Photo image URL"
        />
      )}

      {errorMsg && <p className="text-xs text-destructive">{errorMsg}</p>}
    </div>
  );
}
