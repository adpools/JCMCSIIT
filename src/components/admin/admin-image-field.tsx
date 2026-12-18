"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
    AlertCircle,
    CheckCircle2,
    ChevronDown,
    ChevronUp,
    ImageOff,
    Images,
    Loader2,
    Replace,
    Trash2,
    Upload,
} from "lucide-react";
import { MediaPickerModal } from "./media-picker-modal";
import {
    AdminImagePreviewModal,
    type AdminPreviewImageData,
} from "./admin-image-preview";
import type { MediaPickerAsset } from "@/actions/cms";

export type AdminImageBucketId = "cms-media" | "galleries" | "faculty-profiles";

export interface UploadedImageMedia {
    id: string;
    bucket_id: string;
    storage_path: string;
    public_url: string;
    original_filename: string;
    mime_type: string;
    size_bytes: number;
    width: number | null;
    height: number | null;
    alt_text: string | null;
    caption: string | null;
    created_at: string;
}

export interface AdminImageDetailField {
    value: string;
    onChange: (value: string) => void;
    label?: string;
    placeholder?: string;
}

export interface AdminImageFieldProps {
    label?: string;
    value: string;
    onChange: (url: string, uploadedAsset?: UploadedImageMedia | MediaPickerAsset) => void;
    bucketId?: AdminImageBucketId;
    allowedBuckets?: readonly string[];
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    inputName?: string;
    compact?: boolean;
    modalTitle?: string;
    details?: {
        title?: AdminImageDetailField;
        altText?: AdminImageDetailField;
        caption?: AdminImageDetailField;
        description?: AdminImageDetailField;
    };
    allowUploadDetails?: boolean;
}

const ALLOWED_IMAGE_MIMES = new Set([
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
]);

const ALLOWED_IMAGE_EXT_RE = /\.(jpe?g|png|webp)$/i;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB (matches BUCKET_POLICIES)

function normalizePreviewUrl(raw: string): string {
    const trimmed = (raw || "").trim();
    if (!trimmed) return "";
    if (trimmed.startsWith("blob:") || trimmed.startsWith("data:")) return trimmed;
    return trimmed.replace(/ /g, "%20");
}

function getDisplayFilename(url: string): string {
    const trimmed = (url || "").trim();
    if (!trimmed) return "";
    try {
        const clean = trimmed.split("?")[0].split("#")[0];
        const parts = clean.split("/");
        return decodeURIComponent(parts[parts.length - 1] || trimmed);
    } catch {
        return trimmed;
    }
}

