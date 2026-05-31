export default function EmptyResult() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white/5">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" opacity="0.6">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
        </svg>
      </div>
      <h3 className="font-display text-2xl text-white">No matches found</h3>
      <p className="mt-2 max-w-sm text-sm text-white/50">
        Try adjusting your filters or search to discover more from the
        collection.
      </p>
    </div>
  );
}
