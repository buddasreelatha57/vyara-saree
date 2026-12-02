import { useEffect, useMemo, useRef, useState } from "react";

const products = [
  {
    id: "gulmohar",
    name: "The Gulmohar",
    description: "Handwoven Banarasi silk",
    price: 28500,
    categories: ["silk", "banarasi"],
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
    alt: "Model wearing a richly colored handwoven silk saree",
    tag: "A VYĀRA favourite",
    colors: [
      { name: "Wine", value: "#842f3f" },
      { name: "Antique gold", value: "#a78348" },
    ],
  },
  {
    id: "nilambari",
    name: "The Nilambari",
    description: "Pure Kanjivaram silk",
    price: 32500,
    categories: ["silk", "occasion"],
    image: "https://images.unsplash.com/photo-1614881064213-180b1c28f743?auto=format&fit=crop&w=1000&q=85",
    alt: "Woman wearing a blue and gold traditional Indian sari",
    tag: "Made in small batches",
    colors: [
      { name: "Indigo", value: "#223b57" },
      { name: "Antique gold", value: "#9d8062" },
    ],
  },
  {
    id: "chandrika",
    name: "The Chandrika",
    description: "Banarasi katan silk",
    price: 38500,
    categories: ["banarasi", "occasion"],
    image: "https://images.unsplash.com/photo-1628477116196-48afe0d209e0?auto=format&fit=crop&w=1000&q=85",
    alt: "Woman wearing a red and brown traditional Indian sari",
    tag: "Only a few woven",
    colors: [
      { name: "Rust", value: "#d47736" },
      { name: "Emerald", value: "#456d46" },
    ],
  },
  {
    id: "aabha",
    name: "The Aabha",
    description: "Handwoven Chanderi silk",
    price: 24500,
    categories: ["silk"],
    image: "https://images.unsplash.com/photo-1572470176170-98fa8abcb741?auto=format&fit=crop&w=1000&q=85",
    alt: "Woman wearing a black and white traditional Indian sari",
    tag: "New to the collection",
    colors: [
      { name: "Ivory", value: "#d7d0bd" },
      { name: "Black", value: "#33312f" },
    ],
  },
  {
    id: "padma",
    name: "The Padma",
    description: "Kanjivaram silk with zari",
    price: 34800,
    categories: ["silk", "occasion"],
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
    alt: "Woman in a coral red saree with a gold border",
    tag: "New season",
    colors: [
      { name: "Coral", value: "#c94e3d" },
      { name: "Gold", value: "#bf9a55" },
    ],
  },
  {
    id: "varnika",
    name: "The Varnika",
    description: "Printed silk with hand-finished border",
    price: 27900,
    categories: ["silk", "banarasi"],
    image: "https://images.unsplash.com/photo-1739429942851-9083ee185d3d?auto=format&fit=crop&w=1000&q=85",
    alt: "Woman in an ivory saree with pink and green woven details",
    tag: "A garden in silk",
    colors: [
      { name: "Emerald", value: "#416d4a" },
      { name: "Ivory", value: "#d7d0bd" },
      { name: "Pink", value: "#b74d6d" },
    ],
  },
];

const filters = [
  { id: "all", label: "All sarees" },
  { id: "silk", label: "Pure silk" },
  { id: "banarasi", label: "Banarasi" },
  { id: "occasion", label: "Occasion" },
];
const featuredProducts = products.slice(0, 4);

function formatPrice(price) {
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

function readCollectionLocation() {
  const [path, query = ""] = window.location.hash.slice(1).split("?");
  return {
    isCollectionPage: path === "collections",
    color: new URLSearchParams(query).get("color") || "",
  };
}

function useReveal(refreshKey) {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [refreshKey]);
}

function Announcement() {
  return (
    <div className="announcement">
      <span>Complimentary shipping on orders over ₹25,000</span>
      <a href="#craft">A little more about us <span aria-hidden="true">↗</span></a>
    </div>
  );
}

