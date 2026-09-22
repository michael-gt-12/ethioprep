"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  ImageIcon,
  ArrowLeft,
  X,
  Loader2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface TopicOption {
  id: string;
  name: string;
  subjectName: string;
}

export interface QuestionFormProps {
  topics: TopicOption[];
  initialData?: {
    id?: string;
    topicId: string;
    year: number;
    stem: string;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    correctOption: "a" | "b" | "c" | "d";
    explanation: string;
    difficulty: "easy" | "medium" | "hard";
    imageUrl?: string | null;
  };
  isEditMode?: boolean;
}

export function QuestionForm({
  topics,
  initialData,
  isEditMode = false,
}: QuestionFormProps) {
  const router = useRouter();

  const [topicId, setTopicId] = useState(initialData?.topicId || topics[0]?.id || "");
  const [year, setYear] = useState<number>(initialData?.year || 2023);
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">(
    initialData?.difficulty || "medium"
  );
  const [stem, setStem] = useState(initialData?.stem || "");
  const [optionA, setOptionA] = useState(initialData?.optionA || "");
  const [optionB, setOptionB] = useState(initialData?.optionB || "");
  const [optionC, setOptionC] = useState(initialData?.optionC || "");
  const [optionD, setOptionD] = useState(initialData?.optionD || "");
  const [correctOption, setCorrectOption] = useState<"a" | "b" | "c" | "d">(
    initialData?.correctOption || "a"
  );
  const [explanation, setExplanation] = useState(initialData?.explanation || "");
  const [imageUrl, setImageUrl] = useState<string | null>(initialData?.imageUrl || null);

  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Image Upload Handler
  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (PNG/JPG)");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image file exceeds 5MB size limit");
      return;
    }

    setIsUploading(true);
    setError(null);

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64 = reader.result as string;
        const res = await fetch("/api/v1/admin/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: base64 }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || "Upload failed");
        }

        setImageUrl(data.data.url);
        setIsUploading(false);
      } catch (err: any) {
        setError(err.message || "Failed to upload image to Cloudinary");
        setIsUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const payload = {
        topicId,
        year,
        stem,
        optionA,
        optionB,
        optionC,
        optionD,
        correctOption,
        explanation,
        difficulty,
        imageUrl: imageUrl || null,
      };

      const url = isEditMode
        ? `/api/v1/admin/questions/${initialData?.id}`
        : "/api/v1/admin/questions";

      const method = isEditMode ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to save question");
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/admin/questions");
        router.refresh();
      }, 1000);
    } catch (err: any) {
      setError(err.message || "Error submitting question");
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="border-slate-800 bg-slate-900/70 max-w-3xl mx-auto">
      <CardContent className="pt-6 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <Link
            href="/admin/questions"
            className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Repository</span>
          </Link>
          <span className="text-xs font-semibold text-emerald-400">
            {isEditMode ? "Editing Existing Question" : "Creating New EUEE Item"}
          </span>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-800/50 flex items-center gap-2.5 text-xs text-red-300">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-800/50 flex items-center gap-2.5 text-xs text-emerald-300">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>Question successfully saved! Redirecting to repository...</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Topic & Subject
              </label>
              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                {topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.subjectName} — {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                EUEE Exam Year
              </label>
              <input
                type="number"
                min={2000}
                max={2030}
                value={year}
                onChange={(e) => setYear(parseInt(e.target.value, 10))}
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Difficulty Level
              </label>
              <select
                value={difficulty}
                onChange={(e) =>
                  setDifficulty(e.target.value as "easy" | "medium" | "hard")
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="easy">Easy (Foundational)</option>
                <option value="medium">Medium (Standard EUEE)</option>
                <option value="hard">Hard (Advanced Problem)</option>
              </select>
            </div>
          </div>

          {/* Question Stem */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Question Stem (Problem Statement)
            </label>
            <textarea
              rows={3}
              value={stem}
              onChange={(e) => setStem(e.target.value)}
              required
              placeholder="e.g. A projectile is launched from ground level at an angle of 30°..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Diagram Upload (Cloudinary) */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-emerald-400" />
                <span>Question Diagram / Visual (Optional)</span>
              </span>
              {imageUrl && (
                <button
                  type="button"
                  onClick={() => setImageUrl(null)}
                  className="text-xs text-red-400 hover:underline flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" /> Remove Image
                </button>
              )}
            </div>

            {imageUrl ? (
              <div className="p-2 bg-slate-900 rounded-lg inline-block border border-slate-700">
                <img
                  src={imageUrl}
                  alt="Uploaded Diagram"
                  className="max-h-40 rounded object-contain"
                />
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <label className="cursor-pointer px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-300 flex items-center gap-2 transition-colors">
                  {isUploading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                  ) : (
                    <Upload className="w-4 h-4 text-emerald-400" />
                  )}
                  <span>{isUploading ? "Uploading to Cloudinary..." : "Choose Image (PNG/JPG)"}</span>
                  <input
                    type="file"
                    accept="image/png, image/jpeg"
                    className="hidden"
                    onChange={handleImageFileChange}
                    disabled={isUploading}
                  />
                </label>
                <span className="text-[11px] text-slate-500">Max size: 5MB</span>
              </div>
            )}
          </div>

          {/* Answer Options A, B, C, D */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-slate-300">
              Multiple Choice Options & Correct Selection
            </label>

            {(["a", "b", "c", "d"] as const).map((key) => {
              const value =
                key === "a"
                  ? optionA
                  : key === "b"
                  ? optionB
                  : key === "c"
                  ? optionC
                  : optionD;
              const setter =
                key === "a"
                  ? setOptionA
                  : key === "b"
                  ? setOptionB
                  : key === "c"
                  ? setOptionC
                  : setOptionD;

              return (
                <div
                  key={key}
                  className={`p-3 rounded-xl border flex items-center gap-3 transition-colors ${
                    correctOption === key
                      ? "bg-emerald-950/20 border-emerald-500/50"
                      : "bg-slate-950 border-slate-800"
                  }`}
                >
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="correctOption"
                      checked={correctOption === key}
                      onChange={() => setCorrectOption(key)}
                      className="w-4 h-4 text-emerald-500 focus:ring-emerald-500 accent-emerald-500 cursor-pointer"
                    />
                    <span className="text-xs font-bold uppercase text-slate-300 w-4">
                      {key}.
                    </span>
                  </label>

                  <input
                    type="text"
                    required
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                    placeholder={`Option ${key.toUpperCase()} text...`}
                    className="flex-1 bg-transparent border-0 text-xs sm:text-sm text-white focus:outline-none placeholder:text-slate-600"
                  />

                  {correctOption === key && (
                    <Badge variant="success" className="text-[9px] uppercase">
                      Correct Answer
                    </Badge>
                  )}
                </div>
              );
            })}
          </div>

          {/* Step-by-Step Explanation */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Detailed Solution & Explanation
            </label>
            <textarea
              rows={4}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              required
              placeholder="Explain why the selected option is correct and provide step-by-step mathematical or physical reasoning..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <Link href="/admin/questions">
              <Button type="button" variant="ghost" size="sm">
                Cancel
              </Button>
            </Link>

            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isSubmitting}
              className="gap-2"
            >
              <span>{isEditMode ? "Save Changes" : "Create Question"}</span>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
