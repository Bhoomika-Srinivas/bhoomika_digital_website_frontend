import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="wrap flex min-h-[70vh] flex-col items-start justify-center gap-5 py-20">
      <h1 className="display-xl">This page isn’t here.</h1>
      <p className="max-w-[44ch] text-[18px] leading-relaxed text-on-surface-variant">
        The link may be old. Everything we print is on the products page.
      </p>
      <Link to="/products" className="btn btn-red">Browse products</Link>
    </div>
  );
}
