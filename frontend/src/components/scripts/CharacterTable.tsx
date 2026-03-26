/** CharacterTable: Renders a vowel × consonant grid for abugida scripts. */

interface CharacterTableProps {
  characters: Record<string, string>;
  scriptName: string;
}

export default function CharacterTable({ characters, scriptName }: CharacterTableProps) {
  // Group character categories
  const vowelCategories = Object.entries(characters).filter(([k]) =>
    k.includes('vowel') || k.includes('independent')
  );
  const consonantCategories = Object.entries(characters).filter(([k]) =>
    k.includes('consonant')
  );
  const otherCategories = Object.entries(characters).filter(([k]) =>
    !k.includes('vowel') && !k.includes('consonant') && !k.includes('independent')
  );

  const capitalize = (s: string) => s.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="space-y-6">
      {/* Vowels section */}
      {vowelCategories.length > 0 && (
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-blue-400">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            Vowels & Vowel Marks
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {vowelCategories.map(([category, chars]) => (
              <div
                key={category}
                className="group rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4 transition-all hover:border-blue-500/20 hover:bg-zinc-800/40"
              >
                <p className="mb-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  {capitalize(category)}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(chars as string).split(/\s+/).filter(Boolean).map((char, i) => (
                    <span
                      key={i}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700/40 bg-zinc-800/60 text-lg text-white transition-all hover:scale-110 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-300 cursor-default"
                      title={`${char} — ${category}`}
                    >
                      {char}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Consonants section */}
      {consonantCategories.length > 0 && (
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-purple-400">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
            Consonants
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {consonantCategories.map(([category, chars]) => (
              <div
                key={category}
                className="group rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4 transition-all hover:border-purple-500/20 hover:bg-zinc-800/40"
              >
                <p className="mb-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  {capitalize(category)}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(chars as string).split(/\s+/).filter(Boolean).map((char, i) => (
                    <span
                      key={i}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700/40 bg-zinc-800/60 text-lg text-white transition-all hover:scale-110 hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-300 cursor-default"
                      title={`${char} — ${category}`}
                    >
                      {char}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Other categories */}
      {otherCategories.length > 0 && (
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Numbers, Punctuation & Symbols
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {otherCategories.map(([category, chars]) => (
              <div
                key={category}
                className="group rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4 transition-all hover:border-emerald-500/20 hover:bg-zinc-800/40"
              >
                <p className="mb-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  {capitalize(category)}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(chars as string).split(/\s+/).filter(Boolean).map((char, i) => (
                    <span
                      key={i}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700/40 bg-zinc-800/60 text-lg text-white transition-all hover:scale-110 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300 cursor-default"
                      title={`${char} — ${category}`}
                    >
                      {char}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats bar */}
      <div className="flex items-center gap-4 rounded-lg border border-zinc-800/40 bg-zinc-900/30 px-4 py-2 text-xs text-zinc-500">
        <span>📊 {Object.keys(characters).length} categories</span>
        <span>·</span>
        <span>
          {Object.values(characters)
            .reduce((sum, v) => sum + (v as string).split(/\s+/).filter(Boolean).length, 0)} total characters
        </span>
        <span>·</span>
        <span>{scriptName}</span>
      </div>
    </div>
  );
}
