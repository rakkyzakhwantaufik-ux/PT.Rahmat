import Image from "next/image";
import { siteConfig } from "@/config/site";
import { ArrowRight, Calendar, Newspaper, Tag } from "lucide-react";

export interface ArticleDisplay {
  id: string;
  title: string;
  slug?: string;
  category?: string;
  date?: string;
  readTime?: string;
  excerpt?: string;
  content?: string;
  thumbnail_path?: string;
  created_at?: string;
}

interface NewsSectionProps {
  articles?: ArticleDisplay[];
}

export default function NewsSection({ articles }: NewsSectionProps) {
  const displayArticles =
    articles && articles.length > 0 ? articles : (siteConfig.news as ArticleDisplay[]);

  return (
    <section id="news" className="py-20 lg:py-28 bg-surface-subdued border-t border-b border-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-primary font-bold">
              Wawasan &amp; Pembaruan
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary tracking-tight">
              Berita, Inovasi &amp; Tren Teknologi
            </h2>
            <p className="text-sm sm:text-base text-secondary-muted mt-1">
              Informasi terkini mengenai perkembangan ekosistem elektronik, efisiensi perangkat cerdas, dan kabar korporasi {siteConfig.name}.
            </p>
          </div>

          <a
            href="#news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors shrink-0"
          >
            <span>Arsip Artikel Selengkapnya</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayArticles.slice(0, 3).map((article) => {
            const formattedDate = article.created_at
              ? new Date(article.created_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : article.date || "Terbaru";

            return (
              <article
                key={article.id}
                className="bg-white rounded-2xl overflow-hidden border border-secondary/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Thumbnail if present */}
                {article.thumbnail_path && (
                  <div className="relative h-48 w-full bg-surface-subdued overflow-hidden">
                    <Image
                      src={article.thumbnail_path}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col gap-3.5 flex-1">
                  {/* Meta details */}
                  <div className="flex items-center justify-between text-xs text-secondary-muted">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/50 text-secondary font-semibold">
                      <Tag className="w-3 h-3 text-primary" />
                      <span>{article.category || "Wawasan Teknologi"}</span>
                    </span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      <span>{formattedDate}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold text-secondary group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-xs sm:text-sm text-secondary-muted leading-relaxed line-clamp-3">
                    {article.excerpt || article.content}
                  </p>
                </div>

                {/* Bottom footer */}
                <div className="p-6 pt-0 border-t border-secondary/5 mt-auto flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-secondary-muted">
                    <Newspaper className="w-3.5 h-3.5 text-primary" />
                    <span>PT. Rahmat Newsroom</span>
                  </div>
                  <a
                    href="#news"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:translate-x-1 transition-transform"
                  >
                    <span>Baca Artikel</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