function Header({ bagCount, onBag, onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className="site-header">
        <button
          className="icon-button menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <a className="wordmark" href="#home" aria-label="VYĀRA home">
          VYĀRA<span className="wordmark-dot">.</span>
        </a>
        <nav className={`main-nav${menuOpen ? " open" : ""}`} aria-label="Main navigation">
          <a href="#collections" onClick={closeMenu}>The collection</a>
          <a href="#craft" onClick={closeMenu}>Our craft</a>
          <a href="#journal" onClick={closeMenu}>The journal</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button search-toggle" aria-label="Search collection" onClick={onSearch}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.4 4.4" /></svg>
          </button>
          <button className="bag-button" aria-label={`Open shopping bag, ${bagCount} items`} onClick={onBag}>
            Bag <span className="bag-count">{bagCount}</span>
          </button>
        </div>
      </header>
    </>
  );
}

function Hero() {
  const videoRef = useRef(null);
  const [palluSplit, setPalluSplit] = useState(false);

  const togglePallu = () => setPalluSplit((split) => !split);
  const handleHeroClick = (event) => {
    if (event.target.closest("a, button")) return;
    togglePallu();
  };
  const handleHeroKeyDown = (event) => {
    if (event.target !== event.currentTarget || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    togglePallu();
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    video.playbackRate = 0.82;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || motionPreference.matches || document.hidden) {
        video.pause();
        return;
      }
      video.play().catch((error) => console.warn("The hero film could not start playback.", error));
    });
    observer.observe(video);

    const updatePlayback = () => {
      if (motionPreference.matches || document.hidden) video.pause();
      else if (video.getBoundingClientRect().bottom > 0) {
        video.play().catch((error) => console.warn("The hero film could not start playback.", error));
      }
    };
    const handleVideoError = () => console.error("The VYĀRA hero film could not be loaded. The still poster remains visible.");

    motionPreference.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    video.addEventListener("error", handleVideoError);
    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      video.removeEventListener("error", handleVideoError);
    };
  }, []);

  return (
    <section
      className={`hero${palluSplit ? " hero--pallu-split" : ""}`}
      id="home"
      role="group"
      aria-label="VYĀRA saree collection hero"
      aria-expanded={palluSplit}
      tabIndex={0}
      onClick={handleHeroClick}
      onKeyDown={handleHeroKeyDown}
    >
      <video
        ref={videoRef}
        className="hero-film"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/media/saree-pallu-poster.jpg"
        aria-label="A woman in a saree turns as the pallu flows behind her"
      >
        <source src="/media/saree-pallu-film.mp4" type="video/mp4" />
        <source src="https://cdn.pixabay.com/video/2022/10/22/136040-764371296_medium.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade" />
      <svg className="hero-pallu" viewBox="0 0 1440 740" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="pallu-silk" x1="0" y1="0" x2=".9" y2="1">
            <stop offset="0" stopColor="#70132e" />
            <stop offset=".19" stopColor="#c21945" />
            <stop offset=".35" stopColor="#8f1235" />
            <stop offset=".52" stopColor="#e02b58" />
            <stop offset=".68" stopColor="#a51039" />
            <stop offset=".83" stopColor="#d51d4b" />
            <stop offset="1" stopColor="#621027" />
          </linearGradient>
          <linearGradient id="pallu-folds" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff0cc" stopOpacity=".05" />
            <stop offset=".22" stopColor="#fff0cc" stopOpacity=".29" />
            <stop offset=".34" stopColor="#390717" stopOpacity=".2" />
            <stop offset=".56" stopColor="#ffd8a4" stopOpacity=".18" />
            <stop offset=".75" stopColor="#3d0817" stopOpacity=".28" />
            <stop offset="1" stopColor="#fff0cc" stopOpacity=".08" />
          </linearGradient>
          <linearGradient id="pallu-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff0bb" />
            <stop offset=".22" stopColor="#d09b44" />
            <stop offset=".46" stopColor="#f7dc91" />
            <stop offset=".72" stopColor="#a96c25" />
            <stop offset="1" stopColor="#f4d68b" />
          </linearGradient>
          <pattern id="pallu-brocade" width="82" height="74" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="#f5d68c" strokeWidth="1.5" opacity=".82">
              <path d="M41 8c-2 8-12 13-12 23 0 8 5 13 12 17 7-4 12-9 12-17C53 21 43 16 41 8Z" />
              <path d="M41 15c-5 7-6 12 0 18 6-6 5-11 0-18Zm-6 19c4 2 8 2 12 0m-6-1v22" />
              <path d="M15 37c7-6 14-6 20 0-6 6-13 6-20 0Zm33 0c6-6 13-6 20 0-6 6-13 6-20 0Z" />
              <path d="M41 52c-4 5-4 9 0 13 4-4 4-8 0-13ZM10 11l8 7m54-7-8 7M10 63l8-7m54 7-8-7" />
              <circle cx="41" cy="37" r="2" fill="#f5d68c" />
            </g>
          </pattern>
          <pattern id="pallu-border" width="34" height="32" patternUnits="userSpaceOnUse">
            <path d="M17 2 28 16 17 30 6 16 17 2Z" fill="none" stroke="#fff0bb" strokeWidth="1.1" />
            <path d="M17 7 23 16 17 25 11 16 17 7Z" fill="none" stroke="#a96c25" strokeWidth="1.1" />
            <circle cx="17" cy="16" r="2" fill="#fff0bb" />
          </pattern>
          <filter id="pallu-wind" x="-8%" y="-12%" width="116%" height="124%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency=".0015 .005" numOctaves="1" seed="4" result="wind-noise">
              <animate attributeName="baseFrequency" values=".0015 .005;.002 .008;.001 .004;.0015 .005" dur="7s" repeatCount="indefinite" />
            </feTurbulence>
            <feOffset in="wind-noise" dx="0" dy="0" result="drifting-noise">
              <animate attributeName="dx" values="-50;70;150;-20;-50" dur="9s" repeatCount="indefinite" />
              <animate attributeName="dy" values="0;30;-15;20;0" dur="6s" repeatCount="indefinite" />
            </feOffset>
            <feDisplacementMap in="SourceGraphic" in2="drifting-noise" scale="34" xChannelSelector="R" yChannelSelector="G">
              <animate attributeName="scale" values="24;42;28;38;24" dur="6.5s" repeatCount="indefinite" />
            </feDisplacementMap>
          </filter>
          <clipPath id="pallu-half-left" clipPathUnits="userSpaceOnUse"><rect x="0" y="0" width="720" height="740" /></clipPath>
          <clipPath id="pallu-half-right" clipPathUnits="userSpaceOnUse"><rect x="720" y="0" width="720" height="740" /></clipPath>
        </defs>
        <g className="hero-pallu-motion">
          {["left", "right"].map((side) => (
            <g key={side} className={`hero-pallu-half hero-pallu-half--${side}`} clipPath={`url(#pallu-half-${side})`}>
              <path className="hero-pallu-body" d="M-70 390C90 410 200 538 345 582c119 37 157-27 285-60 172-44 244-76 371-180 108-89 195-57 302-172 65-70 94-127 167-153v198c-76 24-100 97-167 166-100 104-202 76-307 130-132 68-199 92-367 117-166 25-213 126-348 77C155 656 81 520-70 493Z" />
              <path className="hero-pallu-pattern" d="M-70 390C90 410 200 538 345 582c119 37 157-27 285-60 172-44 244-76 371-180 108-89 195-57 302-172 65-70 94-127 167-153v198c-76 24-100 97-167 166-100 104-202 76-307 130-132 68-199 92-367 117-166 25-213 126-348 77C155 656 81 520-70 493Z" />
              <path className="hero-pallu-folds" d="M-70 390C90 410 200 538 345 582c119 37 157-27 285-60 172-44 244-76 371-180 108-89 195-57 302-172 65-70 94-127 167-153v198c-76 24-100 97-167 166-100 104-202 76-307 130-132 68-199 92-367 117-166 25-213 126-348 77C155 656 81 520-70 493Z" />
              <path className="hero-pallu-ridge hero-pallu-ridge--light" d="M-55 426C82 450 195 565 345 610c118 36 158-26 283-60 172-45 246-76 371-179 111-91 198-60 308-174" />
              <path className="hero-pallu-ridge hero-pallu-ridge--shadow" d="M-42 463C98 486 206 601 350 647c119 37 163-23 290-57 169-45 244-75 368-177 108-90 194-59 301-171" />
              <path className="hero-pallu-hem-band" d="M-70 390C90 410 200 538 345 582c119 37 157-27 285-60 172-44 244-76 371-180 108-89 195-57 302-172 65-70 94-127 167-153" />
              <path className="hero-pallu-hem-band hero-pallu-hem-band--lower" d="M-70 493C81 520 155 656 281 702c135 49 182-52 348-77 168-25 235-49 367-117 105-54 207-26 307-130 67-69 91-142 167-166" />
              <path className="hero-pallu-border-weave" d="M-70 390C90 410 200 538 345 582c119 37 157-27 285-60 172-44 244-76 371-180 108-89 195-57 302-172 65-70 94-127 167-153" />
              <path className="hero-pallu-border-weave hero-pallu-border-weave--lower" d="M-70 493C81 520 155 656 281 702c135 49 182-52 348-77 168-25 235-49 367-117 105-54 207-26 307-130 67-69 91-142 167-166" />
            </g>
          ))}
        </g>
      </svg>
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> Woven by hand. Kept forever.</p>
        <h1>Some things<br />are <em>felt.</em></h1>
        <p className="hero-description">A saree is never just what you wear.<br />It is everything you carry with you.</p>
        <a href="#shop" className="button button-light">Discover the collection <span aria-hidden="true">↗</span></a>
      </div>
      <div className="hero-bottom">
        <span>HANDWOVEN IN INDIA</span>
        <button className="pallu-toggle" type="button" onClick={togglePallu} aria-pressed={palluSplit}>
          {palluSplit ? "BRING THE PALLU BACK" : "LET THE PALLU FLOW"}
        </button>
        <a href="#shop" aria-label="Scroll to collection" className="scroll-indicator">SCROLL TO DISCOVER <span>↓</span></a>
      </div>
      <div className="hero-number" aria-hidden="true">01</div>
      <PalluHem variant="hero" />
    </section>
  );
}

