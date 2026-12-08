export default function ProductCard({ product }) {
  return <h3 dangerouslySetInnerHTML={{ __html: product.name }} />
}
