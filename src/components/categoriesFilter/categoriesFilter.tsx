import { useEffect, useState } from "react";
import "./categoriesFilter.css";
import { CategoryI } from "../../interfaces/categories.interface";
import { getCategories } from "../../api/products.api";

interface CategoryFilterProps {
  selected: string;
  onChange: (slug: string) => void;
}

export default function CategoryFilter({
  selected,
  onChange,
}: CategoryFilterProps) {
  const [categories, setCategories] = useState<CategoryI[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    getCategories(controller.signal)
      .then(setCategories)
      .catch((error) => {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
        setCategories([]);
      });

    return () => controller.abort();
  }, []);

  return (
    <div
      className="category-filter"
      role="group"
      aria-label="Filter by category"
    >
      <button
        className={`category-pill ${selected === "" ? "active" : ""}`}
        aria-pressed={selected === ""}
        onClick={() => onChange("")}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category.slug}
          className={`category-pill ${selected === category.slug ? "active" : ""}`}
          aria-pressed={selected === category.slug}
          onClick={() => onChange(category.slug)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
