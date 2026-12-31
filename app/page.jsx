"use client";
import { useState } from "react";
import {
  ChartNoAxesCombined,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Truck,
  Boxes,
  MessagesSquare,
  Wallet,
  Store,
  HelpCircle,
  ChevronRight,
  CalendarDays,
  Menu,
  X,
  Search,
  ArrowUpRight,
  TriangleAlert,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";

const pages = [
  "홈",
  "주문 · 발송",
  "상품 · 가격",
  "재고 관리",
  "고객 문의",
  "매출 · 정산",
  "판매처 관리",
  "사용 안내",
];
const icons = [
  LayoutDashboard,
  ShoppingBag,
  Package,
  Boxes,
  MessagesSquare,
  Wallet,
  Store,
  HelpCircle,
];
const shops = [
  "스마트스토어 A",
  "쿠팡 A",
  "G마켓",
  "스마트스토어 B",
  "쿠팡 B",
  "옥션",
  "홈페이지",
];
const colors = [
  "#04b868",
  "#ea544c",
  "#217cff",
  "#04b868",
  "#ea544c",
  "#e04453",
  "#7356dc",
];
const items = [
  "레이저 토너 블랙",
  "무선 프린터",
  "토너 4색 세트",
  "복사용지 A4",
  "잉크 카트리지",
  "포토 용지",
  "레이저 토너 옐로우",
  "프린터 드럼",
];
const stock = [12, 2, 8, 15, 1, 22, 2, 11];
const prices = [75000, 218000, 164000, 24000, 36000, 13000, 68000, 87000];
const states = ["새 주문", "발송 대기", "발송 완료"];
const seed = Array.from({ length: 32 }, (_, i) => ({
  shop: i % 7,
  item: i % 8,
  id: "PM-" + (1032 - i),
  qty: i % 5 === 3 ? 2 : 1,
  status: i < 8 ? 0 : i < 19 ? 1 : 2,
  direct: false,
}));
const won = (n) => n.toLocaleString("ko-KR") + "원";
const amount = (o) => prices[o.item] * o.qty;
const total = (list) => list.reduce((s, o) => s + amount(o), 0);
const questions = [
  "오늘 주문하면 언제 출발하나요?",
  "세트에 어떤 색상이 들어 있나요?",
  "세금계산서를 받을 수 있나요?",
];
const tips = [
  "숫자 카드를 누르면 해당 업무 목록으로 이동합니다.",
  "주문을 누르고 배송 방법을 확인하세요. 직배송은 창고 재고에서 빼지 않습니다.",
  "최저가와 내 가격을 비교하세요. 가격 차이는 내 가격에서 최저가를 뺀 값입니다.",
  "판매 가능 수량은 창고 수량에서 아직 보내지 않은 주문 수량을 뺀 값입니다. 2개 이하면 재고 부족으로 표시합니다.",
  "문의 내용을 누르면 답변을 연습할 수 있습니다.",
  "정산 예정액은 예시 수수료 10%를 제외한 금액입니다.",
  "판매 계정 7개를 예시로 구성했습니다. 실제 쇼핑몰은 연결하지 않았습니다.",
];
function Shop({ i }) {
  return (
    <span className="shop">
      <b style={{ background: colors[i] }}>{"NcGNcAH"[i]}</b>
      {shops[i]}
    </span>
  );
}
function Chart({ sum }) {
  const [week, setWeek] = useState(true);
  const values = (
    week
      ? [235, 310, 270, 390, 320, 410]
      : [122, 230, 186, 285, 250, 160, 240, 310, 200, 360, 310, 280, 390]
  ).concat(sum / 10000);
  const max = Math.ceil(Math.max(...values) / 100) * 100;
  const pts = values.map((n, i) => [
    (i * 600) / (values.length - 1),
    160 - (156 * n) / max,
  ]);
  const line = pts
    .map(([x, y], i) =>
      i
        ? "C" +
          (x + pts[i - 1][0]) / 2 +
          " " +
          pts[i - 1][1] +
          " " +
          (x + pts[i - 1][0]) / 2 +
          " " +
          y +
          " " +
          x +
          " " +
          y
        : "M0 " + y,
    )
    .join(" ");
  return (
    <section>
      <header>
        <h3>매출 추이</h3>
        <select
          aria-label="기간"
          value={week ? 7 : 14}
          onChange={(e) => setWeek(e.target.value === "7")}
        >
          <option value="7">최근 7일</option>
          <option value="14">최근 14일</option>
        </select>
      </header>
      <div className="graph">
        {[0, 1, 2, 3, 4].map((i) => (
          <small key={i} style={{ top: (4 + i * 39) / 1.6 + "%" }}>
            {(max * (4 - i)) / 4}만
          </small>
        ))}
        <svg
          viewBox="0 0 600 160"
          preserveAspectRatio="none"
          width="100%"
          height="100%"
        >
          <defs>
            <linearGradient id="sky" x2="0" y2="1">
              <stop stopColor="#387aff" stopOpacity=".26" />
              <stop offset="1" stopColor="#387aff" stopOpacity=".01" />
            </linearGradient>
          </defs>
          <path d={line + " L600 160H0Z"} fill="url(#sky)" />
          <path d={line} stroke="#326cf5" strokeWidth="3" fill="none" />
          {pts.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="4"
              fill="white"
              stroke="#326cf5"
              strokeWidth="2.5"
            >
              <title>{won(Math.round(values[i] * 10000))}</title>
            </circle>
          ))}
        </svg>
        <header>
          {values.map((_, i) => (
            <small key={i}>
              {i === values.length - 1
                ? "오늘"
                : !week && i % 2
                  ? ""
                  : values.length - i - 1 + "일 전"}
            </small>
          ))}
        </header>
      </div>
    </section>
  );
}
export default function Home() {
  const [page, setPage] = useState(0),
    [open, setOpen] = useState(false),
    [orders, setOrders] = useState(seed);
  const [filter, setFilter] = useState("전체"),
    [query, search] = useState(""),
    [id, select] = useState(null),
    [answers, reply] = useState({});
  function go(p, f = "전체") {
    setPage(p);
    setFilter(f);
    search("");
    select(null);
    setOpen(false);
    window.scrollTo(0, 0);
  }
  const current = orders.find((o) => o.id === id);
  const counts = states.map(
    (_, i) => orders.filter((o) => o.status === i).length,
  );
  const sales = shops
    .map((_, i) => ({ i, value: total(orders.filter((o) => o.shop === i)) }))
    .sort((a, b) => b.value - a.value);
  const inventory = items.map((name, i) => {
    const related = orders.filter((o) => !o.direct && o.item === i);
    const units = (list) => list.reduce((s, o) => s + o.qty, 0);
    const pending = units(related.filter((o) => o.status !== 2));
    const warehouse =
      stock[i] +
      units(seed.filter((o) => o.item === i && o.status !== 2)) -
      units(
        related.filter(
          (o) => o.status === 2 && seed.find((t) => t.id === o.id).status !== 2,
        ),
      );
    return { name, warehouse, pending, left: warehouse - pending };
  });
  const low = inventory.filter((r) => r.left <= 2).length;
  const cards = [
    ["오늘 매출", won(total(orders)), Wallet, 5],
    ["새 주문", counts[0] + "건", ShoppingBag, 1],
    ["발송 대기", counts[1] + "건", Truck, 1],
    ["재고 부족", low + "개", TriangleAlert, 3],
  ];
  const matched = orders.filter(
    (o) =>
      (filter === "전체" || states[o.status] === filter) &&
      [items[o.item], shops[o.shop], o.id]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const orderTable = (
    <section className="table">
      {!page ? (
        <header>
          <h3>최근 주문</h3>
          <button onClick={() => go(1)}>
            전체 보기 <ChevronRight />
          </button>
        </header>
      ) : (
        <div className="tools">
          {["전체", ...states].map((f) => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
          <label>
            <Search />
            <input
              placeholder="상품, 판매처, 주문번호 검색"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
        </div>
      )}
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {[
                "주문번호",
                "판매처",
                "상품명",
                "수량",
                "결제 금액",
                "상태",
                "",
              ].map((t) => (
                <th key={t}>{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matched.slice(0, page ? 32 : 5).map((o) => (
              <tr key={o.id} onClick={() => select(o.id)}>
                <td>
                  <button>{o.id}</button>
                </td>
                <td>
                  <Shop i={o.shop} />
                </td>
                <td>
                  {items[o.item]} {o.direct && "· 직배송"}
                </td>
                <td>{o.qty}</td>
                <td>{won(amount(o))}</td>
                <td>
                  <span className={"badge c" + (o.status + 1)}>
                    {states[o.status]}
                  </span>
                </td>
                <td>
                  <ChevronRight />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!matched.length && <p>해당하는 주문이 없습니다.</p>}
    </section>
  );
  return (
    <>
      <aside className={open ? "show" : ""}>
        <strong>
          <i>
            <ChartNoAxesCombined />
          </i>
          PriceMonitor
        </strong>
        {pages.map((name, i) => {
          const Icon = icons[i];
          return (
            <div key={name}>
              {[1, 5].includes(i) && (
                <small>{i === 1 ? "판매 관리" : "분석 및 설정"}</small>
              )}
              <button
                className={page === i ? "active" : ""}
                onClick={() => go(i)}
              >
                <Icon />
                {name}
                {i === 4 && <b>{3 - Object.keys(answers).length}</b>}
              </button>
            </div>
          );
        })}
        <footer>
          <i>관</i>관리자 <small>체험 계정</small>
        </footer>
      </aside>
      {open && (
        <button
          className="shade"
          aria-label="닫기"
          onClick={() => setOpen(false)}
        />
      )}
      <main>
        <header className="top">
          <button
            className="mobile"
            onClick={() => setOpen(true)}
            aria-label="메뉴"
          >
            <Menu />
          </button>
          통합관리 <ChevronRight />
          {pages[page]}
          <span className="demo">예시 데이터</span>
          <button onClick={() => go(7)}>
            <HelpCircle />
            사용법
          </button>
        </header>
        <article>
          <header>
            <h1>{page ? pages[page] : "오늘의 현황"}</h1>
            {!page && (
              <span className="date">
                <CalendarDays />
                오늘 기준
              </span>
            )}
          </header>
          {!!page && (
            <p>
              {tips[page] ||
                "아래 순서대로 눌러 보세요. 실제 발송이나 답변은 이루어지지 않습니다."}
            </p>
          )}
          {!page && (
            <>
              <div className="cards">
                {cards.map(([name, value, Icon, p], i) => (
                  <button key={name} onClick={() => go(p, i ? name : "전체")}>
                    <i className={"c" + i}>
                      <Icon />
                    </i>
                    <div>
                      {name}
                      <strong>{value}</strong>
                    </div>
                    <ArrowUpRight />
                  </button>
                ))}
              </div>
              <div className="charts">
                <Chart sum={total(orders)} />
                <section>
                  <header>
                    <h3>판매처별 매출</h3>
                    <button onClick={() => go(5)}>
                      상세 보기
                      <ChevronRight />
                    </button>
                  </header>
                  {sales.map(({ i, value }) => (
                    <div className="bar" key={i}>
                      <Shop i={i} />
                      <div>
                        <div
                          style={{
                            width: (value / sales[0].value) * 100 + "%",
                          }}
                        />
                      </div>
                      {won(value)}
                    </div>
                  ))}
                </section>
              </div>
            </>
          )}
          {page < 2 && orderTable}
          {page === 3 && (
            <div className="tools">
              {["전체", "재고 부족"].map((f) => (
                <button
                  key={f}
                  className={filter === f ? "active" : ""}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
          {page >= 2 && page <= 6 && (
            <section className="scroll">
              <table>
                <thead>
                  <tr>
                    {{
                      2: ["상품명", "내 가격", "비교 최저가", "가격 차이"],
                      3: ["상품명", "창고 수량", "발송 전", "판매 가능"],
                      4: ["판매처", "문의 내용", "상태"],
                      5: ["판매처", "주문", "매출", "정산 예정"],
                      6: ["판매처", "사용 범위", "연결 상태"],
                    }[page].map((t) => (
                      <th key={t}>{t}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page === 2 &&
                    items.map((t, i) => (
                      <tr key={t}>
                        <td>{t}</td>
                        <td>{won(prices[i])}</td>
                        <td>{won(prices[i] - 500 * i)}</td>
                        <td>{won(500 * i)}</td>
                      </tr>
                    ))}
                  {page === 3 &&
                    inventory
                      .filter((r) => filter === "전체" || r.left <= 2)
                      .map((r) => (
                        <tr key={r.name}>
                          <td>{r.name}</td>
                          <td>{r.warehouse}</td>
                          <td>{r.pending}</td>
                          <td>
                            <span className={"badge c" + (r.left <= 2 ? 2 : 3)}>
                              {r.left}개
                            </span>
                          </td>
                        </tr>
                      ))}
                  {page === 4 &&
                    questions.map((q, i) => (
                      <tr key={q} onClick={() => select(i)}>
                        <td>
                          <Shop i={i} />
                        </td>
                        <td>
                          <button>{q}</button>
                        </td>
                        <td>{answers[i] ? "답변 완료" : "답변하기"}</td>
                      </tr>
                    ))}
                  {page === 5 &&
                    sales.map(({ i, value }) => (
                      <tr key={i}>
                        <td>
                          <Shop i={i} />
                        </td>
                        <td>{orders.filter((o) => o.shop === i).length}건</td>
                        <td>{won(value)}</td>
                        <td>{won(value * 0.9)}</td>
                      </tr>
                    ))}
                  {page === 6 &&
                    shops.map((s, i) => (
                      <tr key={s}>
                        <td>
                          <Shop i={i} />
                        </td>
                        <td>
                          {i === 6 ? "주문 · 정산" : "상품 · 주문 · 정산"}
                        </td>
                        <td>체험용</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </section>
          )}
          {page === 7 && (
            <section>
              {tips.map((t, i) => (
                <button className="guide" key={t} onClick={() => go(i)}>
                  <b>
                    {i + 1}. {pages[i]}
                  </b>
                  {t}
                  <ChevronRight />
                </button>
              ))}
              <button
                className="primary"
                onClick={() => {
                  setOrders(seed);
                  reply({});
                  go(0);
                }}
              >
                <RotateCcw />
                체험 처음부터 다시 하기
              </button>
            </section>
          )}
        </article>
      </main>
      {id !== null && (
        <div className="modal" onClick={() => select(null)}>
          <section
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <header>
              <h3>{current ? "주문 상세 · " + id : "문의 답변"}</h3>
              <button aria-label="닫기" onClick={() => select(null)}>
                <X />
              </button>
            </header>
            {current ? (
              <>
                <p>
                  <Shop i={current.shop} />
                </p>
                <h3>
                  {items[current.item]} × {current.qty}
                </h3>
                <p>
                  {won(amount(current))} · {states[current.status]}
                </p>
                {current.status === 2 ? (
                  <p>
                    <CheckCircle2 /> 발송 완료 ·{" "}
                    {current.direct ? "직배송" : "창고 출고"}
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const direct = e.target.direct.checked;
                      setOrders(
                        orders.map((o) =>
                          o === current
                            ? { ...o, direct, status: o.status + 1 }
                            : o,
                        ),
                      );
                    }}
                  >
                    <label>
                      <input
                        type="checkbox"
                        name="direct"
                        defaultChecked={current.direct}
                      />{" "}
                      제조사 직배송 (창고 재고 유지)
                    </label>
                    <p>체험 화면에서만 변경됩니다.</p>
                    <button className="primary">
                      {current.status
                        ? "발송 완료로 변경"
                        : "주문 확인 후 발송 대기로 이동"}
                    </button>
                  </form>
                )}
              </>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const v = e.target.answer.value.trim();
                  if (v) {
                    reply({ ...answers, [id]: v });
                    select(null);
                  }
                }}
              >
                <p>{questions[id]}</p>
                <textarea
                  required
                  name="answer"
                  defaultValue={answers[id]}
                  placeholder="연습용 답변을 입력하세요"
                />
                <button className="primary">예시 답변 저장</button>
              </form>
            )}
          </section>
        </div>
      )}
    </>
  );
}
