// app/products/[id]/page.jsx
import Productsub from '../../components/subProducts';
import { DetailDescription } from '../../Data/CategoryData';

// ✅ Tell Next.js which dynamic routes to pre-render
export async function generateStaticParams() {
  return DetailDescription.map((item) => ({
    id: item.ProductName, // or item.id if you have IDs
  }));
}

export default function ProductPage({ params }) {
  return <Productsub props={params.id} />;
}
