
import React, { useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { jobsData } from "../data/jobsData";
import { Loader2 } from "lucide-react";

export default function ApplyJob() {
  const { id } = useParams();
  const job = jobsData.find((job) => job.id === id);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [about, setAbout] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // CV input uchun ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setResumeName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);

      // Formani tozalash
      setName("");
      setEmail("");
      setAbout("");
      setResumeName("");

      // CV inputni ham tozalash
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      // Success message 5 soniyadan keyin yo‘qoladi
      setTimeout(() => setShowSuccess(false), 5000);
    }, 3000);
  };

  if (!job) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
        <p className="text-lg font-semibold text-red-500">Ish topilmadi ❌</p>
      </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
        {/* Left Section */}
        <div className="p-6 space-y-6 bg-white shadow-lg md:col-span-2 dark:bg-gray-800 rounded-2xl">
          <Link to="/jobs" className="text-sm text-blue-600 hover:underline">← Ishlar ro‘yxatiga qaytish</Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{job.title}</h1>
          <p className="text-gray-600 dark:text-gray-300">{job.company}</p>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 text-sm bg-gray-200 rounded-lg dark:bg-gray-700">{job.location}</span>
            <span className="px-3 py-1 text-sm bg-gray-200 rounded-lg dark:bg-gray-700">{job.type}</span>
            <span className="px-3 py-1 text-sm text-green-800 bg-green-200 rounded-lg dark:bg-green-700 dark:text-white">${job.salary}</span>
          </div>
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Ish tavsifi</h2>
              <p className="text-gray-700 dark:text-gray-300">{job.description}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Talablar</h2>
              <ul className="ml-6 space-y-1 text-gray-700 list-disc dark:text-gray-300">
                {job.requirements.map((req, index) => <li key={index}>{req}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Biz taklif qilamiz</h2>
              <ul className="ml-6 space-y-1 text-gray-700 list-disc dark:text-gray-300">
                {job.benefits.map((ben, index) => <li key={index}>{ben}</li>)}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="p-6 space-y-4 bg-white shadow-lg dark:bg-gray-800 rounded-2xl">
          <h2 className="text-2xl font-semibold text-center text-gray-900 dark:text-white">Ariza topshirish</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Ismingiz"
              className="w-full p-3 text-gray-900 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 text-gray-900 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div>
              <label className="block mb-1 font-medium text-gray-700 dark:text-gray-300">Rezyume (CV) yuklang</label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
                ref={fileInputRef}
                className="w-full p-2 text-gray-900 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              />
              {resumeName && <p className="mt-1 text-sm text-green-600 dark:text-green-400">✅ Yuklandi: {resumeName}</p>}
            </div>
            <textarea
              rows={4}
              placeholder="O‘zingiz haqingizda qisqacha"
              className="w-full p-3 text-gray-900 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              required
              value={about}
              onChange={(e) => setAbout(e.target.value)}
            ></textarea>
            <button type="submit" className="w-full p-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
              Ariza yuborish
            </button>
          </form>
          {showSuccess && (
            <p className="mt-3 font-semibold text-center text-green-600 dark:text-green-400">Arizangiz ish beruvchiga yuborildi ✅</p>
          )}
        </div>
      </div>

      {/* Overlay Loading */}
      {isSubmitting && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 rounded-2xl">
          <Loader2 className="text-white w-14 h-14 animate-spin" />
        </div>
      )}
    </div>
  );
}