function PalluHem({ variant }) {
  return (
    <div className={`pallu-hem pallu-hem--${variant}`} aria-hidden="true">
      <span className="pallu-fringe" />
    </div>
  );
}

function Intro() {
  return (
    <section className="intro section-pad">
      <div className="intro-aside reveal">
        <span className="eyebrow">A quieter kind of luxury</span>
        <span className="vertical-rule" />
        <span className="tiny-note">EST. WITH INTENTION<br />IN INDIA</span>
      </div>
      <div className="intro-main reveal">
        <p className="intro-lead">Made slowly.<br />Worn <em>your way.</em></p>
        <div className="intro-bottom">
          <p>From the first silk thread to the last zari detail, each VYĀRA saree is shaped by hands that have known this craft for generations.</p>
          <a className="text-link" href="#craft">The art of taking time <span>↗</span></a>
        </div>
      </div>
      <PalluHem variant="intro" />
    </section>
  );
}

function ProductCard({ product, index, onAdd, onView, onColorSelect }) {
  function tiltCard(event) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${y * -5}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 5}deg`);
  }

  function resetTilt(event) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <article className="product-card reveal" data-category={product.categories.join(" ")} data-price={product.price} data-name={product.name}>
      <a
        className="product-image-wrap"
        href={`#product-${product.id}`}
        aria-label={`View ${product.name} saree`}
        onClick={(event) => {
          event.preventDefault();
          onView(product);
        }}
        onPointerMove={tiltCard}
        onPointerLeave={resetTilt}
      >
        <img src={product.image} alt={product.alt} loading="lazy" />
        <span className="product-tag">{product.tag}</span>
        <span className="product-number">{String(index + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}</span>
      </a>
      <div className="product-meta">
        <div><h3>{product.name}</h3><p>{product.description}</p></div>
        <span>{formatPrice(product.price)}</span>
      </div>
      <div className="product-bottom">
        <div className="swatches">
          {product.colors.map((color) => (
            <button
              key={color.name}
              type="button"
              className="color-swatch"
              style={{ "--swatch": color.value }}
              aria-label={`Show ${color.name} sarees`}
              title={`Show ${color.name} sarees`}
              onClick={() => onColorSelect(color.name)}
            />
          ))}
        </div>
        <button className="add-button" onClick={() => onAdd(product)}>Add to bag <span>+</span></button>
      </div>
    </article>
  );
}

