'use client';
export default function HeroSearch() {
  return (
    <form className="hero-search" onSubmit={(e) => {
      e.preventDefault();
      const q = (new FormData(e.currentTarget).get('q') as string || '').trim();
      window.location.href = `/?q=${encodeURIComponent(q)}#locations`;
    }}>
      <label htmlFor="hero-q" className="sr-only">City, ZIP or location name</label>
      <input id="hero-q" name="q" placeholder="City, ZIP or location name" autoComplete="postal-code" />
      <button className="btn btn-primary btn-lg" type="submit">Find storage</button>
    </form>
  );
}
