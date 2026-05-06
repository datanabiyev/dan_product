import { useMemo, useState } from "react";

const stages = [
  {
    id: "farm",
    title: "Выбор на ферме",
    eta: "Шаг 1 из 4",
    detail:
      "Фермер подтверждает партию и показывает исходные данные по стаду. Вы видите происхождение мяса перед разделкой.",
    mediaType: "image",
    imageUrl:
      "https://365info.kz/wp-content/uploads/2022/04/f66458108a6d26dda7cb43ae441be35c-e1649851805426.jpg",
    imageAlt: "Стадо на ферме",
  },
  {
    id: "certs",
    title: "Вет. и Халяль контроль",
    eta: "Шаг 2 из 4",
    detail:
      "Документы добавляются в заказ и подтверждают ветеринарный осмотр и халяль-контроль партии.",
    mediaType: "docs",
    docs: ["Акт халяль КМДБ", "Ветеринарное заключение"],
  },
  {
    id: "cutting",
    title: "Разделка",
    eta: "Шаг 3 из 4",
    detail:
      "Разделка выполняется под ваш заказ. Указываем время и мастера, чтобы этап был прозрачным.",
    mediaType: "meta",
    meta: [
      { label: "Время рубки", value: "06 мая 2026, 09:40" },
      { label: "Мастер-мясник", value: "Ержан Касымов" },
    ],
  },
  {
    id: "delivery",
    title: "Упаковка и доставка",
    eta: "Шаг 4 из 4",
    detail:
      "Партия вакуумируется и передается в доставку. Курьер передаст крафтовый конверт с копиями сертификатов.",
    mediaType: "image",
    imageUrl: "https://meatblockinc.com/wp-content/uploads/2022/10/Variety6-scaled-1.jpg",
    imageAlt: "Вакуумные упаковки мяса в коробке",
    imageBadge: "Фото перед отправкой",
  },
];

const getStatus = (current, selected) => {
  if (current < selected) return "Завершено";
  if (current === selected) return "Текущий этап вашего заказа";
  return "Недоступно";
};

const badgeClassByStatus = {
  "Завершено":
    "bg-emerald-100 text-emerald-700 ring-1 ring-inset ring-emerald-300",
  "Текущий этап вашего заказа":
    "bg-sky-100 text-sky-700 ring-1 ring-inset ring-sky-300",
  "Недоступно": "bg-slate-100 text-slate-500 ring-1 ring-inset ring-slate-200",
};

