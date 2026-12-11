import BookCover from "../BookCover.jsx";

import BrandMark from "../BrandMark.jsx";

export default function AuthSpread({ title, detail, children }) {
  return (
    <main className="press">
      <header className="press-head"><BrandMark />ScholarSync</header>
      <div className="press-spread">
        <BookCover />
        <section className="press-form journal-form">
          <h1>{title}</h1>
          <p className="form-intro">{detail}</p>
          {children}
        </section>
      </div>
      <footer className="press-foot">ScholarSync <span>© {new Date().getFullYear()} Adheesh Negi</span></footer>
    </main>
  );
}
