import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section">
      <h1 className="h-page">Page not found · 页面不存在</h1>
      <p className="muted mt-4">
        <Link href="/en" className="link">Home</Link> · <Link href="/zh" className="link">首页</Link>
      </p>
    </section>
  );
}
