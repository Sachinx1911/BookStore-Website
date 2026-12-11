// Admin pages added on top of the original prototype:
//   • Messages — inbox for the Contact form + newsletter subscriber list
//   • Reviews  — read and remove reader reviews
// The shared store hook, UI primitives and icons live in main.js and are
// handed in through makeAdminExtra() so this file stays free of import cycles.
import { useMemo, useState } from "react";

export function makeAdminExtra(ui) {
  const {
    useStore,
    useCopyCsv,
    Button,
    Badge,
    Card,
    Empty,
    SearchBox,
    Toolbar,
    Confirm,
    Stars,
    Select,
    formatDate,
    formatDateTime,
    icons,
  } = ui;
  const { Mail, MessageSquare, Trash, Users, Star, Copy, ArrowLeft, Check } = icons;

  const th = "py-3 pr-4 text-left text-[13px] font-medium text-ink-faint whitespace-nowrap";
  const td = "py-3 pr-4 align-middle";

  function Tabs({ value, onChange, tabs }) {
    return (
      <div role="tablist" className="inline-flex rounded-full border border-line bg-white p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={value === t.id}
            onClick={() => onChange(t.id)}
            className={`flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors ${
              value === t.id ? "bg-pine text-white" : "text-ink-soft hover:text-ink"
            }`}
          >
            {t.label}
            <span
              className={`num grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[11px] font-semibold ${
                value === t.id ? "bg-white/20 text-white" : "bg-sand text-ink-soft"
              }`}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>
    );
  }

  const initials = (name = "") =>
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || "")
      .join("") || "?";

  /* ------------------------------------------------------------------ */
  /* Messages                                                           */
  /* ------------------------------------------------------------------ */

  function Inbox() {
    const { messages, markMessage, deleteMessage, toast } = useStore();
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState("all");
    const [openId, setOpenId] = useState(null);
    const [confirmId, setConfirmId] = useState(null);

    const unread = messages.filter((m) => !m.read).length;
    const list = useMemo(() => {
      const q = query.trim().toLowerCase();
      return messages.filter(
        (m) =>
          (filter === "all" || !m.read) &&
          (!q || [m.name, m.email, m.topic, m.message].some((v) => (v || "").toLowerCase().includes(q))),
      );
    }, [messages, query, filter]);
    const open = messages.find((m) => m.id === openId) || null;

    const select = (m) => {
      setOpenId(m.id);
      if (!m.read) markMessage(m.id, true);
    };

    if (!messages.length)
      return (
        <Empty
          icon={MessageSquare}
          title="No messages yet"
          body="Notes sent from the Contact page land here, so nothing a reader writes gets lost."
          action={
            <Button variant="outline" href="#contact">
              Open the Contact page
            </Button>
          }
        />
      );

    return (
      <>
        <Toolbar>
          <SearchBox value={query} onChange={setQuery} placeholder="Search name, email or message" />
          <div className="flex gap-1.5">
            {[
              ["all", `All ${messages.length}`],
              ["unread", `Unread ${unread}`],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={`h-9 rounded-full border px-3.5 text-sm transition-colors ${
                  filter === id
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-white text-ink-soft hover:border-ink/40"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </Toolbar>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,380px)_1fr]">
          <div
            className={`self-start overflow-hidden rounded-2xl border border-line bg-card ${open ? "hidden lg:block" : ""}`}
          >
            {list.length === 0 && (
              <p className="px-5 py-10 text-center text-ink-soft">No messages match that search.</p>
            )}
            <ul className="divide-y divide-line">
              {list.map((m) => (
                <li key={m.id}>
                  <button
                    type="button"
                    onClick={() => select(m)}
                    aria-current={openId === m.id ? "true" : undefined}
                    className={`flex w-full gap-3 px-4 py-3.5 text-left transition-colors hover:bg-sand/60 ${
                      openId === m.id ? "bg-sand/70" : ""
                    }`}
                  >
                    <span className="relative mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand text-[13px] font-semibold text-ink-soft">
                      {initials(m.name)}
                      {!m.read && (
                        <span
                          className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-wine"
                          aria-label="Unread"
                        />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className={`truncate ${m.read ? "text-ink" : "font-semibold text-ink"}`}>
                          {m.name}
                        </span>
                        <span className="num shrink-0 text-xs text-ink-faint">
                          {formatDate(m.date, { day: "numeric", month: "short" })}
                        </span>
                      </span>
                      <span className="block truncate text-[13px] text-wine">{m.topic}</span>
                      <span className="line-clamp-2 text-sm text-ink-soft">{m.message}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={open ? "" : "hidden lg:block"}>
            {open ? (
              <Card>
                <button
                  type="button"
                  onClick={() => setOpenId(null)}
                  className="mb-4 inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-ink lg:hidden"
                >
                  <ArrowLeft size={16} /> All messages
                </button>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-wine font-semibold text-white">
                      {initials(open.name)}
                    </span>
                    <div className="min-w-0">
                      <h2 className="truncate font-sans text-[17px] font-semibold">{open.name}</h2>
                      <a
                        href={`mailto:${open.email}`}
                        className="block truncate text-sm text-ink-soft hover:text-wine"
                      >
                        {open.email}
                      </a>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge tone="wine">{open.topic}</Badge>
                    <p className="num mt-1 text-xs text-ink-faint">{formatDateTime(open.date)}</p>
                  </div>
                </div>

                <p className="mt-6 whitespace-pre-wrap border-t border-line pt-5 font-serif text-[19px] leading-relaxed text-ink">
                  {open.message}
                </p>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-line pt-5">
                  <Button
                    size="sm"
                    href={`mailto:${open.email}?subject=${encodeURIComponent("Re: " + open.topic)}`}
                  >
                    <Mail size={15} /> Reply by email
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      markMessage(open.id, false);
                      setOpenId(null);
                    }}
                  >
                    Mark as unread
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="ml-auto text-[#9B2C2C]"
                    onClick={() => setConfirmId(open.id)}
                  >
                    <Trash size={15} /> Delete
                  </Button>
                </div>
              </Card>
            ) : (
              <div className="grid h-full min-h-[320px] place-items-center rounded-2xl border border-dashed border-line bg-white/50 px-6 text-center">
                <div>
                  <MessageSquare className="mx-auto mb-3 text-ink-faint" size={30} strokeWidth={1.4} />
                  <p className="font-display text-xl">Pick a message to read</p>
                  <p className="mt-1 text-sm text-ink-soft">
                    {unread ? `${unread} unread waiting for a reply.` : "You're all caught up."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <Confirm
          open={!!confirmId}
          danger
          title="Delete this message?"
          body="The message is removed from the inbox for good."
          confirmLabel="Delete message"
          onClose={() => setConfirmId(null)}
          onConfirm={() => {
            deleteMessage(confirmId);
            setOpenId(null);
            toast("Message deleted.");
          }}
        />
      </>
    );
  }

  function Subscribers() {
    const { subscribers, removeSubscriber, toast } = useStore();
    const copyCsv = useCopyCsv();
    const [query, setQuery] = useState("");
    const list = subscribers.filter((e) => e.includes(query.trim().toLowerCase()));

    if (!subscribers.length)
      return (
        <Empty
          icon={Users}
          title="No newsletter sign-ups yet"
          body="Readers who join “Letters from the reading desk” on the homepage are listed here."
          action={
            <Button variant="outline" href="#home">
              View the homepage
            </Button>
          }
        />
      );

    return (
      <>
        <Toolbar>
          <SearchBox value={query} onChange={setQuery} placeholder="Search email address" />
          <Button
            size="sm"
            variant="light"
            className="ml-auto"
            onClick={() => copyCsv("Email\n" + subscribers.join("\n"), "Subscriber list")}
          >
            <Copy size={15} /> Copy as CSV
          </Button>
        </Toolbar>
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-[15px]">
              <thead>
                <tr className="border-b border-line">
                  <th className={th}>#</th>
                  <th className={th}>Email address</th>
                  <th className={th + " text-right"}>
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {list.map((email, i) => (
                  <tr key={email}>
                    <td className={td + " num w-12 text-ink-faint"}>{i + 1}</td>
                    <td className={td}>
                      <a href={`mailto:${email}`} className="hover:text-wine">
                        {email}
                      </a>
                    </td>
                    <td className={td + " text-right"}>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          removeSubscriber(email);
                          toast(`${email} removed from the newsletter list.`);
                        }}
                      >
                        Remove
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {list.length === 0 && <p className="py-8 text-center text-ink-soft">No address matches.</p>}
        </Card>
      </>
    );
  }

  function AdminMessages() {
    const { messages, subscribers } = useStore();
    const [tab, setTab] = useState("inbox");
    return (
      <div>
        <div className="mb-5">
          <Tabs
            value={tab}
            onChange={setTab}
            tabs={[
              { id: "inbox", label: "Inbox", count: messages.length },
              { id: "subscribers", label: "Newsletter", count: subscribers.length },
            ]}
          />
        </div>
        {tab === "inbox" ? <Inbox /> : <Subscribers />}
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  /* Reviews                                                            */
  /* ------------------------------------------------------------------ */

  function AdminReviews() {
    const { books, deleteReview, toast } = useStore();
    const [bookId, setBookId] = useState("all");
    const [stars, setStars] = useState(0);
    const [query, setQuery] = useState("");
    const [confirm, setConfirm] = useState(null);

    const all = useMemo(
      () =>
        books
          .flatMap((b) => (b.reviews || []).map((r, index) => ({ ...r, index, book: b })))
          .sort((a, b) => new Date(b.date) - new Date(a.date)),
      [books],
    );
    const list = all.filter(
      (r) =>
        (bookId === "all" || r.book.id === bookId) &&
        (!stars || Math.round(r.rating) === stars) &&
        (!query.trim() ||
          [r.name, r.text, r.book.title].some((v) =>
            (v || "").toLowerCase().includes(query.trim().toLowerCase()),
          )),
    );
    const avg = all.length ? all.reduce((s, r) => s + r.rating, 0) / all.length : 0;
    const spread = [5, 4, 3, 2, 1].map((n) => ({
      n,
      count: all.filter((r) => Math.round(r.rating) === n).length,
    }));

    if (!all.length)
      return (
        <Empty
          icon={Star}
          title="No reviews yet"
          body="Reviews that readers leave on a book page will appear here."
        />
      );

    return (
      <div>
        <div className="mb-5 grid gap-5 md:grid-cols-[260px_1fr]">
          <Card className="flex flex-col justify-center">
            <p className="text-[13px] text-ink-faint">Average rating</p>
            <p className="num mt-1 font-display text-5xl">{avg.toFixed(1)}</p>
            <div className="mt-2">
              <Stars value={avg} size={17} />
            </div>
            <p className="mt-2 text-sm text-ink-soft">
              {all.length} review{all.length === 1 ? "" : "s"} across{" "}
              {books.filter((b) => b.reviews?.length).length} books
            </p>
          </Card>
          <Card title="Rating spread">
            <div className="space-y-2">
              {spread.map(({ n, count }) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setStars(stars === n ? 0 : n)}
                  aria-pressed={stars === n}
                  className={`flex w-full items-center gap-3 rounded-lg px-2 py-1 text-sm transition-colors hover:bg-sand/60 ${
                    stars === n ? "bg-sand" : ""
                  }`}
                >
                  <span className="num flex w-9 items-center gap-1 text-ink-soft">
                    {n} <Star size={13} className="fill-[#C08A2E] text-[#C08A2E]" />
                  </span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-sand">
                    <span
                      className="block h-full rounded-full bg-pine"
                      style={{ width: `${(count / all.length) * 100}%` }}
                    />
                  </span>
                  <span className="num w-7 text-right text-ink-soft">{count}</span>
                </button>
              ))}
            </div>
          </Card>
        </div>

        <Toolbar>
          <SearchBox value={query} onChange={setQuery} placeholder="Search reviewer, book or text" />
          <Select
            className="!w-auto"
            value={bookId}
            onChange={(e) => setBookId(e.target.value)}
            aria-label="Filter by book"
          >
            <option value="all">All books</option>
            {books
              .filter((b) => b.reviews?.length)
              .map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title} ({b.reviews.length})
                </option>
              ))}
          </Select>
          {stars > 0 && (
            <Button size="sm" variant="ghost" onClick={() => setStars(0)}>
              <Check size={15} /> {stars}-star only · clear
            </Button>
          )}
          <span className="num ml-auto text-sm text-ink-faint">
            {list.length} of {all.length}
          </span>
        </Toolbar>

        {list.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line bg-white/50 py-12 text-center text-ink-soft">
            No reviews match these filters.
          </p>
        ) : (
          <ul className="grid gap-4 xl:grid-cols-2">
            {list.map((r) => (
              <li
                key={r.book.id + "-" + r.index}
                className="flex flex-col rounded-2xl border border-line bg-card p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand text-[13px] font-semibold text-ink-soft">
                      {initials(r.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-medium">{r.name}</p>
                      <p className="num text-xs text-ink-faint">{formatDate(r.date)}</p>
                    </div>
                  </div>
                  <Stars value={r.rating} />
                </div>
                <p className="mt-3 flex-1 text-ink-soft">{r.text}</p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                  <a
                    href={`#book-${r.book.slug}`}
                    className="truncate text-sm text-wine underline-offset-4 hover:underline"
                  >
                    {r.book.title}
                  </a>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="shrink-0 text-[#9B2C2C]"
                    onClick={() => setConfirm(r)}
                  >
                    <Trash size={15} /> Remove
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <Confirm
          open={!!confirm}
          danger
          title="Remove this review?"
          body={
            confirm
              ? `${confirm.name}'s review of “${confirm.book.title}” will no longer show on the book page.`
              : ""
          }
          confirmLabel="Remove review"
          onClose={() => setConfirm(null)}
          onConfirm={() => {
            deleteReview(confirm.book.id, confirm.index);
            toast("Review removed.");
          }}
        />
      </div>
    );
  }

  return { AdminMessages, AdminReviews };
}
