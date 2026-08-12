import React, { useState } from "react";
import { EDUCATIONAL_ARTICLES, GHANA_HEALTH_CONTACTS } from "../data/educationalArticles";
import { EducationalArticle } from "../types";
import {
  BookOpen,
  Search,
  Phone,
  ShieldCheck,
  ChevronRight,
  ArrowLeft,
  Heart,
  HelpCircle,
  Activity,
  Apple,
  AlertTriangle,
  ExternalLink,
} from "lucide-react";

export const EducationView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeArticle, setActiveArticle] = useState<EducationalArticle | null>(null);

  const categories = [
    "All",
    "Cycle Science",
    "Pain & Self-Care",
    "Hygiene & Products",
    "Nutrition & West Africa",
    "Myths vs Facts",
    "Medical Care",
  ];

  const filteredArticles = EDUCATIONAL_ARTICLES.filter((art) => {
    const matchesCategory = selectedCategory === "All" || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-24 animate-fadeIn">
      {/* Header */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-sm space-y-3">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-5 h-5 text-[#C05E41]" />
          <h2 className="text-base font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
            Health & Cycle Educational Hub
          </h2>
        </div>
        <p className="text-xs text-[#7D7872] dark:text-[#A8A29E]">
          Evidence-based, non-judgmental information tailored for women in Ghana and West Africa.
        </p>

        {/* Search Bar */}
        <div className="relative pt-1">
          <Search className="w-4 h-4 text-[#9A948C] absolute left-3.5 top-4" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cramps, nutrition, PMS, hygiene..."
            className="w-full pl-10 pr-4 py-3 rounded-2xl border border-[#E8E4DE] dark:border-[#3A3530] bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] text-xs focus:outline-none focus:ring-2 focus:ring-[#C05E41]"
          />
        </div>

        {/* Categories Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? "bg-[#C05E41] text-white border-[#C05E41] shadow-sm"
                  : "bg-[#FAF9F6] dark:bg-[#1E1C1A] text-[#2D2D2D] dark:text-[#FAF9F6] border-[#E8E4DE] dark:border-[#3A3530] hover:border-[#C05E41]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Article Grid */}
      <div className="space-y-3">
        {filteredArticles.map((article) => (
          <div
            key={article.id}
            onClick={() => setActiveArticle(article)}
            className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-sm hover:border-[#C05E41] cursor-pointer transition-all flex items-start justify-between space-x-4"
          >
            <div className="space-y-2 flex-1">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full bg-[#F5F2EF] dark:bg-[#322E2A] text-[#C05E41] text-[10px] font-bold">
                  {article.category}
                </span>
                <span className="text-[10px] text-[#9A948C]">• {article.readTime}</span>
              </div>

              <h3 className="text-sm font-bold text-[#2D2D2D] dark:text-[#FAF9F6] leading-snug">
                {article.title}
              </h3>

              <p className="text-xs text-[#7D7872] dark:text-[#A8A29E] line-clamp-2 leading-relaxed">
                {article.summary}
              </p>
            </div>

            <ChevronRight className="w-5 h-5 text-[#9A948C] flex-shrink-0 my-auto" />
          </div>
        ))}
      </div>

      {/* Local Ghana Healthcare Directory */}
      <div className="bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] space-y-4">
        <div className="flex items-center space-x-2">
          <Phone className="w-4 h-4 text-[#C05E41]" />
          <h3 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] uppercase tracking-widest">
            Ghana Health Contacts & Helplines
          </h3>
        </div>

        <div className="space-y-3">
          {GHANA_HEALTH_CONTACTS.map((contact) => (
            <div
              key={contact.name}
              className="p-4 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530] space-y-2"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6]">
                  {contact.name}
                </h4>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F5F2EF] dark:bg-[#322E2A] text-[#C05E41] text-[10px] font-bold">
                  {contact.type}
                </span>
              </div>

              <p className="text-[11px] text-[#7D7872] dark:text-[#A8A29E] leading-relaxed">
                {contact.description}
              </p>

              <div className="flex items-center justify-between pt-1 text-xs">
                <span className="text-[10px] font-bold text-[#9A948C]">{contact.region}</span>
                <a
                  href={`tel:${contact.phone.split(" ")[0]}`}
                  className="px-3.5 py-1.5 rounded-xl bg-[#C05E41] hover:bg-[#A34A31] text-white font-bold text-[11px] flex items-center space-x-1 shadow-sm"
                >
                  <Phone className="w-3 h-3" />
                  <span>Call {contact.phone}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-[#2D2D2D]/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-lg bg-white dark:bg-[#262320] rounded-[32px] p-6 border border-[#F0EDE9] dark:border-[#3A3530] shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto my-auto">
            <button
              onClick={() => setActiveArticle(null)}
              className="px-3.5 py-2 rounded-2xl bg-[#F5F2EF] dark:bg-[#322E2A] text-xs font-bold text-[#2D2D2D] dark:text-[#FAF9F6] flex items-center space-x-1 hover:bg-[#E8E4DE]"
            >
              <ArrowLeft className="w-4 h-4 text-[#C05E41]" />
              <span>Back to Hub</span>
            </button>

            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-[#F5F2EF] dark:bg-[#322E2A] text-[#C05E41] text-[10px] font-bold">
                  {activeArticle.category}
                </span>
                <span className="text-xs text-[#9A948C]">• {activeArticle.readTime}</span>
              </div>

              <h2 className="text-lg font-bold text-[#2D2D2D] dark:text-[#FAF9F6] leading-snug">
                {activeArticle.title}
              </h2>
            </div>

            <div className="space-y-3 text-xs text-[#7D7872] dark:text-[#D6D3D1] leading-relaxed">
              {activeArticle.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {activeArticle.localContext && (
              <div className="p-5 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530] text-xs text-[#7D7872] dark:text-[#D6D3D1] space-y-1">
                <h4 className="font-bold text-[#2D2D2D] dark:text-[#FAF9F6] flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#C05E41]" />
                  <span>West African & Ghanaian Context</span>
                </h4>
                <p className="leading-relaxed">{activeArticle.localContext}</p>
              </div>
            )}

            <div className="p-5 rounded-2xl bg-[#FAF9F6] dark:bg-[#1E1C1A] border border-[#E8E4DE] dark:border-[#3A3530] space-y-2">
              <h4 className="text-xs font-bold text-[#C05E41] uppercase tracking-widest">
                Actionable Daily Tips
              </h4>
              <ul className="list-disc pl-4 space-y-1 text-xs text-[#7D7872] dark:text-[#D6D3D1]">
                {activeArticle.tips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => setActiveArticle(null)}
              className="w-full py-3.5 rounded-2xl bg-[#C05E41] hover:bg-[#A34A31] text-white font-bold text-xs shadow-md shadow-[#C05E41]/20"
            >
              Close Article
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