function Collection({ filter, setFilter, colorFilter, onColorSelect, onAdd, onView, fullPage = false }) {
  const [sort, setSort] = useState("featured");
  const collectionItems = fullPage ? products : featuredProducts;

  const visibleProducts = useMemo(() => {
    const filtered = collectionItems.filter((product) =>
      (filter === "all" || product.categories.includes(filter))
      && (!colorFilter || product.colors.some((color) => color.name === colorFilter))
    );
    if (sort === "low") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [collectionItems, colorFilter, filter, sort]);

  return (
    <section className={`collection section-pad${fullPage ? " collection--page" : ""}`} id={fullPage ? "collections" : "shop"}>
      <div className="section-heading reveal">
        <div>
          <p className="eyebrow">{fullPage ? "The VYĀRA collection · 2026" : "A study in silk · 01"}</p>
          <h2>{fullPage ? <>Sarees to keep.<br /><em>Stories to wear.</em></> : <>For the moments<br />that <em>become memories.</em></>}</h2>
        </div>
        <p className="section-description">{fullPage ? "Explore handwoven silks, considered color, and details made to be kept." : "No two drapes are exactly alike. Find the one that feels like you."}</p>
      </div>
      <div className="collection-toolbar">
        <div className="filter-list" aria-label="Filter sarees">
          {filters.map((option) => (
            <button
              key={option.id}
              className={`filter-button${filter === option.id ? " active" : ""}`}
              data-filter={option.id}
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              {option.label}{option.id === "all" ? <span>{String(collectionItems.length).padStart(2, "0")}</span> : null}
            </button>
          ))}
        </div>
        <label className="sort-control">SORT BY
          <select aria-label="Sort collection" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>
      {fullPage ? (
        <div className="color-filter-row" aria-label="Filter by saree color">
          <span>COLOR</span>
          <button type="button" className={!colorFilter ? "active" : ""} aria-pressed={!colorFilter} onClick={() => onColorSelect("")}>All colors</button>
          {[...new Set(products.flatMap((product) => product.colors.map((color) => color.name)))].map((colorName) => {
            const color = products.flatMap((product) => product.colors).find((entry) => entry.name === colorName);
            return (
              <button
                type="button"
                key={colorName}
                className={`color-filter${colorFilter === colorName ? " active" : ""}`}
                aria-pressed={colorFilter === colorName}
                onClick={() => onColorSelect(colorName)}
              >
                <i style={{ "--swatch": color.value }} />{colorName}
              </button>
            );
          })}
        </div>
      ) : null}
      <div className="product-grid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} index={products.indexOf(product)} onAdd={onAdd} onView={onView} onColorSelect={onColorSelect} />
        ))}
      </div>
      {!visibleProducts.length ? <p className="empty-collection">No sarees match those filters. Try another color or weave.</p> : null}
      <div className="collection-foot reveal">
        <span>{fullPage ? "SIX SAREES. A THOUSAND WAYS TO FEEL." : "FOUR SAREES. A THOUSAND WAYS TO FEEL."}</span>
        {fullPage ? (
          <a className="text-link" href="#home">Back to the VYĀRA story <span>↗</span></a>
        ) : (
          <a className="text-link" href="#collections" onClick={() => { setFilter("all"); onColorSelect(""); setSort("featured"); }}>
            View the entire collection <span>↗</span>
          </a>
        )}
      </div>
      <PalluHem variant="collection" />
    </section>
  );
}

