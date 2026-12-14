"use client";
export default function Error({ reset }: { reset: () => void }) { return <div className="card"><p className="copy mb-4">This page could not load.</p><button className="btn-solid" onClick={reset}>Try again</button></div>; }
