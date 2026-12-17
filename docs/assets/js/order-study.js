// This is a fixed, synthetic example of the pinned Python sales calculation.
(() => {
  const find = id => document.getElementById(id);
  const toggle = find("split");
  const invoice = find("invoice");
  const ar = document.documentElement.lang === "ar";
  const rows = Array.from(document.querySelectorAll("tbody tr"));
  function render(split) {
    toggle.setAttribute("aria-checked", String(split));
    invoice.textContent = split ? "A102" : "A100";
    const orders = new Set();
    let total = 0;
    let net = 0;
    for (const row of rows) {
      const [id, quantity, price] = Array.from(row.cells, c => c.textContent.trim());
      const value = Number(quantity.replace("−", "-")) * Number(price);
      net += value;
      if (/^c/i.test(id)) continue;
      orders.add(id);
      total += value;
    }
    const count = orders.size;
    const mean = total / count;
    find("count").textContent = count;
    find("net").textContent = net;
    find("mean").textContent = mean;
    find("math").textContent = total + " ÷ " + count + " = " + mean;
    find("result").textContent = ar
      ? (split ? "صار الصف الثاني طلبًا مستقلًا. توزّعت المبيعات نفسها على ثلاثة طلبات." : "يشترك الصفّان الأول والثاني في رقم فاتورة واحد، فيُحسبان طلبًا واحدًا.")
      : (split ? "The second line now has its own order. The same sales are spread across three orders." : "The first two lines share an invoice ID, so they count as one order.");
  }
  toggle.addEventListener("click", () => render(toggle.getAttribute("aria-checked") !== "true"));
  render(false);
  toggle.parentElement.hidden = false;
})();