function Craft() {
  return (
    <section className="craft" id="craft">
      <div className="craft-photo reveal">
        <img src="https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1400&q=85" alt="The intricate texture and craftsmanship of handwoven silk" loading="lazy" />
        <span className="photo-caption">THE BEAUTY IS IN WHAT YOU ALMOST MISS.</span>
      </div>
      <div className="craft-copy reveal">
        <p className="eyebrow">A thread through generations</p>
        <h2>There is a<br />person behind<br /><em>every thread.</em></h2>
        <p>In quiet workshops across India, master weavers carry forward an art no machine can imitate. A motif at a time. A thread at a time. Always by hand.</p>
        <a className="button button-dark" href="#journal">A closer look at our craft <span>↗</span></a>
        <div className="craft-stamp"><span>MADE<br />BY HAND</span><i>✳</i></div>
      </div>
      <PalluHem variant="craft" />
    </section>
  );
}

function QuoteSection() {
  return (
    <section className="quote-section">
      <div className="quote-text reveal">
        <span className="quote-mark">“</span>
        <blockquote>Somewhere between<br />your grandmother&apos;s stories<br />and your <em>own becoming,</em><br />there is a saree.</blockquote>
        <span className="quote-attribution">A NOTE FROM VYĀRA</span>
      </div>
      <div className="quote-image reveal">
        <img src="https://images.unsplash.com/photo-1739429942851-9083ee185d3d?auto=format&fit=crop&w=1200&q=85" alt="Woman wearing a traditional Indian sari, walking through a park" loading="lazy" />
      </div>
      <PalluHem variant="quote" />
    </section>
  );
}

