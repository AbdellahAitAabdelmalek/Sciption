import { useState, FormEvent } from "react";
import { useSearchCandidates } from "@/feature/candidates/data_integration/useSearchCandidates";
import type { CandidateDto, EliminatedResult } from "@scipion/contract";

export default function CandidateSearch() {
  const [query, setQuery] = useState("");
  const { search, results, eliminated, synthesis, loading, error } = useSearchCandidates();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) search(query.trim());
  };

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="text-sm font-medium text-gray-700">
          Décris le profil que tu recherches
        </label>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={3}
          placeholder="Ex : développeur backend ambitieux, 5 ans d'expérience, fintech, maîtrise Kubernetes et Go..."
          className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="self-end bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium py-2 px-5 rounded-lg transition-colors text-sm"
        >
          {loading ? "Recherche en cours…" : "Rechercher"}
        </button>
      </form>

      {synthesis && (
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
          {synthesis}
        </div>
      )}

      {results.length > 0 && (
        <div className="flex flex-col gap-4">
          {results.map(({ candidate, similarityScore, filterReason }) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              score={similarityScore}
              reason={filterReason}
            />
          ))}
        </div>
      )}

      {eliminated.length > 0 && (
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">
            Profils écartés ({eliminated.length})
          </p>
          {eliminated.map((item: EliminatedResult) => (
            <EliminatedCard key={item.candidate.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

function CandidateCard({
  candidate,
  score,
  reason,
}: {
  candidate: CandidateDto;
  score: number;
  reason: string;
}) {
  const topExp = candidate.experiences[0];

  return (
    <div className="border border-gray-200 rounded-xl p-5 flex flex-col gap-3 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-gray-800">
            {candidate.firstName} {candidate.lastName}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            {candidate.domain} · {candidate.yearsOfExperience} ans d'expérience
          </p>
        </div>
        <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2 py-1 rounded-full shrink-0">
          {Math.round(score * 100)}% match
        </span>
      </div>

      {candidate.tools.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {candidate.tools.map((tool) => (
            <span
              key={tool}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
            >
              {tool}
            </span>
          ))}
        </div>
      )}

      {topExp && (
        <div className="text-xs text-gray-500 border-t border-gray-100 pt-3">
          <span className="font-medium text-gray-700">{topExp.title}</span>
          {" · "}
          {topExp.company}
          {topExp.sector ? ` (${topExp.sector})` : ""}
        </div>
      )}

      <p className="text-xs text-green-700 bg-green-50 rounded-lg px-3 py-2">{reason}</p>
    </div>
  );
}

function EliminatedCard({ item }: { item: EliminatedResult }) {
  const { candidate, eliminationReason } = item;
  return (
    <div className="border border-red-100 rounded-xl p-4 flex flex-col gap-2 opacity-60">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-gray-700 text-sm">
            {candidate.firstName} {candidate.lastName}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            {candidate.domain} · {candidate.yearsOfExperience} ans d'expérience
          </p>
        </div>
        <span className="text-xs font-medium bg-red-100 text-red-600 px-2 py-1 rounded-full shrink-0">
          Écarté
        </span>
      </div>
      <p className="text-xs text-red-600 bg-red-50 rounded-lg px-3 py-2">{eliminationReason}</p>
    </div>
  );
}
