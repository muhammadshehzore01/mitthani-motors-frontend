// frontend\app\products\[slug]\page.jsx
import ProductDetailClient from "./ProductDetailClient";

export default async function ProductDetailPage({ params }) {
  // Unwrap params safely
  const resolvedParams = await params; // Next.js 15 may treat params as Promise
  const slug = resolvedParams.slug;

  return <ProductDetailClient slug={slug} />;
}