function Journal() {
  return (
    <section className="journal section-pad" id="journal">
      <div className="journal-head reveal">
        <div><p className="eyebrow">Notes from the loom</p><h2>The art of <em>wearing a story.</em></h2></div>
        <a className="text-link" href="#newsletter">Read the journal <span>↗</span></a>
      </div>
      <a href="#newsletter" className="journal-card reveal">
        <div className="journal-image">
          <img src="https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1100&q=80" alt="Traditional handloom fabric woven with care" loading="lazy" />
        </div>
        <div className="journal-info">
          <span>THE VYĀRA JOURNAL &nbsp;·&nbsp; 5 MIN READ</span>
          <h3>What a handloom remembers.</h3>
          <p>On old looms, unhurried hands, and the beautiful things we choose to keep.</p>
          <span className="journal-arrow">↗</span>
        </div>
      </a>
      <PalluHem variant="journal" />
    </section>
  );
}

function Newsletter() {
  const [message, setMessage] = useState("");

  function subscribe(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = form.get("email");
    setMessage(`You’re on the list. Look out for a note at ${email}.`);
    event.currentTarget.reset();
  }

  return (
    <section className="newsletter" id="newsletter">
      <div className="newsletter-inner reveal">
        <span className="eyebrow">A letter, now and then</span>
        <h2>For the love of<br /><em>beautiful things.</em></h2>
        <p>Stories from the loom, first looks at new weaves, and little things worth keeping.</p>
        <form className="newsletter-form" onSubmit={subscribe}>
          <label className="sr-only" htmlFor="email">Your email address</label>
          <input id="email" name="email" type="email" placeholder="Your email address" required />
          <button type="submit">Count me in <span>↗</span></button>
        </form>
        <p className="form-message" aria-live="polite">{message}</p>
        <span className="newsletter-note">A thoughtful note only. Never noise.</span>
      </div>
      <PalluHem variant="newsletter" />
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a className="wordmark footer-wordmark" href="#home">VYĀRA<span className="wordmark-dot">.</span></a>
        <p>Keep what you love.<br />Wear it into your story.</p>
        <div className="footer-links">
          <a href="#collections">The collection</a><a href="#craft">Our craft</a>
          <a href="#journal">The journal</a><a href="mailto:hello@vyara.in">Get in touch</a>
        </div>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </div>
      <div className="footer-bottom">
        <span>© VYĀRA 2026</span><span>MADE WITH CARE, IN INDIA</span><a href="#home">INSTAGRAM ↗</a>
      </div>
      <PalluHem variant="footer" />
    </footer>
  );
}

