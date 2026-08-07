"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Category = "全部" | "禮盒項目" | "飯類" | "便當類" | "湯類" | "單點類";
type Product = {
  id: string;
  name: string;
  price: number;
  category: Exclude<Category, "全部">;
  image: string;
  description: string;
  badge?: string;
  sold: number;
};

const products: Product[] = [
  { id: "golden-kimchi", name: "黃金泡菜", price: 99, category: "禮盒項目", image: "/images/golden-kimchi.jpg", description: "微甜微辣、清脆開胃，冷藏即食也適合搭配正餐。", badge: "禮盒熱銷", sold: 356 },
  { id: "golden-king-oyster-mushroom", name: "黃金杏鮑菇", price: 99, category: "禮盒項目", image: "/images/golden-king-oyster-mushroom.jpg", description: "杏鮑菇飽滿彈嫩，醬香濃郁，是開胃與下酒的好搭檔。", badge: "人氣伴手禮", sold: 312 },
  { id: "golden-baby-corn", name: "黃金玉米筍", price: 99, category: "禮盒項目", image: "/images/golden-baby-corn.jpg", description: "爽脆玉米筍裹上黃金醬汁，清甜中帶著溫潤蒜香。", sold: 264 },
  { id: "golden-cucumber", name: "黃金小黃瓜", price: 99, category: "禮盒項目", image: "/images/golden-cucumber.jpg", description: "爽口小黃瓜搭配特製黃金醬，冰涼品嚐最開胃。", sold: 238 },
  { id: "pigsen-chili-sauce", name: "豬鱻生辣椒醬", price: 99, category: "禮盒項目", image: "/images/pigsen-chili-sauce.png", description: "香辣椒碎融合蒜香與油潤口感，拌飯、拌麵都夠味。", badge: "新品上市", sold: 86 },
  { id: "pork-chop-rice", name: "招牌排骨飯", price: 70, category: "飯類", image: "/images/braised-pork-chop-rice.png", description: "整片滷排骨鋪滿熱飯，鹹香入味、份量實在。", badge: "人氣必吃", sold: 328 },
  { id: "kong-rou-rice", name: "古早味爌肉飯", price: 60, category: "飯類", image: "/images/kong-rou-rice.png", description: "慢火滷製、醬香濃郁，搭配當日家常配菜。", badge: "店內熱賣", sold: 286 },
  { id: "pig-skin-rice", name: "豬皮飯", price: 60, category: "飯類", image: "/images/pig-skin-rice.png", description: "Q嫩膠質、滷汁透亮，是 Google 精選餐點之一。", badge: "特色餐點", sold: 199 },
  { id: "minced-pork-rice", name: "肉燥飯", price: 50, category: "飯類", image: "/images/minced-pork-rice.png", description: "肥瘦適中、油香不膩，經典台式日常好味。", sold: 419 },
  { id: "cartilage-rice", name: "軟骨飯", price: 80, category: "飯類", image: "/images/kong-rou-rice.png", description: "軟嫩帶膠質，滷香完整包裹每一口白飯。", sold: 168 },
  { id: "pork-chop-bento", name: "排骨便當", price: 110, category: "便當類", image: "/images/braised-pork-chop-rice.png", description: "大塊排骨、白飯與家常配菜，一盒吃得飽足。", badge: "便當首選", sold: 237 },
  { id: "red-yeast-pork-bento", name: "紅糟肉便當", price: 100, category: "便當類", image: "/images/kong-rou-rice.png", description: "紅糟香氣溫潤，肉質厚實，店內特色便當。", sold: 143 },
  { id: "cartilage-bento", name: "軟骨便當", price: 95, category: "便當類", image: "/images/pig-skin-rice.png", description: "軟骨慢滷入味，搭配每日準備的便當配菜。", sold: 126 },
  { id: "minced-pork-bento", name: "肉燥便當", price: 80, category: "便當類", image: "/images/minced-pork-rice.png", description: "招牌肉燥加上完整配菜，簡單、耐吃、很台味。", sold: 214 },
  { id: "mala-duck-blood", name: "麻辣鴨血", price: 80, category: "湯類", image: "/images/mala-duck-blood.png", description: "鴨血滑嫩、湯頭麻香，暖胃又過癮。", badge: "暖胃推薦", sold: 243 },
  { id: "daily-soup", name: "每日湯品", price: 30, category: "湯類", image: "/images/mala-duck-blood.png", description: "每日依現場準備供應，請於取餐時確認口味。", sold: 136 },
  { id: "braised-tofu", name: "滷豆腐", price: 20, category: "單點類", image: "/images/pig-skin-rice.png", description: "吸飽滷汁的家常豆腐，便當加菜剛剛好。", sold: 182 },
];

