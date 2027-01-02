/**
 * Drawn preview of the E-commerce Launch Planner.
 * A store launch board, not a KPI dashboard: striped shop awning,
 * launch runway, central product tiles, receipt style budget ledger,
 * inventory rows with barcodes, test order checklist and campaign
 * countdown. Greyline monochrome only. All figures are labelled
 * demo data: readiness 39 percent, product completion 40 percent,
 * test pass 63 percent, budgeted AED 25,000, actual AED 14,250,
 * remaining AED 10,750, stock value AED 129,860, demo launch date
 * 15 February 2027. Product names, prices and stock are demo
 * placeholders. This is a preview mockup, not a screenshot and
 * not a real store.
 */

const label = "font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]";
const awning =
  "bg-[repeating-linear-gradient(90deg,#fefefe_0_22px,#262626_22px_44px)]";
const barcode =
  "bg-[repeating-linear-gradient(90deg,#c2c2c2_0_2px,transparent_2px_5px,#c2c2c2_5px_6px,transparent_6px_10px)]";

const runway = [
  { step: "Stock in", state: "done" },
  { step: "Listings", state: "now" },
  { step: "Test orders", state: "next" },
  { step: "Campaign", state: "next" },
  { step: "Launch", state: "launch" },
] as const;

const products = [
  { name: "Demo Product A", collection: "Collection One", price: "AED -- demo", stock: "Stock -- demo", status: "Ready to list", width: "92%", shape: "circle" },
  { name: "Demo Product B", collection: "Collection One", price: "AED -- demo", stock: "Stock -- demo", status: "Photos pending", width: "64%", shape: "arch" },
  { name: "Demo Product C", collection: "Collection Two", price: "AED -- demo", stock: "Stock -- demo", status: "Copy in review", width: "52%", shape: "stack" },
  { name: "Demo Product D", collection: "Collection Two", price: "AED -- demo", stock: "Stock -- demo", status: "Price to confirm", width: "38%", shape: "tag" },
  { name: "Demo Product E", collection: "Collection Three", price: "AED -- demo", stock: "Stock -- demo", status: "Supplier wait", width: "24%", shape: "box" },
  { name: "Demo Product F", collection: "Collection Three", price: "AED -- demo", stock: "Stock -- demo", status: "Draft listing", width: "16%", shape: "circle" },
] as const;

const collections = [
  { name: "Collection One", note: "Listings furthest along · Demo", width: "72%" },
  { name: "Collection Two", note: "Copy and pricing open · Demo", width: "44%" },
  { name: "Collection Three", note: "Waiting on stock · Demo", width: "20%" },
];

const inventory = [
  { sku: "SKU-DEMO-01", item: "Demo Product A", supplier: "Supplier A · Demo", state: "In stock" },
  { sku: "SKU-DEMO-02", item: "Demo Product C", supplier: "Supplier B · Demo", state: "In transit" },
  { sku: "SKU-DEMO-03", item: "Demo Product E", supplier: "Supplier C · Demo", state: "Reorder check" },
];

const testOrder = [
  { step: "Checkout", note: "Cart to order placed", state: "Pass · Demo", done: true },
  { step: "Payment", note: "Test payment and refund", state: "Pass · Demo", done: true },
  { step: "Shipping", note: "Rates and label print", state: "Fix open · Demo", done: false },
  { step: "Tracking", note: "Customer tracking email", state: "To retest · Demo", done: false },
];

const campaign = [
  { when: "T-14", what: "Teaser posts" },
  { when: "T-7", what: "Waitlist push" },
  { when: "T-1", what: "Final checks" },
  { when: "Day 0", what: "Store opens" },
];

function ProductShape({ shape }: { shape: string }) {
  if (shape === "arch") {
    return <span className="block h-12 w-9 rounded-t-full border-2 border-[#fefefe] bg-[#262626]" />;
  }
  if (shape === "stack") {
    return (
      <span className="flex flex-col items-center gap-1">
        <span className="block h-2.5 w-12 bg-[#fefefe]" />
        <span className="block h-2.5 w-9 bg-[#8a8a8a]" />
        <span className="block h-2.5 w-12 bg-[#3a3a3a]" />
      </span>
    );
  }
  if (shape === "tag") {
    return (
      <span className="relative block h-10 w-12 rotate-[-8deg] border-2 border-[#fefefe] bg-[#141414]">
        <span className="absolute left-1.5 top-1.5 h-2 w-2 rounded-full border border-[#fefefe]" />
        <span className="absolute bottom-2 left-2 right-2 h-1 bg-[#8a8a8a]" />
      </span>
    );
  }
  if (shape === "box") {
    return (
      <span className="relative block h-11 w-12 border-2 border-[#8a8a8a] bg-[#1a1a1a]">
        <span className="absolute left-1/2 top-0 h-full w-px bg-[#8a8a8a]" />
        <span className="absolute left-0 top-2.5 h-px w-full bg-[#8a8a8a]" />
      </span>
    );
  }
  return <span className="block h-12 w-12 rounded-full border-2 border-[#fefefe] bg-[radial-gradient(circle_at_35%_35%,#8a8a8a,#262626_70%)]" />;
}

