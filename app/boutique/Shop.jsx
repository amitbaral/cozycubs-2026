"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Heart,
  Search,
  Menu,
  ShoppingBag,
  X,
  ArrowLeft,
  Check,
} from "lucide-react";
import "./shop.css";
const cats = ["Mugs", "Water bottles", "Lunchboxes", "Bedding", "Keyrings"];
const products = [
  "Strawberry Mug",
  "Daisy Bottle",
  "Daisy Lunchbox",
  "Meadow Doona Set",
  "Daisy Mug",
  "Rainbow Mug",
  "Heart Mug",
  "Daisy Keyring",
].map((name, id) => ({
  id,
  name,
  cat: cats[[0, 1, 2, 3, 0, 0, 0, 4][id]],
  price: [19.95, 34.95, 29.95, 99, 19.95, 19.95, 19.95, 14.95][id],
}));
const money = (n) => "$" + n.toFixed(2);
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function motion(e, tilt = false) {
  if (e.pointerType !== "mouse" || still()) return;
  const el = e.currentTarget,
    b = el.getBoundingClientRect();
  el.style.transform = tilt
    ? "perspective(800px) rotateY(" +
      Math.max(-6, Math.min(6, e.movementX * 0.45)) +
      "deg)"
    : "translate(" +
      (e.clientX - b.left - b.width / 2) * 0.07 +
      "px," +
      (e.clientY - b.top - b.height / 2) * 0.14 +
      "px)";
  clearTimeout(el.resetMotion);
  el.resetMotion = setTimeout(
    () => (el.style.transform = ""),
    tilt ? 140 : 450,
  );
}
function Photo({ id, label = "", font, ink }) {
  const [loaded, set] = useState(false);
  return (
    <div
      className="ccPhoto"
      style={{ "--x": id % 4, "--y": Math.floor(id / 4) + 2 }}
    >
      <img
        src="/studio.webp"
        alt={products[id].name}
        ref={(el) => {
          if (el?.naturalWidth && !loaded) set(true);
        }}
        onLoad={() => set(true)}
        style={{ opacity: loaded ? 1 : 0 }}
      />
      {label && (
        <b
          style={{
            left: products[id].cat === "Mugs" ? "45%" : "50%",
            top: id === 2 ? "53%" : id === 7 ? "59%" : "49%",
            fontFamily: font,
            color: ink,
            fontSize: Math.min(8, 42 / label.length) + "cqw",
          }}
        >
          {label}
        </b>
      )}
    </div>
  );
}
function Hold({ clear }) {
  const timer = useRef(null),
    [ask, set] = useState(false);
  function cancel() {
    clearTimeout(timer.current);
    timer.current = null;
  }
  useEffect(() => cancel, []);
  return ask ? (
    <div className="ccRow">
      <button onClick={clear}>Confirm clear</button>
      <button onClick={() => set(false)}>Cancel</button>
    </div>
  ) : (
    <button
      className="ccHold"
      onPointerDown={(e) => {
        if (e.button === 0) {
          e.currentTarget.setPointerCapture(e.pointerId);
          timer.current = setTimeout(clear, 900);
        }
      }}
      onPointerCancel={cancel}
      onLostPointerCapture={cancel}
      onPointerUp={cancel}
      onClick={() => set(true)}
    >
      Hold to clear bag
    </button>
  );
}
export default function Shop() {
  const [page, go] = useState("Home"),
    [item, pick] = useState(null),
    [modal, show] = useState(""),
    [query, type] = useState(""),
    [saved, save] = useState([]),
    [bag, update] = useState([]),
    [personal, toggle] = useState(false),
    [label, write] = useState(""),
    [font, style] = useState("Georgia"),
    [ink, tint] = useState("#501633"),
    [sort, order] = useState("Featured"),
    [busy, wait] = useState(false),
    [filter, limit] = useState(false);
  const dialog = useRef(),
    job = useRef();
  useEffect(() => {
    if (modal) dialog.current.showModal();
    else dialog.current.close();
  }, [modal]);
  useEffect(() => () => clearTimeout(job.current), []);
  function navigate(to, p = null, custom = false) {
    if (busy) return;
    go(to);
    pick(p);
    toggle(custom);
    write("");
    type("");
    show("");
    limit(false);
    order("Featured");
    window.scrollTo(0, 0);
  }
  const visible = products.filter(
    (p) =>
      (page === "Home" ||
        page === "Shop all" ||
        p.cat === page ||
        (page === "Saved" && saved.includes(p.id))) &&
      (!filter || p.price < 25),
  );
  if (sort !== "Featured")
    visible.sort(
      (a, b) => (a.price - b.price) * (sort === "Low to high" ? 1 : -1),
    );
  const price = (item?.price || 0) + (personal ? 5 : 0);
  function add(e) {
    e.preventDefault();
    if (busy || (personal && !label.trim())) return;
    wait(true);
    job.current = setTimeout(
      () => {
        update((old) => [
          ...old,
          { ...item, label: personal ? label.trim() : "", price, font, ink },
        ]);
        wait(false);
        show("Bag");
      },
      still() ? 0 : 550,
    );
  }
  function heart(p) {
    const on = saved.includes(p.id);
    return (
      <button
        type="button"
        className="ccHeart"
        aria-label={"Save " + p.name}
        aria-pressed={on}
        onClick={() =>
          save(on ? saved.filter((v) => v !== p.id) : [...saved, p.id])
        }
      >
        <Heart size={20} />
      </button>
    );
  }
  const nav = ["Shop all", ...cats, "Saved"].map((t) => (
    <button key={t} onClick={() => navigate(t)}>
      {t}
    </button>
  ));
  return (
    <div className="cc">
      <header>
        <div className="ccRow">
          <button aria-label="Menu" onClick={() => show("Menu")}>
            <Menu />
          </button>
          <button aria-label="Search" onClick={() => show("Search")}>
            <Search size={21} />
          </button>
        </div>
        <button
          aria-label="Cozy Cubs home"
          className="ccBrand"
          onClick={() => navigate("Home")}
        >
          <img src="/logo.webp" alt="Cozy Cubs" />
          Cozy Cubs
        </button>
        <div className="ccRow">
          <button aria-label="Saved" onClick={() => navigate("Saved")}>
            <Heart size={21} fill={saved.length ? "currentColor" : "none"} />
          </button>
          <button aria-label="Bag" onClick={() => show("Bag")}>
            <ShoppingBag />
            {bag.length || ""}
          </button>
        </div>
      </header>
      <nav>{nav}</nav>
      {page === "Home" && (
        <section className="ccHero">
          <div>
            <h1>Make it yours.</h1>
            <p>Choose the original design or add a name.</p>
            <button
              onPointerMove={(e) => motion(e)}
              className="ccPrimary"
              onClick={() => navigate("Shop all")}
            >
              Shop all products
            </button>
          </div>
          <figure>
            <img
              src="/studio.webp"
              alt="Personalised gifts and floral bedding"
            />
          </figure>
        </section>
      )}
      <main>
        {page === "Home" ? (
          <>
            <h2>Shop by category</h2>
            <div className="ccCats">
              {cats.map((t, i) => (
                <button key={t} onClick={() => navigate(t)}>
                  <Photo id={[0, 1, 2, 3, 7][i]} />
                  {t}
                </button>
              ))}
            </div>
            <h2>Our favourites</h2>
          </>
        ) : (
          <button
            className="ccBack"
            onClick={() => navigate(item ? page : "Home")}
          >
            <ArrowLeft size={16} /> {item ? page : "Home"}
          </button>
        )}
        {item ? (
          <form onSubmit={add}>
            <div>
              <Photo
                id={item.id}
                label={personal ? label : ""}
                font={font}
                ink={ink}
              />
              {heart(item)}
            </div>
            <section>
              <h1>{item.name}</h1>
              <h2 aria-live="polite">{money(price)}</h2>
              <div className="ccTabs" data-active={personal}>
                <button
                  type="button"
                  aria-pressed={!personal}
                  onClick={() => toggle(false)}
                >
                  Original design
                </button>
                <button
                  type="button"
                  aria-pressed={personal}
                  onClick={() => toggle(true)}
                >
                  Add a name +$5
                </button>
              </div>
              {personal && (
                <fieldset>
                  <label>
                    Name
                    <input
                      required
                      maxLength={12}
                      value={label}
                      placeholder="Your name"
                      onChange={(e) => write(e.target.value)}
                    />
                  </label>
                  <label>
                    Font
                    <select
                      value={font}
                      onChange={(e) => style(e.target.value)}
                    >
                      <option value="Georgia">Serif</option>
                      <option value="Arial">Sans</option>
                      <option value="cursive">Script</option>
                    </select>
                  </label>
                  <div className="ccRow">
                    {["#501633", "#33604c", "#994225", "#222"].map((c) => (
                      <button
                        key={c}
                        type="button"
                        aria-label={"Text colour " + c}
                        className="ccInk"
                        style={{ background: c }}
                        onClick={() => tint(c)}
                      >
                        {ink === c && <Check />}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}
              <button
                className="ccPrimary"
                disabled={busy || (personal && !label.trim())}
                aria-busy={busy}
              >
                {busy ? "Adding…" : "Add to cart"}
              </button>
              <small>
                Design preview · Sample prices in AUD. No payment will be taken.
              </small>
              {item.id === 3 && (
                <a href="/customize">Open the full bedding designer</a>
              )}
            </section>
          </form>
        ) : (
          <>
            {page !== "Home" && (
              <>
                <h1>{page}</h1>
                <div className="ccFilters">
                  <button
                    role="switch"
                    aria-checked={filter}
                    onClick={() => limit(!filter)}
                  >
                    <i />
                    Under $25
                  </button>
                  <select
                    aria-label="Sort"
                    onChange={(e) => order(e.target.value)}
                    value={sort}
                  >
                    <option>Featured</option>
                    <option>Low to high</option>
                    <option>High to low</option>
                  </select>
                </div>
              </>
            )}
            <div className="ccGrid">
              {visible.map((p) => (
                <article key={p.id} onPointerMove={(e) => motion(e, true)}>
                  <button onClick={() => navigate(page, p)}>
                    <Photo id={p.id} />
                    {p.name}
                    <br />
                    {money(p.price)}
                  </button>
                  {heart(p)}
                  <button
                    className="ccLink"
                    onClick={() => navigate(page, p, true)}
                  >
                    Personalise
                  </button>
                </article>
              ))}
            </div>
            {!visible.length && (
              <p>
                {page === "Saved" && !filter
                  ? "Tap a heart to save a favourite."
                  : "No matches. Try changing the filter."}
              </p>
            )}
          </>
        )}
      </main>
      <footer>
        Cozy Cubs Australia · Design preview · Sample products and prices{" "}
        <a href="/collections">Visit the store ↗</a>
      </footer>
      <dialog
        ref={dialog}
        data-mode={modal}
        aria-label={modal || "Shop"}
        onCancel={() => show("")}
        onClick={(e) => {
          if (e.target === dialog.current) show("");
        }}
      >
        <section>
          <div className="ccRow">
            <h2>{modal}</h2>
            <button aria-label="Close" onClick={() => show("")}>
              <X />
            </button>
          </div>
          {modal === "Menu" ? (
            nav
          ) : modal === "Search" ? (
            <>
              <input
                autoFocus
                type="search"
                aria-label="Search products"
                placeholder="Search products"
                value={query}
                onChange={(e) => type(e.target.value)}
              />
              {products
                .filter((p) =>
                  (p.name + " " + p.cat)
                    .toLowerCase()
                    .includes(query.trim().toLowerCase()),
                )
                .map((p) => (
                  <button key={p.id} onClick={() => navigate("Shop all", p)}>
                    {p.name}
                  </button>
                ))}
              {!products.some((p) =>
                (p.name + " " + p.cat)
                  .toLowerCase()
                  .includes(query.trim().toLowerCase()),
              ) && <p>No products found</p>}
            </>
          ) : (
            modal === "Bag" && (
              <>
                {bag.map((p, i) => (
                  <div key={i} className="ccLine">
                    <Photo {...p} />
                    <span>
                      {p.name}
                      <br />
                      {p.label || "Original design"} · {money(p.price)}
                    </span>
                    <button
                      aria-label="Remove"
                      onClick={() => update(bag.filter((_, j) => j !== i))}
                    >
                      <X size={17} />
                    </button>
                  </div>
                ))}
                {bag.length ? (
                  <>
                    <h3>
                      Subtotal {money(bag.reduce((n, p) => n + p.price, 0))}
                    </h3>
                    <Hold clear={() => update([])} />
                    <small>Preview bag only · Checkout disabled</small>
                  </>
                ) : (
                  <p>Your bag is empty.</p>
                )}
                <button className="ccPrimary" onClick={() => show("")}>
                  Continue shopping
                </button>
              </>
            )
          )}
        </section>
      </dialog>
    </div>
  );
}
