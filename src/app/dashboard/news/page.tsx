"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import {
  Newspaper,
  Plus,
  Edit,
  Trash2,
  Upload,
  Calendar,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Eye,
  X,
} from "lucide-react";

interface NewsItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail_path: string;
  status: string;
  created_at: string;
}

export default function NewsManagementPage() {
  const [articles, setArticles] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Form State
  const [showModal, setShowModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsItem | null>(null);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("published");
  const [thumbnailPath, setThumbnailPath] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Preview & Delete State
  const [previewArticle, setPreviewArticle] = useState<NewsItem | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/news?all=true");
      const data = await res.json();
      if (data.success) {
        setArticles(data.data);
      }
    } catch {
      setFeedback({ type: "error", message: "Gagal memuat berita" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const openCreateModal = () => {
    setEditingArticle(null);
    setTitle("");
    setExcerpt("");
    setContent("");
    setStatus("published");
    setThumbnailPath("");
    setShowModal(true);
  };

  const openEditModal = (art: NewsItem) => {
    setEditingArticle(art);
    setTitle(art.title);
    setExcerpt(art.excerpt || "");
    setContent(art.content);
    setStatus(art.status || "published");
    setThumbnailPath(art.thumbnail_path || "");
    setShowModal(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setFeedback(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setFeedback({ type: "error", message: data.error || "Gagal mengunggah thumbnail" });
      } else {
        setThumbnailPath(data.urlPath);
        setFeedback({ type: "success", message: "Thumbnail berhasil diunggah ke penyimpanan lokal!" });
      }
    } catch {
      setFeedback({ type: "error", message: "Gagal menghubungi server saat upload" });
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setSubmitting(true);
    setFeedback(null);

    const payload = {
      title,
      excerpt,
      content,
      status,
      thumbnail_path: thumbnailPath,
    };

    try {
      const url = editingArticle ? `/api/news/${editingArticle.id}` : "/api/news";
      const method = editingArticle ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setFeedback({ type: "error", message: data.error || "Gagal menyimpan artikel" });
      } else {
        setFeedback({
          type: "success",
          message: editingArticle
            ? "Artikel berhasil diperbarui!"
            : "Artikel baru berhasil dipublikasikan!",
        });
        setShowModal(false);
        fetchNews();
      }
    } catch {
      setFeedback({ type: "error", message: "Gagal terhubung ke server" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteArticle = async () => {
    if (!deleteId) return;
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch(`/api/news/${deleteId}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setFeedback({ type: "error", message: data.error || "Gagal menghapus berita" });
      } else {
        setFeedback({ type: "success", message: "Berita berhasil dihapus." });
        setDeleteId(null);
        fetchNews();
      }
    } catch {
      setFeedback({ type: "error", message: "Gagal terhubung ke server" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-secondary/10">
        <div>
          <span className="text-xs uppercase tracking-widest text-primary font-bold">
            Konten &amp; Publikasi
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-secondary tracking-tight mt-1">
            Kelola Berita &amp; Artikel
          </h1>
          <p className="text-xs sm:text-sm text-secondary-muted mt-1">
            Tulis wawasan teknologi terbaru. Artikel dengan status diterbitkan otomatis muncul di Landing Page.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-xs shadow-sm transition-all w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Tulis Artikel Baru</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl text-xs flex items-center justify-between gap-3 ${
            feedback.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.type === "success" ? (
              <CheckCircle className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600" />
            )}
            <span>{feedback.message}</span>
          </div>
          <button onClick={() => setFeedback(null)} className="text-xs font-bold hover:underline">
            Tutup
          </button>
        </div>
      )}

      {/* News List */}
      <div className="bg-white rounded-2xl border border-secondary/10 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-secondary-muted">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-primary" />
            <span>Memuat artikel...</span>
          </div>
        ) : articles.length === 0 ? (
          <div className="p-12 text-center text-secondary-muted">
            <Newspaper className="w-10 h-10 mx-auto mb-3 text-secondary-muted/40" />
            <h3 className="text-base font-bold text-secondary">Belum ada artikel</h3>
            <p className="text-xs mt-1">Klik tombol &apos;Tulis Artikel Baru&apos; untuk mempublikasikan artikel pertama.</p>
          </div>
        ) : (
          <div className="divide-y divide-secondary/10">
            {articles.map((art) => {
              const isPublished = art.status === "published";

              return (
                <div
                  key={art.id}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-surface-subdued/40 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    {/* Thumbnail */}
                    <div className="relative w-16 h-16 rounded-xl bg-surface-subdued overflow-hidden border border-secondary/10 shrink-0">
                      {art.thumbnail_path ? (
                        <Image
                          src={art.thumbnail_path}
                          alt={art.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-secondary-muted/40">
                          <Newspaper className="w-6 h-6" />
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            isPublished
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {isPublished ? "Published" : "Draft"}
                        </span>
                        <span className="text-[11px] text-secondary-muted flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>
                            {art.created_at
                              ? new Date(art.created_at).toLocaleDateString("id-ID", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })
                              : "-"}
                          </span>
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-secondary line-clamp-1 hover:text-primary transition-colors">
                        {art.title}
                      </h3>
                      <p className="text-xs text-secondary-muted line-clamp-2 leading-relaxed">
                        {art.excerpt || art.content}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      onClick={() => setPreviewArticle(art)}
                      className="p-2 text-secondary-muted hover:text-primary hover:bg-surface-subdued rounded-lg transition-colors"
                      title="Pratinjau Artikel"
                      aria-label="Pratinjau Artikel"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openEditModal(art)}
                      className="p-2 text-secondary-muted hover:text-primary hover:bg-surface-subdued rounded-lg transition-colors"
                      title="Edit Artikel"
                      aria-label="Edit Artikel"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteId(art.id)}
                      className="p-2 text-secondary-muted hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Hapus Artikel"
                      aria-label="Hapus Artikel"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-secondary/10 max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-secondary/10">
              <h3 className="text-base sm:text-lg font-bold text-secondary">
                {editingArticle ? "Perbarui Artikel Berita" : "Tulis Artikel Baru"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 rounded-lg text-secondary-muted hover:bg-surface-subdued"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveArticle} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-secondary mb-1">
                  Judul Artikel *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Terobosan Teknologi Videowall Resolusi Ultra-HD"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-xs sm:text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-secondary mb-1">
                  Ringkasan Singkat (Excerpt)
                </label>
                <textarea
                  rows={2}
                  placeholder="Ringkasan 1-2 kalimat untuk kartu berita..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-secondary/15 text-xs sm:text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-secondary mb-1">
                  Konten / Isi Lengkap *
                </label>
                <textarea
                  rows={6}
                  required
                  placeholder="Tuliskan isi berita atau analisis selengkapnya di sini..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-xs sm:text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1">
                    Status Publikasi
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-secondary/15 text-xs bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="published">Published (Ditampilkan di Website)</option>
                    <option value="draft">Draft (Disimpan Sementara)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1">
                    Upload Foto Thumbnail (Lokal)
                  </label>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingImage}
                    className="w-full py-2 px-3.5 rounded-lg border border-dashed border-primary/40 bg-primary/5 hover:bg-primary/10 text-primary text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    <span>{uploadingImage ? "Mengunggah..." : "Pilih File Gambar..."}</span>
                  </button>
                  {thumbnailPath && (
                    <span className="text-[11px] text-emerald-700 mt-1 block truncate">
                      Tersimpan: {thumbnailPath}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-secondary/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-secondary hover:bg-surface-subdued rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 text-xs font-semibold text-white bg-primary hover:bg-primary-dark rounded-xl shadow-sm"
                >
                  {submitting ? "Menyimpan..." : "Simpan & Publikasikan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewArticle && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-secondary/10 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-secondary/10">
              <span className="text-xs font-bold text-primary uppercase tracking-wider">
                Pratinjau Artikel
              </span>
              <button
                onClick={() => setPreviewArticle(null)}
                className="p-1 text-secondary-muted hover:bg-surface-subdued rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {previewArticle.thumbnail_path && (
              <div className="relative h-48 w-full rounded-xl overflow-hidden bg-surface-subdued">
                <Image
                  src={previewArticle.thumbnail_path}
                  alt={previewArticle.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            <h2 className="text-lg font-bold text-secondary">
              {previewArticle.title}
            </h2>
            <p className="text-xs text-secondary-muted italic">
              {previewArticle.excerpt}
            </p>
            <div className="text-xs sm:text-sm text-secondary leading-relaxed whitespace-pre-line pt-2 border-t border-secondary/10">
              {previewArticle.content}
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-secondary/10 space-y-4">
            <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
              <Trash2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-secondary">
                Konfirmasi Hapus Berita
              </h3>
              <p className="text-xs text-secondary-muted mt-1 leading-relaxed">
                Apakah Anda yakin ingin menghapus artikel ini? File thumbnail yang terkait di folder lokal juga akan dibersihkan.
              </p>
            </div>
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 text-xs font-semibold text-secondary hover:bg-surface-subdued rounded-lg"
              >
                Batal
              </button>
              <button
                onClick={handleDeleteArticle}
                disabled={submitting}
                className="px-4 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm"
              >
                {submitting ? "Menghapus..." : "Ya, Hapus Artikel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