function Chrome() {
  return (
    <div className="border-b border-[#262626] bg-[#141414]">
      <div aria-hidden className={`h-3.5 ${awning}`} />
      <div className="flex items-center gap-2 px-4 py-2.5">
        <span className="min-w-0 truncate font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          Notion · E-commerce Launch Planner
        </span>
        <span className="ml-auto shrink-0 rounded-full border border-[#fefefe]/50 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
          Preview · Demo data
        </span>
      </div>
    </div>
  );
}

export default function EcommerceLaunchPreview() {
  return (
    <figure className="w-full max-w-full overflow-hidden border border-[#262626] bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      <Chrome />
      <div aria-hidden className="min-w-0 p-4 sm:p-5">
        {/* Storefront sign */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <p className={label}>Store launch board · Demo store</p>
            <p className="font-display mt-1.5 text-[1.7rem] leading-none sm:text-3xl">
              Opening day, planned.
            </p>
          </div>
          <div className="relative shrink-0 rotate-[-2deg] border border-dashed border-[#8a8a8a] bg-[#141414] px-3 py-2 text-center">
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border border-[#8a8a8a] bg-[#0f0f0f]" />
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">Demo launch date</p>
            <p className="font-display mt-0.5 text-base leading-tight">15 Feb 2027</p>
          </div>
        </div>

        {/* Launch runway countdown strip */}
        <div className="mt-4 border border-[#262626] bg-[#141414] px-3 py-3 sm:px-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className={label}>Launch runway</p>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              Readiness <span className="text-[#fefefe]">39%</span> · Demo
            </p>
          </div>
          <div className="relative mt-3">
            <span className="absolute left-0 right-0 top-[7px] h-px bg-[#3a3a3a]" />
            <span className="absolute left-0 top-[7px] h-px bg-[#fefefe]" style={{ width: "39%" }} />
            <ol className="relative grid grid-cols-5">
              {runway.map((stop) => (
                <li key={stop.step} className="flex min-w-0 flex-col items-center gap-1.5 text-center">
                  <span
                    className={`h-[15px] w-[15px] shrink-0 rounded-full border-2 ${
                      stop.state === "done"
                        ? "border-[#fefefe] bg-[#fefefe]"
                        : stop.state === "now"
                          ? "border-[#fefefe] bg-[#0f0f0f] shadow-[0_0_0_3px_#262626]"
                          : stop.state === "launch"
                            ? "rotate-45 border-[#fefefe] bg-[#0f0f0f]"
                            : "border-[#5a5a5a] bg-[#0f0f0f]"
                    }`}
                  />
                  <span
                    className={`font-mono text-[0.6rem] uppercase leading-tight tracking-[0.04em] ${
                      stop.state === "now" || stop.state === "launch" ? "text-[#fefefe]" : "text-[#8a8a8a]"
                    }`}
                  >
                    {stop.step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 border-t border-dashed border-[#262626] pt-2.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
            <span>Product completion <span className="text-[#fefefe]">40%</span></span>
            <span>Test pass <span className="text-[#fefefe]">63%</span></span>
            <span>Demo figures</span>
          </div>
        </div>

        {/* Product grid: the centre of the board */}
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
          <p className={label}>Product tiles · Price and stock are demo placeholders</p>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
            Stock value <span className="text-[#fefefe]">AED 129,860</span> demo
          </p>
        </div>
        <ul className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {products.map((product) => (
            <li key={product.name} className="min-w-0 border border-[#262626] bg-[#141414]">
              <div className="relative flex h-[4.6rem] items-center justify-center border-b border-[#262626] bg-[#101010]">
                <ProductShape shape={product.shape} />
                <span className="absolute right-1.5 top-1.5 rotate-3 bg-[#fefefe] px-1.5 py-0.5 font-mono text-[0.6rem] font-bold uppercase tracking-[0.06em] text-[#0f0f0f]">
                  Demo
                </span>
              </div>
              <div className="p-2.5">
                <p className="truncate text-[0.78rem] font-medium leading-tight">{product.name}</p>
                <p className="mt-0.5 truncate font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]">
                  {product.collection}
                </p>
                <p className="mt-1.5 flex flex-wrap justify-between gap-x-2 font-mono text-[0.62rem] text-[#c2c2c2]">
                  <span>{product.price}</span>
                  <span>{product.stock}</span>
                </p>
                <div className="mt-2 h-1.5 bg-[#262626]">
                  <div className="h-full bg-[#fefefe]" style={{ width: product.width }} />
                </div>
                <p className="mt-1.5 truncate text-[0.68rem] text-[#c2c2c2]">{product.status}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* Collections + receipt budget ledger */}
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
          <div className="min-w-0 border border-[#262626] bg-[#141414] p-3.5">
            <p className={label}>Collection progress · Demo shapes</p>
            <ul className="mt-3 space-y-3">
              {collections.map((collection) => (
                <li key={collection.name}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[0.75rem] text-[#fefefe]">{collection.name}</span>
                    <span className="truncate font-mono text-[0.6rem] uppercase tracking-[0.05em] text-[#8a8a8a]">
                      {collection.note}
                    </span>
                  </div>
                  <div className="mt-1.5 flex gap-1">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((tick) => (
                      <span
                        key={tick}
                        className={`h-2.5 flex-1 ${tick * 10 < parseInt(collection.width, 10) ? "bg-[#fefefe]" : "bg-[#262626]"}`}
                      />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-dashed border-[#262626] pt-2.5 text-[0.7rem] leading-relaxed text-[#c2c2c2]">
              Overall product completion is 40 percent in this demo, so most tiles still
              need photos, copy, pricing or stock confirmed.
            </p>
          </div>

          <div className="min-w-0 border border-dashed border-[#3a3a3a] bg-[#141414] p-3.5">
            <p className={label}>Launch budget · Receipt · Demo</p>
            <dl className="mt-3 space-y-2 font-mono text-[0.72rem]">
              <div className="flex items-baseline justify-between gap-2">
                <dt className="uppercase tracking-[0.06em] text-[#8a8a8a]">Budgeted</dt>
                <dd className="text-[#fefefe]">AED 25,000</dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="uppercase tracking-[0.06em] text-[#8a8a8a]">Actual spent</dt>
                <dd className="text-[#fefefe]">AED 14,250</dd>
              </div>
              <div className="flex items-baseline justify-between gap-2 border-t border-dashed border-[#3a3a3a] pt-2">
                <dt className="uppercase tracking-[0.06em] text-[#c2c2c2]">Remaining</dt>
                <dd className="font-display text-base text-[#fefefe]">AED 10,750</dd>
              </div>
            </dl>
            <div className="mt-3 h-2 bg-[#262626]" role="presentation">
              <div className="h-full bg-[repeating-linear-gradient(45deg,#fefefe_0_6px,#8a8a8a_6px_12px)]" style={{ width: "57%" }} />
            </div>
            <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
              Spent share of demo budget · Stock value AED 129,860 demo
            </p>
          </div>
        </div>

        {/* Inventory and supplier tracker */}
        <div className="mt-2.5 border border-[#262626] bg-[#141414] p-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className={label}>Inventory and supplier tracker · Demo rows</p>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">SKU · Supplier · State</p>
          </div>
          <ul className="mt-2.5 divide-y divide-[#262626]">
            {inventory.map((row) => (
              <li key={row.sku} className="flex min-w-0 items-center gap-3 py-2.5">
                <span aria-hidden className={`h-7 w-12 shrink-0 ${barcode}`} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.75rem] text-[#fefefe]">
                    {row.item} <span className="font-mono text-[0.62rem] text-[#8a8a8a]">{row.sku}</span>
                  </span>
                  <span className="block truncate font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]">
                    {row.supplier}
                  </span>
                </span>
                <span className="shrink-0 rounded-full border border-[#3a3a3a] px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#c2c2c2]">
                  {row.state}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Test order checklist + campaign countdown */}
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
          <div className="min-w-0 border border-[#262626] bg-[#141414] p-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <p className={label}>Test order checklist</p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#c2c2c2]">
                Pass <span className="text-[#fefefe]">63%</span> demo
              </p>
            </div>
            <ol className="mt-3 space-y-2.5">
              {testOrder.map((item, i) => (
                <li key={item.step} className="flex min-w-0 items-start gap-2.5">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border font-mono text-[0.62rem] ${
                      item.done ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]" : "border-[#5a5a5a] text-[#8a8a8a]"
                    }`}
                  >
                    {item.done ? "✓" : i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-2">
                      <span className="text-[0.78rem] text-[#fefefe]">{item.step}</span>
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]">{item.state}</span>
                    </span>
                    <span className="block text-[0.68rem] text-[#c2c2c2]">{item.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex min-w-0 flex-col border border-[#262626] bg-[#141414] p-3.5">
            <p className={label}>Campaign countdown · Demo plan</p>
            <ol className="mt-3 grid flex-1 grid-cols-2 gap-2">
              {campaign.map((beat) => (
                <li
                  key={beat.when}
                  className={`flex min-w-0 flex-col justify-center border p-2.5 ${
                    beat.when === "Day 0" ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]" : "border-[#262626] bg-[#0f0f0f]"
                  }`}
                >
                  <span className={`font-display text-lg leading-none ${beat.when === "Day 0" ? "text-[#0f0f0f]" : "text-[#fefefe]"}`}>
                    {beat.when}
                  </span>
                  <span
                    className={`mt-1 font-mono text-[0.6rem] uppercase leading-tight tracking-[0.06em] ${
                      beat.when === "Day 0" ? "text-[#262626]" : "text-[#8a8a8a]"
                    }`}
                  >
                    {beat.what}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-[0.7rem] leading-relaxed text-[#c2c2c2]">
              Counts back to the demo launch date, 15 February 2027. Swap in your real
              date, products and suppliers.
            </p>
          </div>
        </div>

        <p className="mt-3.5 font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.1em] text-[#8a8a8a]">
          Preview mockup, not a screenshot · Demo data throughout · No real store, sales or stock
        </p>
      </div>
      <figcaption className="sr-only">
        Preview mockup of the E-commerce Launch Planner as a store launch board with demo
        figures: readiness 39 percent, product completion 40 percent, test pass 63 percent,
        budgeted AED 25,000, actual AED 14,250, remaining AED 10,750, stock value
        AED 129,860 and a demo launch date of 15 February 2027. It shows a launch runway,
        central product tiles with demo price and stock placeholders, collection progress,
        inventory and supplier tracker rows, a test order checklist for checkout, payment,
        shipping and tracking, and a campaign countdown.
      </figcaption>
    </figure>
  );
}

export function EcommerceLaunchCover() {
  return (
    <div aria-hidden className="flex h-full flex-col overflow-hidden border border-[#262626] bg-[#0f0f0f] text-[#fefefe]">
      <div className={`h-4 shrink-0 ${awning}`} />
      <div className="flex min-h-0 flex-1 flex-col p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">07 · Launch board</p>
            <p className="font-display mt-1 truncate text-xl leading-none">Opening day</p>
          </div>
          <span className="shrink-0 rotate-[-3deg] border border-dashed border-[#8a8a8a] bg-[#141414] px-2 py-1 text-center font-mono text-[0.6rem] uppercase leading-tight tracking-[0.06em] text-[#c2c2c2]">
            15 Feb 2027
            <span className="block text-[#8a8a8a]">Demo date</span>
          </span>
        </div>

        <ul className="mt-3 grid min-h-0 flex-1 grid-cols-3 gap-2">
          {products.slice(0, 3).map((product) => (
            <li key={product.name} className="flex min-w-0 flex-col border border-[#262626] bg-[#141414]">
              <span className="relative flex flex-1 items-center justify-center border-b border-[#262626] bg-[#101010] py-2">
                <ProductShape shape={product.shape} />
                <span className="absolute right-1 top-1 rotate-3 bg-[#fefefe] px-1 py-px font-mono text-[0.6rem] font-bold uppercase text-[#0f0f0f]">
                  Demo
                </span>
              </span>
              <span className="p-2">
                <span className="block truncate font-mono text-[0.6rem] uppercase tracking-[0.05em] text-[#c2c2c2]">
                  {product.name}
                </span>
                <span className="mt-1.5 block h-1.5 bg-[#262626]">
                  <span className="block h-full bg-[#fefefe]" style={{ width: product.width }} />
                </span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-3 shrink-0">
          <div className="relative">
            <span className="absolute left-0 right-0 top-[6px] h-px bg-[#3a3a3a]" />
            <span className="absolute left-0 top-[6px] h-px bg-[#fefefe]" style={{ width: "39%" }} />
            <ol className="relative grid grid-cols-5">
              {runway.map((stop) => (
                <li key={stop.step} className="flex flex-col items-center gap-1 text-center">
                  <span
                    className={`h-[13px] w-[13px] rounded-full border-2 ${
                      stop.state === "done"
                        ? "border-[#fefefe] bg-[#fefefe]"
                        : stop.state === "now"
                          ? "border-[#fefefe] bg-[#0f0f0f]"
                          : stop.state === "launch"
                            ? "rotate-45 border-[#fefefe] bg-[#0f0f0f]"
                            : "border-[#5a5a5a] bg-[#0f0f0f]"
                    }`}
                  />
                  <span className="font-mono text-[0.6rem] uppercase leading-none tracking-[0.03em] text-[#8a8a8a]">
                    {stop.step === "Test orders" ? "Tests" : stop.step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-2.5 flex flex-wrap justify-between gap-x-3 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
            <span>Readiness <span className="text-[#fefefe]">39%</span> demo</span>
            <span>Preview · Demo data</span>
          </p>
        </div>
      </div>
    </div>
  );
}
