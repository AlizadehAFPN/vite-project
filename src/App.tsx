import { useEffect, useState } from "react";
import "./App.css";
import { useDebounce } from "./hooks/useDebounce";
import { fetchProducts, searchProducts } from "./services/productService";

function App() {
  const [page, setPage] = useState(0);
  const [products, setProducts] = useState<any[]>([]);
  const [query, setQuery] = useState("");
  const [total, setTotal] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);
  const debouncedQuery = useDebounce(query, 600);

  useEffect(() => {
    loadProducts(0);
  }, []);

  useEffect(() => {
    if (!debouncedQuery && !hasSearched) return;

    if (debouncedQuery) {
      setHasSearched(true);
      searchProducts(debouncedQuery).then((res) => {
        setProducts(res.products);
        setTotal(res.total);
      });
    } else {
      setHasSearched(false);
      setPage(0);
      loadProducts(0);
    }
  }, [debouncedQuery]);

  const loadProducts = async (pageNum: number) => {
    const res = await fetchProducts(pageNum);
    setProducts(pageNum === 0 ? res.products : [...products, ...res.products]);
    setTotal(res.total);
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadProducts(nextPage);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <p>
        Showing {products.length} of {total} products
      </p>

      {products.map((item, idx) => (
        <div key={idx}>
          <p>{item?.title}</p>
        </div>
      ))}

      {!query && products.length < total && (
        <button onClick={handleLoadMore}>Load More</button>
      )}
    </div>
  );
}

export default App;
