import Link from "next/link";

/** Shown inside the site's layout when a page calls notFound() (e.g. Reviews while it's switched off). */
export default function NotFound() {
  return (
    <section className="grid-bg">
      <div className="wrap section text-center">
        <p className="eyebrow">404</p>
        <h1 className="h-page mt-3">Page not found</h1>
        <p className="mt-2 text-[1.3rem] font-semibold text-ink-2" lang="zh-Hans">页面不存在</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/en" className="btn btn-gold">Home page</Link>
          <Link href="/zh" className="btn btn-line" lang="zh-Hans">返回首页</Link>
        </div>
      </div>
    </section>
  );
}