export function AdminImageField({
    label,
    value,
    onChange,
    bucketId = "cms-media",
    allowedBuckets,
    placeholder = "https://... or /images/...",
    disabled = false,
    required = false,
    inputName,
    compact = false,
    modalTitle,
    details,
    allowUploadDetails = true,
}: AdminImageFieldProps) {
    const fileInputId = useId();
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const activeObjectUrlRef = useRef<string | null>(null);

    const [isPickerOpen, setIsPickerOpen] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
    const [previewError, setPreviewError] = useState(false);
    const [statusMessage, setStatusMessage] = useState<{
        type: "success" | "error";
        text: string;
    } | null>(null);
    const [previewModalData, setPreviewModalData] =
        useState<AdminPreviewImageData | null>(null);

    const hasBoundDetails = Boolean(
        details?.title || details?.altText || details?.caption || details?.description
    );
    const [showDetails, setShowDetails] = useState(false);
    const [localAltText, setLocalAltText] = useState("");
    const [localCaption, setLocalCaption] = useState("");

    useEffect(() => {
        return () => {
            if (activeObjectUrlRef.current) {
                URL.revokeObjectURL(activeObjectUrlRef.current);
                activeObjectUrlRef.current = null;
            }
        };
    }, []);

    const effectivePreviewUrl = normalizePreviewUrl(localPreviewUrl || value);
    const hasImage = Boolean((value || "").trim());

    const clearLocalObjectUrl = () => {
        if (activeObjectUrlRef.current) {
            URL.revokeObjectURL(activeObjectUrlRef.current);
            activeObjectUrlRef.current = null;
        }
        setLocalPreviewUrl(null);
    };

    const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        // Reset input so choosing the same file again still triggers onChange
        e.target.value = "";
        if (!file || disabled) return;

        setStatusMessage(null);

        const mimeValid = file.type ? ALLOWED_IMAGE_MIMES.has(file.type.toLowerCase()) : false;
        const extValid = ALLOWED_IMAGE_EXT_RE.test(file.name);
        if (!mimeValid && !extValid) {
            setStatusMessage({
                type: "error",
                text: "Unsupported image format. Please select a JPG, JPEG, PNG, or WEBP file.",
            });
            return;
        }

        if (file.size === 0) {
            setStatusMessage({
                type: "error",
                text: "The selected image file is empty.",
            });
            return;
        }

        if (file.size > MAX_IMAGE_BYTES) {
            setStatusMessage({
                type: "error",
                text: "Image exceeds the 5 MB maximum upload limit.",
            });
            return;
        }

        // Show immediate local preview before upload finishes
        clearLocalObjectUrl();
        const objUrl = URL.createObjectURL(file);
        activeObjectUrlRef.current = objUrl;
        setLocalPreviewUrl(objUrl);
        setPreviewError(false);
        setIsUploading(true);
        setUploadProgress(5);

        const formData = new FormData();
        formData.append("file", file);
        formData.append("bucket_id", bucketId);

        const altToSend = (details?.altText?.value ?? localAltText).trim();
        const captionToSend = (details?.caption?.value ?? localCaption).trim();
        if (altToSend) formData.append("alt_text", altToSend);
        if (captionToSend) formData.append("caption", captionToSend);

        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/admin/media/upload", true);

        xhr.upload.onprogress = (ev) => {
            if (ev.lengthComputable && ev.total > 0) {
                const pct = Math.min(95, Math.round((ev.loaded / ev.total) * 100));
                setUploadProgress(pct);
            }
        };

        xhr.onload = () => {
            setIsUploading(false);
            setUploadProgress(100);
            try {
                const json = JSON.parse(xhr.responseText) as {
                    ok?: boolean;
                    deduplicated?: boolean;
                    message?: string;
                    error?: string;
                    media?: UploadedImageMedia;
                };

                if (xhr.status >= 200 && xhr.status < 300 && json.ok && json.media?.public_url) {
                    clearLocalObjectUrl();
                    setPreviewError(false);
                    onChange(json.media.public_url, json.media);
                    setStatusMessage({
                        type: "success",
                        text: json.deduplicated
                            ? "Reused existing identical image from Media Library."
                            : "Image uploaded to Media Library. Save record to persist.",
                    });
                } else {
                    clearLocalObjectUrl();
                    setStatusMessage({
                        type: "error",
                        text:
                            json.error ||
                            (xhr.status === 403
                                ? "Your role does not have permission to upload images."
                                : "Image upload failed."),
                    });
                }
            } catch {
                clearLocalObjectUrl();
                setStatusMessage({
                    type: "error",
                    text: "Unexpected server response while uploading image.",
                });
            }
        };

        xhr.onerror = () => {
            setIsUploading(false);
            clearLocalObjectUrl();
            setStatusMessage({
                type: "error",
                text: "Network error while uploading image.",
            });
        };

        xhr.send(formData);
    };

    const handleRemove = () => {
        if (disabled || isUploading) return;
        clearLocalObjectUrl();
        setPreviewError(false);
        setStatusMessage(null);
        onChange("");
    };

    const previewBoxSize = compact ? "w-14 h-12" : "w-20 h-16";

    return (
        <div className="space-y-2">
            {label ? (
                <label
                    htmlFor={fileInputId}
                    className="block text-[11px] font-semibold text-zinc-300"
                >
                    {label}
                </label>
            ) : null}

            <input
                ref={fileInputRef}
                id={fileInputId}
                type="file"
                accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                disabled={disabled || isUploading}
                onChange={handleFileSelected}
                className="hidden"
            />

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
                {/* Preview Thumbnail */}
                <button
                    type="button"
                    disabled={!effectivePreviewUrl || previewError}
                    onClick={() => {
                        if (!effectivePreviewUrl || previewError) return;
                        setPreviewModalData({
                            url: effectivePreviewUrl,
                            title:
                                details?.title?.value ||
                                label ||
                                getDisplayFilename(value) ||
                                "Image Preview",
                            altText: details?.altText?.value || localAltText || undefined,
                            caption: details?.caption?.value || localCaption || undefined,
                        });
                    }}
                    title={
                        effectivePreviewUrl && !previewError
                            ? "Click to preview full image"
                            : "No image selected"
                    }
                    className={`relative ${previewBoxSize} rounded-lg bg-[#0B0D12] border border-white/[0.12] overflow-hidden shrink-0 flex items-center justify-center ${
                        effectivePreviewUrl && !previewError
                            ? "cursor-pointer hover:border-[#D4AF37]/70 transition-colors"
                            : "cursor-default"
                    }`}
                >
                    {effectivePreviewUrl && !previewError ? (
                        <>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                key={effectivePreviewUrl}
                                src={effectivePreviewUrl}
                                alt={details?.altText?.value || label || "Selected image preview"}
                                onError={() => setPreviewError(true)}
                                className="w-full h-full object-cover"
                            />
                            {isUploading ? (
                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                    <Loader2 className="w-4 h-4 text-[#D4AF37] animate-spin" />
                                </div>
                            ) : null}
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center text-zinc-500 gap-0.5 px-1">
                            <ImageOff className="w-3.5 h-3.5 text-zinc-600" />
                            <span className="text-[9px] font-mono leading-none">
                                {previewError ? "Invalid" : "No image"}
                            </span>
                        </div>
                    )}
                </button>

                {/* URL Input + Action Buttons */}
                <div className="flex-1 w-full min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                        <input
                            type="text"
                            name={inputName}
                            required={required}
                            disabled={disabled || isUploading}
                            value={value}
                            onChange={(e) => {
                                setPreviewError(false);
                                setStatusMessage(null);
                                onChange(e.target.value);
                            }}
                            placeholder={placeholder}
                            className={`flex-1 min-w-[140px] ${
                                compact ? "h-8 px-2.5" : "h-9 px-3"
                            } rounded-lg bg-[#0B0D12] border border-white/[0.1] focus:border-[#D4AF37] text-xs text-zinc-100 placeholder:text-zinc-600 font-mono outline-none`}
                        />

                        <button
                            type="button"
                            disabled={disabled || isUploading}
                            onClick={() => fileInputRef.current?.click()}
                            className={`inline-flex items-center gap-1.5 ${
                                compact ? "h-8 px-2.5" : "h-9 px-3"
                            } rounded-lg bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/35 text-[#E5C158] text-xs font-semibold shrink-0 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                            title={
                                hasImage
                                    ? "Upload a replacement image from your computer"
                                    : "Browse and upload an image from your computer"
                            }
                        >
                            {isUploading ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : hasImage ? (
                                <Replace className="w-3.5 h-3.5" />
                            ) : (
                                <Upload className="w-3.5 h-3.5" />
                            )}
                            <span>{hasImage ? "Replace" : "Browse / Upload"}</span>
                        </button>

                        <button
                            type="button"
                            disabled={disabled || isUploading}
                            onClick={() => setIsPickerOpen(true)}
                            className={`inline-flex items-center gap-1.5 ${
                                compact ? "h-8 px-2.5" : "h-9 px-3"
                            } rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-zinc-200 text-xs font-medium shrink-0 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                            title="Choose an existing image from Media Library"
                        >
                            <Images className="w-3.5 h-3.5 text-[#D4AF37]" />
                            <span>Library</span>
                        </button>

                        {hasImage && !disabled ? (
                            <button
                                type="button"
                                disabled={isUploading}
                                onClick={handleRemove}
                                className={`inline-flex items-center justify-center ${
                                    compact ? "h-8 px-2" : "h-9 px-2.5"
                                } rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 text-red-300 text-xs shrink-0 transition-colors cursor-pointer disabled:opacity-50`}
                                title="Remove image binding (keeps original file in Media Library)"
                                aria-label="Remove image binding"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                            </button>
                        ) : null}
                    </div>

                    {/* Current image filename & Details toggle */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-500">
                        <span className="truncate max-w-[260px]">
                            {hasImage
                                ? `Selected: ${getDisplayFilename(value)}`
                                : "JPG, JPEG, PNG, WEBP up to 5 MB"}
                        </span>

                        {(hasBoundDetails || allowUploadDetails) && !disabled ? (
                            <button
                                type="button"
                                onClick={() => setShowDetails((prev) => !prev)}
                                className="inline-flex items-center gap-1 text-zinc-400 hover:text-[#E5C158] transition-colors cursor-pointer font-medium"
                            >
                                <span>Image Details</span>
                                {showDetails ? (
                                    <ChevronUp className="w-3 h-3" />
                                ) : (
                                    <ChevronDown className="w-3 h-3" />
                                )}
                            </button>
                        ) : null}
                    </div>
                </div>
            </div>

            {/* Upload Progress Bar */}
            {isUploading ? (
                <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-[#E5C158] font-medium">
                        <span>Uploading to Media Library…</span>
                        <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                        <div
                            className="h-full bg-[#D4AF37] transition-all duration-200"
                            style={{ width: `${uploadProgress}%` }}
                        />
                    </div>
                </div>
            ) : null}

            {/* Status Feedback */}
            {statusMessage ? (
                <div
                    className={`flex items-center gap-1.5 text-[11px] px-2.5 py-1.5 rounded-lg border ${
                        statusMessage.type === "success"
                            ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-300"
                            : "bg-red-500/10 border-red-500/25 text-red-300"
                    }`}
                >
                    {statusMessage.type === "success" ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{statusMessage.text}</span>
                </div>
            ) : null}

            {/* Optional Image Details Drawer (Title, Alt Text, Caption, Description) */}
            {showDetails ? (
                <div className="p-3 rounded-lg bg-[#0B0D12]/80 border border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {details?.title ? (
                        <div>
                            <label className="block text-[10px] font-semibold text-zinc-400 mb-1">
                                {details.title.label || "Image Title"}
                            </label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={details.title.value}
                                onChange={(e) => details.title!.onChange(e.target.value)}
                                placeholder={details.title.placeholder || "Image title"}
                                className="w-full h-8 px-2.5 rounded-lg bg-[#12141C] border border-white/[0.08] text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
                            />
                        </div>
                    ) : null}

                    <div>
                        <label className="block text-[10px] font-semibold text-zinc-400 mb-1">
                            {details?.altText?.label || "Alt Text"}
                        </label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={details?.altText ? details.altText.value : localAltText}
                            onChange={(e) =>
                                details?.altText
                                    ? details.altText.onChange(e.target.value)
                                    : setLocalAltText(e.target.value)
                            }
                            placeholder={
                                details?.altText?.placeholder ||
                                "Accessible description of the image"
                            }
                            className="w-full h-8 px-2.5 rounded-lg bg-[#12141C] border border-white/[0.08] text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
                        />
                    </div>

                    <div>
                        <label className="block text-[10px] font-semibold text-zinc-400 mb-1">
                            {details?.caption?.label || "Caption"}
                        </label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={details?.caption ? details.caption.value : localCaption}
                            onChange={(e) =>
                                details?.caption
                                    ? details.caption.onChange(e.target.value)
                                    : setLocalCaption(e.target.value)
                            }
                            placeholder={details?.caption?.placeholder || "Optional caption"}
                            className="w-full h-8 px-2.5 rounded-lg bg-[#12141C] border border-white/[0.08] text-xs text-zinc-100 outline-none focus:border-[#D4AF37]"
                        />
                    </div>

                    {details?.description ? (
                        <div className="sm:col-span-2">
                            <label className="block text-[10px] font-semibold text-zinc-400 mb-1">
                                {details.description.label || "Description"}
                            </label>
                            <textarea
                                rows={2}
                                disabled={disabled}
                                value={details.description.value}
                                onChange={(e) => details.description!.onChange(e.target.value)}
                                placeholder={
                                    details.description.placeholder ||
                                    "Optional image description"
                                }
                                className="w-full p-2 rounded-lg bg-[#12141C] border border-white/[0.08] text-xs text-zinc-100 outline-none focus:border-[#D4AF37] resize-none"
                            />
                        </div>
                    ) : null}
                </div>
            ) : null}

            {/* Media Library Picker Modal */}
            <MediaPickerModal
                isOpen={isPickerOpen}
                onClose={() => setIsPickerOpen(false)}
                category="image"
                allowedBuckets={allowedBuckets}
                title={modalTitle || (label ? `Select ${label}` : "Select Image from Media Library")}
                currentValue={value}
                onSelect={(publicUrl, asset) => {
                    clearLocalObjectUrl();
                    setPreviewError(false);
                    setStatusMessage(null);
                    onChange(publicUrl, asset);
                    setIsPickerOpen(false);
                }}
            />

            {/* Full-size Image Lightbox Preview */}
            <AdminImagePreviewModal
                previewImage={previewModalData}
                onClose={() => setPreviewModalData(null)}
            />
        </div>
    );
}
