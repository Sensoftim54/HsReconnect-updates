(() => {
    'use strict';
    const flags = document.currentScript.dataset;
    const locale = document.documentElement.lang;
    const i = ['ru', 'en', 'zh-Hans', 'pt-BR'].indexOf(locale);
    if (i < 0) return;
    const read = (k) => {
        try {
            return sessionStorage.getItem('hs.' + k);
        } catch {
            return null;
        }
    };
    const write = (k, v) => {
        try {
            if (v === null) sessionStorage.removeItem('hs.' + k);
            else sessionStorage.setItem('hs.' + k, v);
        } catch {}
    };
    const page = new URL(location.href),
        site = page.pathname.startsWith('/HsReconnect-updates/');
    if (!site) return;
    const canonical = (s) => s?.length === 22 && /^[A-Za-z0-9_-]{21}[AQgw]$/.test(s);
    let ref = read('invite');
    const incomingInvite = page.searchParams.has('ref');
    if (incomingInvite) {
        const codes = page.searchParams.getAll('ref');
        ref = codes.length === 1 && canonical(codes[0]) ? codes[0] : null;
        if (flags.referrals === 'true') write('invite', ref);
        page.searchParams.delete('ref');
        history.replaceState(null, '', page.pathname + page.search + page.hash);
    }
    const add = (box, tag, label, click) => {
        const el = document.createElement(tag);
        if (label) el.textContent = label;
        if (click) el.addEventListener('click', click);
        box.append(el);
        return el;
    };
    const wrap = () => {
        const box = document.createElement('aside');
        box.className = 'hs-pilot';
        return box;
    };
    const invited = flags.referrals === 'true' && canonical(ref);
    if (invited) {
        const bot = 'https://t.me/HsReconnectBot?start=ref_' + ref;
        for (const a of document.links) if (a.href === 'https://t.me/HsReconnectBot') a.href = bot;
        const box = wrap();
        add(box, 'strong', ['Вас пригласил друг', 'A friend invited you', '好友邀请', 'Você recebeu um convite'][i]);
        add(
            box,
            'p',
            [
                'Reconnect бесплатен без Telegram. Одна проба на 7 дней с первой активации. Если принять приглашение и впервые купить ключ за {w} дней, друг получит 14 дней через {h} дней после оплаты без возврата.',
                'Reconnect is free, no Telegram required. One 7-day trial starts on activation. Accept the invitation and make a first purchase within {w} days. Your friend gets 14 days after a {h}-day hold unless refunded.',
                'Reconnect 免费，无需 Telegram。首次激活起可试用一次，共 7 天。接受邀请后 {w} 天内首次购买且不退款，好友将在付款 {h} 天后获得 14 天奖励。',
                'Reconnect grátis sem Telegram. Um teste de 7 dias a partir da ativação. Aceite e faça a primeira compra em até {w} dias. Sem reembolso, seu amigo ganha 14 dias depois de {h} dias.',
            ][i]
                .replace('{w}', flags.window)
                .replace('{h}', flags.hold)
        );
        add(box, 'a', ['Попробовать ускорение', 'Try faster animations', '试用加速', 'Testar aceleração'][i]).href =
            bot;
        add(
            box,
            'button',
            ['Без приглашения', 'Continue without invitation', '不接受，继续', 'Continuar sem convite'][i],
            () => {
                write('invite', null);
                location.replace(page.href);
            }
        );
        const anchor = document.querySelector('.license-note') ?? document.querySelector('main');
        if (anchor) anchor.insertAdjacentElement(anchor.matches('main') ? 'afterbegin' : 'afterend', box);
    }
    if (flags.metrics !== 'true') return;

    const endpoint = 'https://48-102-219-137.sslip.io/v1/metrics/';
    const allowed = ['youtube', 'kwtd', 'discord', 'creator', 'friend', 'organic', 'unknown'];
    const explicit = page.searchParams.get('source') ?? page.searchParams.get('utm_source');
    // Language switches and guides may navigate without a query string. Before
    // consent keep only a short-lived channel label in this tab, never a visit ID.
    const ttl = 30 * 60 * 1000;
    const pending = read('pendingSource');
    const pendingUntil = Number(read('pendingUntil'));
    const previous = pendingUntil > Date.now() && allowed.includes(pending) ? pending : 'unknown';
    const forgetPending = () => {
        write('pendingSource', null);
        write('pendingUntil', null);
    };
    let organic = false;
    try {
        organic = /(^|\.)(google\.(com|ru|de|com\.br)|yandex\.(ru|com)|bing\.com|baidu\.com)$/.test(
            new URL(document.referrer).hostname
        );
    } catch {}
    const resume = explicit === null && !incomingInvite && !organic && previous !== 'unknown';
    let channel = allowed.includes(explicit) ? explicit : resume ? previous :
        invited ? 'friend' : organic ? 'organic' : 'unknown';
    const validUntil = resume ? pendingUntil : Date.now() + ttl;
    if (channel !== 'unknown' && read('consent') !== '1') {
        write('pendingSource', channel);
        write('pendingUntil', String(validUntil));
    } else forgetPending();
    // Never propagate arbitrary tracking parameters, including on external links.
    const decorated = [];
    if (allowed.includes(explicit) && explicit !== 'unknown' && read('consent') !== '1') {
        for (const a of document.querySelectorAll('a[hreflang]')) {
            const url = new URL(a.href, location.href);
            if (url.origin !== page.origin || !url.pathname.startsWith('/HsReconnect-updates/')) continue;
            decorated.push([a, a.getAttribute('href')]);
            url.search = '';
            url.searchParams.set('source', explicit);
            a.href = url.href;
        }
    }
    const clearChannel = () => {
        forgetPending();
        for (const [a, original] of decorated) a.setAttribute('href', original);
        if (page.searchParams.has('source') || page.searchParams.has('utm_source')) {
            page.searchParams.delete('source');
            page.searchParams.delete('utm_source');
            history.replaceState(null, '', page.pathname + page.search + page.hash);
        }
    };
    const box = wrap(),
        details = add(box, 'details');
    add(details, 'summary', ['Добровольная аналитика', 'Optional analytics', '可选分析', 'Análise opcional'][i]);
    add(
        details,
        'p',
        [
            'Измеряем визиты, клики и переходы по случайному ID вкладки. Это помогает улучшить установку. События и добровольные связи храним 30 дней, итоги 180 дней. Согласие действует в этой вкладке. Чтобы удалить данные, выбери удаление до отказа.',
            'Help improve setup by sharing visits and clicks with a random tab ID. Events and optional links last 30 days, totals 180 days. Consent applies to this tab. Delete server data before opting out.',
            '使用随机标签页 ID 分析访问和点击，以改进安装。事件和自愿关联保留 30 天，汇总保留 180 天。仅本标签页有效。退出前可删除数据。',
            'Compartilhe visitas e cliques com um ID aleatório da aba para melhorar a instalação. Eventos e vínculos opcionais duram 30 dias, totais 180. Só nesta aba. Exclua os dados antes de desativar.',
        ][i]
    );
    const buttons = add(details, 'div'),
        out = add(details, 'output');
    (document.querySelector('footer') ?? document.body).insertAdjacentElement('beforeend', box);
    let active = read('consent') === '1';
    const hex = () =>
        btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))))
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .slice(0, 22);
    const failed = () => {
        out.textContent = [
            'Недоступно. Повтори позже.',
            'Unavailable. Try later.',
            '暂时无法使用。',
            'Indisponível. Tente depois.',
        ][i];
    };
    function post(path, data) {
        return fetch(endpoint + path, {
            method: 'POST',
            credentials: 'omit',
            redirect: 'error',
            referrerPolicy: 'no-referrer',
            keepalive: true,
            headers: { 'Content-Type': 'application/json', 'X-Consent': read('secret') },
            body: JSON.stringify(data),
        }).then((r) => {
            if (r.status !== 202) throw Error();
            return r.json();
        });
    }
    function record(name) {
        if (!active) return;
        try {
            const now = Date.now();
            if (!read('visit') || now - Number(read('last')) >= ttl) {
                write('visit', crypto.randomUUID());
                write('secret', hex());
                write('source', now < validUntil ? channel : 'unknown');
            }
            write('last', String(now));
            if (!read('visit') || !read('secret')) return;
            return post('events', {
                schema_version: 1,
                events: [
                    {
                        event_id: crypto.randomUUID(),
                        surface: 'site',
                        name,
                        locale,
                        visit_id: read('visit'),
                        source: read('source'),
                        occurred_at: new Date(now).toISOString(),
                    },
                ],
            }).catch(() => {});
        } catch {}
    }
    function stop() {
        active = false;
        channel = 'unknown';
        clearChannel();
        for (const k of ['consent', 'secret', 'visit', 'last', 'source']) write(k, null);
        out.textContent = '';
        render();
    }
    function render() {
        buttons.replaceChildren();
        if (!active)
            add(buttons, 'button', ['Согласен', 'Allow', '同意', 'Permitir'][i], () => {
                active = true;
                write('consent', '1');
                clearChannel();
                render();
                record('landing_view');
            });
        if (active) {
            add(
                buttons,
                'button',
                ['Код связи на 10 минут', '10-minute linking code', '获取 10 分钟关联码', 'Código por 10 minutos'][i],
                async () => {
                    try {
                        const r = await post('code', { id: read('visit') });
                        if (active) out.textContent = r.code;
                    } catch {
                        failed();
                    }
                }
            );
            add(buttons, 'button', ['Удалить данные', 'Delete data', '删除数据', 'Excluir dados'][i], async () => {
                try {
                    await post('erase', { id: read('visit') });
                    stop();
                } catch {
                    failed();
                }
            });
        }
        add(buttons, 'button', ['Отказаться', 'Opt out', '拒绝', 'Recusar'][i], () => {
            stop();
            details.open = false;
        });
    }
    render();
    record(page.pathname.includes('/guides/') ? 'guide_open' : 'landing_view');
    document.addEventListener(
        'click',
        (e) => {
            const a = e.target.closest('a');
            if (a?.hostname === 'raw.githubusercontent.com' && a.pathname.endsWith('.zip')) record('download_click');
            if (a?.hostname === 't.me' && a.pathname === '/HsReconnectBot') record('telegram_click');
        },
        true
    );
})();