const categories: Category[] = ["全部", "禮盒項目", "飯類", "便當類", "湯類", "單點類"];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("全部");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("popular");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const saved = window.localStorage.getItem("pigsen-cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    window.localStorage.setItem("pigsen-cart", JSON.stringify(cart));
  }, [cart]);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const result = products.filter((product) =>
      (activeCategory === "全部" || product.category === activeCategory) &&
      (!normalized || product.name.toLowerCase().includes(normalized) || product.description.toLowerCase().includes(normalized)),
    );
    return [...result].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      return b.sold - a.sold;
    });
  }, [activeCategory, query, sort]);

  const cartItems = products.filter((product) => cart[product.id]).map((product) => ({ ...product, quantity: cart[product.id] }));
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function updateCart(id: string, delta: number) {
    setCart((current) => {
      const next = Math.max(0, (current[id] || 0) + delta);
      const updated = { ...current, [id]: next };
      if (!next) delete updated[id];
      return updated;
    });
  }

  function addToCart(product: Product) {
    updateCart(product.id, 1);
    setNotice(`${product.name} 已加入購物車`);
    window.setTimeout(() => setNotice(""), 1800);
  }

  function chooseCategory(category: Category) {
    setActiveCategory(category);
    window.setTimeout(() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" }), 20);
  }

  function handleCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const order = {
      id: `PS${Date.now().toString().slice(-6)}`,
      customer: form.get("name"), phone: form.get("phone"), pickup: form.get("pickup"), note: form.get("note"),
      items: cartItems, total: subtotal, createdAt: new Date().toISOString(),
    };
    window.localStorage.setItem("pigsen-last-order", JSON.stringify(order));
    setOrderPlaced(true);
  }

  async function copyOrder() {
    const lines = cartItems.map((item) => `${item.name} × ${item.quantity}｜NT$${item.price * item.quantity}`);
    await navigator.clipboard.writeText(`豬鱻生預訂\n${lines.join("\n")}\n合計 NT$${subtotal}`);
    setNotice("訂單內容已複製，請致電店家確認");
  }

  return (
    <main>
      <div className="announcement">
        <span>大肚在地台味・現點現做</span>
        <b>週二至週日 10:30–20:00</b>
        <a href="tel:0966165269">電話預訂 0966 165 269</a>
      </div>

      <header className="shop-header" id="top">
        <a className="header-link" href="#menu">線上選購</a>
        <a className="brand" href="#top" aria-label="豬鱻生首頁">
          <span className="avatar"><img src="/images/brand-logo.jpg" alt="豬鱻生品牌頭像" /></span>
          <span><strong>豬鱻生</strong><small>PIG SEN・TAIWANESE FOOD</small></span>
        </a>
        <div className="header-tools">
          <a href="#store" aria-label="店家資訊">店家</a>
          <button onClick={() => setCartOpen(true)} aria-label="開啟購物車">購物車 <b>{itemCount}</b></button>
        </div>
      </header>

      <nav className="category-nav" aria-label="餐點分類">
        {categories.map((category) => (
          <button className={activeCategory === category ? "active" : ""} key={category} onClick={() => chooseCategory(category)}>
            {category}
          </button>
        ))}
        <a href="https://maps.app.goo.gl/f1YXJtWEbkbjAoC28?g_st=ic" target="_blank" rel="noreferrer">門市位置 ↗</a>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">TAICHUNG・DADU</span>
          <h1>一口滷香，<br />就是家的方向。</h1>
          <p>從熱騰騰的排骨飯，到冰涼爽脆的黃金小菜，豬鱻生把熟悉的台灣味，認真做好每一份。</p>
          <div className="hero-actions">
            <a href="#menu" className="primary-action">立即選購</a>
            <button type="button" className="gift-action" onClick={() => chooseCategory("禮盒項目")}>看看禮盒</button>
          </div>
          <div className="hero-proof"><strong>4.3 ★</strong><span>102 則 Google 評論</span><i /><span>內用・外帶・店取</span></div>
        </div>
        <div className="hero-photo">
          <img src="/images/braised-pork-chop-rice.png" alt="豬鱻生招牌排骨飯" />
          <div className="hero-seal"><span>招牌</span><b>滷排</b><small>NT$70</small></div>
        </div>
      </section>

      <section className="benefit-bar" aria-label="店家特色">
        <div><b>每日現做</b><span>熟悉的家常滷香</span></div>
        <div><b>實在份量</b><span>飯食、便當一次滿足</span></div>
        <div><b>品牌小菜</b><span>冷藏即食，送禮自用都適合</span></div>
      </section>

      <section className="story-section">
        <div className="section-title"><span>OUR SIGNATURE</span><h2>舌尖上的豬鱻生</h2><p>正餐、小菜、辣醬，三種方式把台味帶回家。</p></div>
        <div className="story-grid">
          <button className="story-card story-main" onClick={() => chooseCategory("飯類")}>
            <img src="/images/kong-rou-rice.png" alt="古早味爌肉飯" />
            <span><small>每日熱食</small><strong>慢火滷香<br />大口吃飯</strong><em>選購飯類 →</em></span>
          </button>
          <button className="story-card" onClick={() => chooseCategory("禮盒項目")}>
            <img src="/images/golden-kimchi.jpg" alt="黃金泡菜" />
            <span><small>冷藏小菜</small><strong>爽脆開胃<br />一罐上桌</strong><em>選購禮盒 →</em></span>
          </button>
          <button className="story-card" onClick={() => chooseCategory("禮盒項目")}>
            <img src="/images/pigsen-chili-sauce.png" alt="豬鱻生辣椒醬" />
            <span><small>香辣新品</small><strong>拌飯拌麵<br />香辣夠味</strong><em>選購辣醬 →</em></span>
          </button>
        </div>
      </section>

      <section className="market" id="menu">
        <div className="section-title"><span>ONLINE SHOP</span><h2>人氣美味，一次選齊</h2><p>線上建立預訂單，到店自取更方便。</p></div>
        <div className="market-toolbar">
          <label className="search-box"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜尋排骨、爌肉、黃金泡菜…" aria-label="搜尋餐點" /></label>
          <label className="sort-control">排序<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="popular">熱賣優先</option><option value="price-low">價格低到高</option><option value="price-high">價格高到低</option></select></label>
        </div>
        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <article className={`product-card ${product.category === "禮盒項目" ? "gift-card" : ""}`} key={product.id} style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}>
              <div className="product-image">
                <img src={product.image} alt={`${product.name}商品照`} />
                {product.badge && <span className="badge">{product.badge}</span>}
                <span className="category-chip">{product.category}</span>
              </div>
              <div className="product-body">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="sold-row"><span>★ 4.{(product.sold % 6) + 3}</span><span>已售 {product.sold}</span></div>
                <div className="product-bottom"><strong><small>NT$</small>{product.price}</strong><button onClick={() => addToCart(product)} aria-label={`加入 ${product.name}`}>＋ 選購</button></div>
              </div>
            </article>
          ))}
          {!filteredProducts.length && <div className="empty-search">沒有找到相符餐點，換個關鍵字試試看。</div>}
        </div>
      </section>

      <section className="store-section" id="store">
        <div className="store-photo"><img src="/source/google-hi-01.jpg" alt="豬鱻生台中大肚店店面" /><span>大肚在地食堂</span></div>
        <div className="store-copy">
          <span className="section-kicker">ABOUT PIG SEN</span>
          <h2>好好做飯，<br />也好好款待每一位客人。</h2>
          <p>豬鱻生位在臺中市大肚區沙田路二段，主打台式飯食、便當、湯品與品牌小菜。想快速吃飽、外帶便當，或帶一罐熟悉台味回家，都能在這裡找到剛剛好的選擇。</p>
          <dl><div><dt>地址</dt><dd>432臺中市大肚區沙田路二段542號</dd></div><div><dt>電話</dt><dd><a href="tel:0966165269">0966 165 269</a></dd></div><div><dt>營業</dt><dd>週二至週日 10:30–20:00／週一公休</dd></div><div><dt>服務</dt><dd>內用・外帶・到店自取</dd></div></dl>
          <div className="store-actions"><a href="tel:0966165269">電話預訂</a><a href="https://maps.app.goo.gl/f1YXJtWEbkbjAoC28?g_st=ic" target="_blank" rel="noreferrer">規劃路線</a></div>
        </div>
      </section>

      <footer><div className="footer-brand"><span className="avatar small"><img src="/images/brand-logo.jpg" alt="" /></span><strong>豬鱻生</strong></div><p>台式飯食・便當・品牌小菜｜0966 165 269</p><small>商品圖包含品牌原始素材與 AI 優化示意；實際內容、價格與供應狀況以店內為準。</small></footer>

      {cartOpen && <div className="overlay" onMouseDown={() => setCartOpen(false)}><aside className="mobile-cart" onMouseDown={(event) => event.stopPropagation()}><button className="close-button" onClick={() => setCartOpen(false)}>×</button><span className="section-kicker">YOUR CART</span><h2>我的購物車</h2><CartContents items={cartItems} subtotal={subtotal} onUpdate={updateCart} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }} /></aside></div>}

      {checkoutOpen && <div className="overlay checkout-overlay" onMouseDown={() => setCheckoutOpen(false)}><section className="checkout-modal" onMouseDown={(event) => event.stopPropagation()}><button className="close-button" onClick={() => setCheckoutOpen(false)}>×</button>{!orderPlaced ? <><span className="section-kicker">CHECKOUT</span><h2>建立取餐預訂單</h2><p>填寫後會在此裝置保存訂單；請致電店家確認餐點與取餐時間。</p><form onSubmit={handleCheckout}><label>取餐人姓名<input name="name" required placeholder="王小明" /></label><label>聯絡電話<input name="phone" required inputMode="tel" placeholder="09xx xxx xxx" /></label><label>希望取餐時間<input name="pickup" required type="datetime-local" /></label><label>備註<textarea name="note" placeholder="例如：不要辣、餐具兩份" /></label><div className="checkout-total"><span>{itemCount} 件商品</span><strong>合計 NT${subtotal}</strong></div><button className="submit-order" type="submit">建立預訂單</button></form></> : <div className="order-success"><span>✓</span><h2>預訂單已建立</h2><p>為避免漏單，請複製內容後致電 0966 165 269 向店家確認。</p><button onClick={copyOrder}>複製訂單內容</button><a href="tel:0966165269">立即撥打店家</a></div>}</section></div>}

      {notice && <div className="toast">✓ {notice}</div>}
      <div className="buy-dock"><span><small>{itemCount ? `${itemCount} 件商品` : "今天想吃什麼？"}</small><strong>{itemCount ? `NT$${subtotal}` : "豬鱻生線上選購"}</strong></span><button onClick={() => itemCount ? setCartOpen(true) : document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}>{itemCount ? "查看購物車" : "直接購買"}<b>{itemCount || "→"}</b></button></div>
    </main>
  );
}

function CartContents({ items, subtotal, onUpdate, onCheckout }: { items: Array<Product & { quantity: number }>; subtotal: number; onUpdate: (id: string, delta: number) => void; onCheckout: () => void; }) {
  if (!items.length) return <div className="empty-cart"><span>🍽️</span><strong>購物車還是空的</strong><p>把今天想吃的台味加進來吧！</p></div>;
  return <><div className="cart-items">{items.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt="" /><div><strong>{item.name}</strong><span>NT${item.price}</span></div><div className="stepper"><button onClick={() => onUpdate(item.id, -1)}>−</button><b>{item.quantity}</b><button onClick={() => onUpdate(item.id, 1)}>＋</button></div></div>)}</div><div className="cart-summary"><div><span>商品合計</span><span>NT${subtotal}</span></div><div><span>取餐方式</span><strong>到店自取</strong></div><div className="total"><span>合計</span><strong>NT${subtotal}</strong></div><button onClick={onCheckout}>確認商品・前往結帳 →</button><small>送出前仍可調整數量，最終供應請與店家確認。</small></div></>;
}
