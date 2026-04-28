'use client';

import { Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import ImageCarousel from '@/components/ui/ImageCarousel';
import ProductCard from '@/components/ui/ProductCard';
import styles from './page.module.css';

interface Category {
  id: string;
  name: string;
  image: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  size: string;
  image: string;
  description: string;
  categoryId: string;
}

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/products')
        ]);

        const catData = await catRes.json();
        const prodData = await prodRes.json();

        setCategories(catData);

        // Custom featured products logic:
        // Original behavior was slice(0, 4) -> IDs 1, 2, 4, 5 (assuming order in JSON)
        // User wants to replace "Liquid Brown Sugar" (ID 2) with "Bulk Pack" (ID 8)
        // Desired order: 1, 8, 4, 5

        const desiredIds = ['1', '8', '4', '5'];
        const selectedProducts = desiredIds
          .map(id => prodData.find((p: Product) => p.id === id))
          .filter((p): p is Product => !!p); // Type guard to remove undefined

        setFeaturedProducts(selectedProducts);
      } catch (error) {
        console.error('Failed to fetch data', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <div className={styles.container}><p>Loading...</p></div>;
  }

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroText}>
          <h1>Pure. Organic. Premium.</h1>
          <p>Experience the richness of authentic Brown Sugar.</p>

          <div className={styles.searchBar}>
            <Search size={20} color="var(--text-muted)" />
            <input type="text" placeholder="Search for products..." suppressHydrationWarning />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Categories</h2>
          <Link href="/products" className={styles.seeAll}>See All</Link>
        </div>
        <div className={styles.categoryList}>
          {categories.map((cat) => (
            <div key={cat.id} className={styles.categoryCard}>
              <div className={styles.categoryIcon}>
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className={styles.categoryImage}
                  sizes="60px"
                />
              </div>
              <span>{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Featured Products</h2>
          <Link href="/products" className={styles.seeAll}>See All</Link>
        </div>
        <div className={styles.productList}>
          {featuredProducts.map((product) => (
            <div key={product.id} className={styles.productWrapper}>
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </section>

      {/* Another Section just to fill space */}
      <section className={styles.bottomBanner}>
        <h2>Health Benefits of Brown Sugar</h2>
        <p>Rich in iron, calcium, and minerals.</p>
      </section>
    </div>
  );
}
