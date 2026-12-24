"use client";
import { useMemo, useState } from "react";
import { menuData } from "@/data/menu-data";

export default function MenuBrowser() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", ...menuData.map((item) => item.category)];
  const visible = useMemo(() => menuData.map((category) => ({ ...category, items: category.items.filter((item) => (active === "All" || category.category === active) && (!query.trim() || (item.name + " " + item.description + " " + category.category).toLowerCase().includes(query.toLowerCase()))) })).filter((category) => category.items.length > 0), [active, query]);
  const total = visible.reduce((sum, category) => sum + category.items.length, 0);
  return <div className="menu-browser"><div className="menu-tools"><label className="menu-search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search dishes, ingredients or categories..." aria-label="Search menu"/></label><div className="menu-count">{total} {total === 1 ? "dish" : "dishes"} · {visible.length} {visible.length === 1 ? "category" : "categories"}</div></div><div className="menu-filters" aria-label="Menu categories">{categories.map((category) => <button type="button" key={category} onClick={() => setActive(category)} className={active === category ? "menu-filter active" : "menu-filter"}>{category}</button>)}</div>{visible.length ? visible.map((category) => <section className="menu-category" key={category.category}><div className="menu-category-head"><div><span className="section-kicker">From the menu</span><h2>{category.category}</h2></div><span>{category.items.length} items</span></div><div className="dish-grid">{category.items.map((item) => <article className="dish-card" key={item.name}><span className="dish-mark">✳</span><h3>{item.name}</h3><p>{item.description}</p></article>)}</div></section>) : <p className="menu-empty">No dishes match that search. Try another word or category.</p>}</div>;
}