function SearchPanel({ isOpen, onClose, onSelect }) {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
    else {
      setQuery("");
      setMessage("");
    }
  }, [isOpen]);

  function submit(event) {
    event.preventDefault();
    const match = products.find((product) => product.name.toLowerCase().includes(query.trim().toLowerCase()));
    if (!query.trim()) {
      setMessage("Enter a saree name to search.");
      return;
    }
    if (!match) {
      setMessage("No exact match. Try Gulmohar, Nilambari, Chandrika, Aabha, Padma or Varnika.");
      return;
    }
    onSelect(match);
    onClose();
  }

  return (
    <div className={`search-panel${isOpen ? " active" : ""}`} aria-hidden={!isOpen} inert={isOpen ? undefined : ""}>
      <button className="panel-close search-close" aria-label="Close search" onClick={onClose}>×</button>
      <p className="eyebrow">Find something lovely</p>
      <form className="search-form" onSubmit={submit}>
        <input ref={inputRef} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection…" aria-label="Search the collection" tabIndex={isOpen ? 0 : -1} />
        <button type="submit" tabIndex={isOpen ? 0 : -1}>Search ↗</button>
      </form>
      <p className="search-message" aria-live="polite">{message}</p>
    </div>
  );
}

function BagPanel({ cart, isOpen, onClose, onChange, onShop, onCheckout }) {
  const items = Object.values(cart);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function updateItem(id, action) {
    const item = cart[id];
    if (!item) return;
    if (action === "remove" || (action === "decrease" && item.quantity === 1)) {
      onChange((current) => {
        const next = { ...current };
        delete next[id];
        return next;
      });
      return;
    }
    onChange((current) => ({
      ...current,
      [id]: { ...current[id], quantity: current[id].quantity + (action === "increase" ? 1 : -1) },
    }));
  }

  return (
    <aside className={`bag-panel${items.length ? "" : " empty"}${isOpen ? " active" : ""}`} aria-hidden={!isOpen} inert={isOpen ? undefined : ""}>
      <div className="bag-heading">
        <div><span className="eyebrow">A little something</span><h2>Your bag <span className="bag-count">{count}</span></h2></div>
        <button className="panel-close bag-close" aria-label="Close bag" onClick={onClose}>×</button>
      </div>
      <div className="bag-items">
        {items.map((item) => (
          <div className="bag-item" key={item.id}>
            <img className="bag-thumb" src={item.image} alt="" />
            <div>
              <h3>{item.name}</h3><p>Handwoven in India</p>
              <div className="quantity-controls">
                <button onClick={() => updateItem(item.id, "decrease")} aria-label={`Remove one ${item.name}`}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateItem(item.id, "increase")} aria-label={`Add one ${item.name}`}>+</button>
              </div>
            </div>
            <div>
              <span className="bag-item-price">{formatPrice(item.price * item.quantity)}</span>
              <button className="remove-item" onClick={() => updateItem(item.id, "remove")}>Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="bag-empty">
        <span>✳</span><p>Your bag is waiting<br />for something beautiful.</p>
        <a href="#collections" className="text-link bag-shop-link" onClick={onShop}>Explore the collection <span>↗</span></a>
      </div>
      <div className="bag-footer">
        <p><span>Subtotal</span><strong className="bag-subtotal">{formatPrice(subtotal)}</strong></p>
        <span>Shipping and taxes calculated at checkout.</span>
        <button className="checkout-button" onClick={onCheckout}>Continue to checkout <span>↗</span></button>
      </div>
    </aside>
  );
}

export default function App() {
  const [cart, setCart] = useState({});
  const [activePanel, setActivePanel] = useState(null);
  const [toast, setToast] = useState("");
  const [collectionFilter, setCollectionFilter] = useState("all");
  const [collectionColor, setCollectionColor] = useState(() => readCollectionLocation().color);
  const [isCollectionPage, setIsCollectionPage] = useState(() => readCollectionLocation().isCollectionPage);
  const toastTimer = useRef(null);
  const bagCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);

  useReveal(`${isCollectionPage}-${collectionFilter}-${collectionColor}`);

  useEffect(() => {
    document.body.classList.toggle("panel-open", activePanel !== null);
    return () => document.body.classList.remove("panel-open");
  }, [activePanel]);

  useEffect(() => {
    function syncCollectionRoute() {
      const location = readCollectionLocation();
      setIsCollectionPage(location.isCollectionPage);
      setCollectionColor(location.color);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.addEventListener("hashchange", syncCollectionRoute);
    return () => window.removeEventListener("hashchange", syncCollectionRoute);
  }, []);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setActivePanel(null);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  function announce(message) {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2400);
  }

  function addToBag(product) {
    setCart((current) => ({
      ...current,
      [product.id]: {
        ...product,
        quantity: (current[product.id]?.quantity ?? 0) + 1,
      },
    }));
    announce(`${product.name} added to your bag`);
  }

  function openBag() {
    setActivePanel("bag");
  }

  function openSearch() {
    setActivePanel("search");
  }

  function showProduct(product) {
    setCollectionFilter("all");
    setCollectionColor("");
    document.querySelectorAll(".product-card").forEach((card) => card.classList.remove("search-highlight"));
    const needsCollectionPage = !readCollectionLocation().isCollectionPage || Boolean(readCollectionLocation().color);
    if (needsCollectionPage) window.location.hash = "#collections";
    window.setTimeout(() => {
      const card = document.querySelector(`[data-name="${product.name}"]`);
      if (!card) return;
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.add("search-highlight");
      window.setTimeout(() => card.classList.remove("search-highlight"), 1700);
    }, needsCollectionPage ? 180 : 0);
  }

  function selectCollectionColor(color) {
    setCollectionFilter("all");
    setCollectionColor(color);
    const hash = color
      ? `#collections?color=${encodeURIComponent(color)}`
      : "#collections";
    if (readCollectionLocation().isCollectionPage) {
      window.history.replaceState(null, "", hash);
    } else {
      window.location.hash = hash;
    }
  }

  return (
    <>
      <Announcement />
      <Header bagCount={bagCount} onBag={openBag} onSearch={openSearch} />
      <main>
        {isCollectionPage ? (
          <Collection
            fullPage
            filter={collectionFilter}
            setFilter={setCollectionFilter}
            colorFilter={collectionColor}
            onColorSelect={selectCollectionColor}
            onAdd={addToBag}
            onView={(product) => announce(`${product.name} · ${formatPrice(product.price)} · Add it to your bag to make it yours.`)}
          />
        ) : (
          <>
            <Hero />
            <Intro />
            <Collection
              filter={collectionFilter}
              setFilter={setCollectionFilter}
              colorFilter={collectionColor}
              onColorSelect={selectCollectionColor}
              onAdd={addToBag}
              onView={(product) => announce(`${product.name} · ${formatPrice(product.price)} · Add it to your bag to make it yours.`)}
            />
            <Craft />
            <QuoteSection />
            <Journal />
            <Newsletter />
          </>
        )}
      </main>
      <Footer />
      <SearchPanel isOpen={activePanel === "search"} onClose={() => setActivePanel(null)} onSelect={showProduct} />
      <BagPanel
        cart={cart}
        isOpen={activePanel === "bag"}
        onClose={() => setActivePanel(null)}
        onChange={setCart}
        onShop={() => setActivePanel(null)}
        onCheckout={() => announce("Thank you. Secure checkout is coming soon.")}
      />
      <button className={`overlay${activePanel ? " active" : ""}`} aria-label="Close panel" onClick={() => setActivePanel(null)} />
      <div className={`toast${toast ? " visible" : ""}`} role="status" aria-live="polite">{toast}</div>
    </>
  );
}
