---
order: 1
title: Flowsy — админ-панель для бизнеса
kind: personal
summary: 'Одна система для интернет-магазина с офлайн-точкой: заказы с сайта и из магазина, каталог, склад, смены и продажи сотрудников, оплата. Делаю её сам — от базы данных до интерфейса.'
stack:
    [
        TypeScript,
        Next.js,
        React,
        PostgreSQL,
        Drizzle,
        better-auth,
        next-safe-action,
        TanStack Query,
        TanStack Table,
        React Hook Form,
        Zod,
        next-intl,
        Tailwind CSS,
        Radix UI,
    ]
role: Fullstack
year: '2026'
cover: /projects/admin/schedule.webp
url: https://admin.kyomu.tech
demo: { login: 'guest@example.com', password: 'flowsy-demo' }
case:
    period: '2026 — сейчас'
    team: Один, от базы до интерфейса
    task: 'Хотел сделать одну систему, где у интернет-магазина вся работа в одном месте: заказы с сайта и из магазина, каталог и склад, смены, продажи и зарплаты сотрудников, оплата. У одной организации может быть несколько проектов, а у каждого сотрудника — свой набор прав.'
    approach: 'Разделил приложение на модули по темам: заказы, склад, купоны, чат и так далее. Все модули устроены одинаково, поэтому новый раздел добавляется по готовому шаблону, а в любом старом сразу понятно, где что лежит.'
    decisions:
        - title: Права на каждое действие
          description: 'У каждой роли свой набор прав: менеджер, редактор, наблюдатель, курьер. Любое действие на сервере должно указать, какое право ему нужно, — поэтому случайно открыть что-то всем сотрудникам не получится.'
        - title: Правила проверки в одном месте
          description: 'Ограничения полей описаны один раз, в схеме серверного действия, а форма берёт их оттуда. Если правило поменяется, оно поменяется сразу и в форме, и на сервере.'
        - title: API для сайта магазина
          description: 'Сайт магазина берёт из панели каталог и отправляет туда заказы через отдельный API. Доступ — по секретному ключу: в базе хранится только его хеш, а на запросы стоят лимиты.'
    code:
        source: |
            // поля совпадают с действием — своя схема не нужна
            type InviteFormValues = z.input<
              typeof CreateProjectInviteActionInputSchema
            >

            // форма показывает только часть полей действия
            const RatesFormSchema = z.pick(
              UpdateAssignmentActionInputSchema,
              { shiftRateAmount: true, commissionRate: true },
            )
        caption: Форма не переписывает правила сервера, а берёт их из его схемы — поэтому они не расходятся.
    result: 'Панель закрывает весь путь заказа: от каталога и оплаты до склада и расчёта зарплат. Сейчас подключаю к ней свой магазин errorBrand, а перед публичным запуском осталось доделать оплату тарифов.'
    metrics:
        - { value: '27', label: 'модулей' }
        - { value: '40', label: 'таблиц в базе данных' }
        - { value: '2', label: 'языка интерфейса' }
    gallery:
        [
            /projects/admin/chat.webp,
            /projects/admin/schedule-week.webp,
            /projects/admin/orders.webp,
            /projects/admin/tasks.webp,
            /projects/admin/products.webp,
            /projects/admin/clients.webp,
        ]
---
