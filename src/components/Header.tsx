"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (q.trim().length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    const t = setTimeout(async () => {
      const query = q.trim();
      const { data } = await supabase
        .from("tours")
        .select("id,title,slug,category,location,price,image_url")
        .or(`title.ilike.%${query}%,category.ilike.%${query}%,location.ilike.%${query}%,short_description.ilike.%${query}%`)
        .eq("status", "Active")
        .limit(5);
      setSuggestions(data ?? []);
      setShowSuggestions(Boolean(data && data.length > 0));
    }, 300);
    return () => clearTimeout(t);
  }, [q]);

  const search = (value: string) => {
    const query = value.trim();
    if (query.length < 2) return;
    setShowSuggestions(false);
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    search(q);
  };

  const selectSuggestion = (tour: any) => {
    setShowSuggestions(false);
    const slug = tour.slug || tour.id;
    router.push(`/tour/${slug}`);
  };

  if (pathname?.startsWith("/admin")) return null;

  const menuLinks = [
    { href: "/tours", label: "All Tours" },
    { href: "/category/desert-adventures", label: "Desert Adventures" },
    { href: "/category/attractions", label: "Attractions" },
    { href: "/category/city-tours", label: "City Tours" },
    { href: "/category/cruise-and-boat-tours", label: "Cruise and Boat Tours" },
    { href: "/category/waterparks-and-theme-parks", label: "Waterparks & Theme Parks" },
    { href: "/category/transport", label: "Transport" },
  ];

  return (
    <>
      <header>
        <div className="container nav-container">
          <Link href="/" className="logo" aria-label="Prime Desert Safari home">
            <img src="/Prime-Desert-Logo.png" alt="Prime Desert Safari" className="brand-logo" />
          </Link>

          <div ref={searchRef} className="search-wrapper" style={{ position: "relative", flex: 1, maxWidth: 1000, width: "100%" }}>
            <form className="search-bar new-search-bar" onSubmit={onSubmit} role="search" style={{ display: "flex", alignItems: "center", width: "100%", background: "#fff", border: "1px solid var(--border-color)", borderRadius: 12, overflow: "hidden" }}>
              <input
                type="text"
                placeholder="Find my feeling"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onFocus={() => q.trim().length >= 2 && suggestions.length > 0 && setShowSuggestions(true)}
                minLength={2}
                autoComplete="off"
                style={{ flex: 1, padding: "14px 16px", border: "none", outline: "none", fontSize: 15, background: "transparent", width: "100%", minWidth: 0 }}
              />
              <button type="submit" aria-label="Search" style={{ background: "transparent", color: "var(--text-light)", border: "none", cursor: "pointer", padding: "0 16px", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                <i className="fas fa-search"></i>
              </button>
            </form>
            {showSuggestions && suggestions.length > 0 && (
              <div className="search-suggestions" style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                background: "#fff",
                border: "1px solid var(--border-color)",
                borderRadius: "0 0 12px 12px",
                boxShadow: "0 12px 24px rgba(0,0,0,0.1)",
                zIndex: 100,
                maxHeight: 400,
                overflowY: "auto",
                marginTop: 4
              }}>
                {suggestions.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => selectSuggestion(t)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 16px",
                      width: "100%",
                      textAlign: "left",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      transition: "background 0.15s"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "#f8fafc"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "none"}
                  >
                    {t.image_url && (
                      <img src={t.image_url} alt="" style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 8 }} />
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-dark)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {t.title}
                      </div>
                      <div style={{ display: "flex", gap: 8, fontSize: 12, color: "var(--text-light)", marginTop: 2 }}>
                        {t.category && <span>{t.category}</span>}
                        {t.location && <span>• {t.location}</span>}
                        {t.price != null && <span style={{ color: "var(--primary-yellow)", fontWeight: 600 }}>AED {Number(t.price).toLocaleString()}</span>}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="nav-actions">
            <Link href="/admin/login" aria-label="Sign in" className="nav-signin">
              <span className="nav-signin-icon"><i className="fas fa-user"></i></span>
              <span className="nav-signin-text">Sign in</span>
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <i className={open ? "fas fa-times" : "fas fa-bars"}></i>
          </button>

        </div>

        <nav className="main-menu desktop-main-menu" aria-label="Main menu">
          <div className="container">
            <ul>
              {menuLinks.map((l) => (
                <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </nav>

        {open && <button type="button" className="mobile-nav-overlay" aria-label="Close menu" onClick={() => setOpen(false)} />}

        <nav id="mobile-nav" className={`mobile-nav ${open ? "open" : ""}`} aria-label="Mobile menu" aria-hidden={!open}>
          <div className="mobile-nav-inner">
            <ul className="mobile-nav-links">
              {menuLinks.map((l) => (
                <li key={`m-${l.label}`}><Link href={l.href} onClick={() => setOpen(false)}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </nav>
      </header>
    </>
  );
}