function App() {
  const [selectedStage, setSelectedStage] = useState(1);

  const active = stages[selectedStage];
  const stageStatuses = useMemo(
    () => stages.map((_, index) => getStatus(index, selectedStage)),
    [selectedStage],
  );

  return (
    <main className="min-h-screen bg-[linear-gradient(155deg,#dbfff1_0%,#c8f6ea_45%,#b9efe1_100%)] px-4 py-6 text-[#083a31] sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <nav className="mb-6 flex items-center justify-between rounded-2xl border border-emerald-200 bg-white/90 px-5 py-4 shadow-sm backdrop-blur">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-700">Продукт</p>
          <div className="flex items-center gap-3 text-sm font-semibold text-emerald-800">
            <a href="#home" className="rounded-lg px-3 py-1.5 hover:bg-emerald-100">
              Главная
            </a>
            <a href="#status" className="rounded-lg px-3 py-1.5 hover:bg-emerald-100">
              Статус заказа
            </a>
          </div>
        </nav>

        <section
          id="home"
          className="mb-6 rounded-2xl border border-emerald-200 bg-white/95 p-5 shadow-sm sm:p-7 lg:p-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
            Доставка мяса с прозрачным контролем
          </p>
          <h1 className="mt-2 max-w-4xl text-3xl font-bold leading-tight text-[#084237] sm:text-4xl">
            Мясо, которому доверяют: от фермы до двери за один понятный процесс
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-emerald-900/85 sm:text-base">
            Показываем каждый этап заказа в реальном времени, прикладываем документы и визуальные
            подтверждения. Вы всегда знаете, что именно получите.
          </p>

          <div className="mt-5 grid gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:p-5">
            <p className="text-sm text-emerald-900/85 sm:text-base">
              Деньги спишутся только тогда, когда вы сами потрогаете и понюхаете мясо
            </p>
            <button
              type="button"
              className="rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(5,150,105,0.6)] transition hover:brightness-105"
            >
              Оформить заказ - Оплата после проверки
            </button>
          </div>
        </section>

        <section className="mb-6 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-emerald-200 bg-white/90 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.11em] text-emerald-700">Offer 01</p>
            <h2 className="mt-1 text-lg font-bold text-[#084237]">-20% на первый заказ</h2>
            <p className="mt-1 text-sm text-emerald-900/80">
              Для знакомства с качеством: полноценная коробка по сниженной цене.
            </p>
          </article>
          <article className="rounded-2xl border border-emerald-200 bg-white/90 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.11em] text-emerald-700">Offer 02</p>
            <h2 className="mt-1 text-lg font-bold text-[#084237]">Документы в каждой поставке</h2>
            <p className="mt-1 text-sm text-emerald-900/80">
              Сертификаты КМДБ и ветконтроль доступны онлайн и в бумажном виде у курьера.
            </p>
          </article>
          <article className="rounded-2xl border border-emerald-200 bg-white/90 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.11em] text-emerald-700">Offer 03</p>
            <h2 className="mt-1 text-lg font-bold text-[#084237]">Стабильный вкус</h2>
            <p className="mt-1 text-sm text-emerald-900/80">
              Работаем только с проверенными фермами и фиксируем каждый этап обработки партии.
            </p>
          </article>
        </section>

        <section className="mb-6 rounded-2xl border border-emerald-200 bg-white/90 p-5 shadow-sm sm:p-6">
          <h2 className="text-2xl font-bold text-[#084237]">О магазине</h2>
          <p className="mt-2 text-sm text-emerald-900/85 sm:text-base">
            «Продукт» — онлайн-магазин мяса с упором на прозрачность и контроль качества. Мы берём
            лучшее от сервиса доставки и традиционного подхода к мясу: показываем происхождение, этапы
            проверки, разделки и упаковки. Клиент получает не просто коробку, а понятную историю партии.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-emerald-700">Фермы</p>
              <p className="mt-1 text-sm font-semibold text-emerald-950">Проверенные локальные поставщики</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-emerald-700">Контроль</p>
              <p className="mt-1 text-sm font-semibold text-emerald-950">Вет. и халяль-документы на каждую партию</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-emerald-700">Доставка</p>
              <p className="mt-1 text-sm font-semibold text-emerald-950">Фото перед отправкой и оплата после проверки</p>
            </div>
          </div>
        </section>

        <section id="status" className="rounded-2xl border border-emerald-200 bg-white/90 p-4 shadow-sm sm:p-6">
          <h2 className="mb-4 text-3xl font-bold text-[#084237] sm:text-4xl">Статус вашего текущего заказа</h2>

          <div className="grid gap-6 lg:grid-cols-[340px_1fr] xl:grid-cols-[380px_1fr]">
            <aside className="rounded-2xl border border-emerald-200 bg-white/90 p-4">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-emerald-700">
                Этапы заказа
              </h3>
              <div className="space-y-3">
                {stages.map((stage, index) => {
                  const status = stageStatuses[index];
                  const isActive = index === selectedStage;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setSelectedStage(index)}
                      className={`w-full rounded-xl border p-4 text-left transition ${
                        isActive
                          ? "border-sky-400 bg-sky-50 shadow-[0_8px_20px_-14px_rgba(56,189,248,0.6)]"
                          : "border-emerald-100 bg-white hover:border-emerald-300 hover:bg-emerald-50/50"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-emerald-700/80">
                            {stage.eta}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-emerald-950 sm:text-base">
                            {stage.title}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold leading-tight ${badgeClassByStatus[status]}`}
                        >
                          {status}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            <section className="rounded-2xl border border-emerald-200 bg-white/95 p-4 sm:p-6 lg:p-7">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-emerald-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700/80">
                    {active.eta}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#084237] sm:text-2xl">{active.title}</h3>
                </div>
                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${badgeClassByStatus["Текущий этап вашего заказа"]}`}
                >
                  Текущий этап вашего заказа
                </span>
              </div>

              <p className="mb-5 max-w-3xl text-sm text-emerald-900/85 sm:text-base">{active.detail}</p>

              {active.mediaType === "image" && (
                <figure className="overflow-hidden rounded-xl border border-emerald-200 bg-emerald-50">
                  <div className="relative">
                    <img
                      src={active.imageUrl}
                      alt={active.imageAlt}
                      className="h-64 w-full object-cover sm:h-72 lg:h-80"
                      loading="lazy"
                    />
                    {active.imageBadge && (
                      <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white shadow">
                        {active.imageBadge}
                      </span>
                    )}
                  </div>
                  <figcaption className="border-t border-emerald-200 bg-white px-3 py-2 text-xs text-emerald-700">
                    Визуальное подтверждение этапа
                  </figcaption>
                </figure>
              )}

              {active.mediaType === "docs" && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {active.docs.map((doc) => (
                    <div
                      key={doc}
                      className="rounded-xl border border-emerald-200 bg-emerald-50 p-4"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-emerald-700">PDF</p>
                      <p className="mt-1 text-sm font-semibold text-emerald-950">{doc}</p>
                    </div>
                  ))}
                </div>
              )}

              {active.mediaType === "meta" && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {active.meta.map((item) => (
                    <div key={item.label} className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-emerald-700">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-emerald-950 sm:text-base">{item.value}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
