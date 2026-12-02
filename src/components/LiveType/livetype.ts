export type LivePreset = 'hero' | 'title' | 'cta' | 'word' | 'year';

type LivePresetSettings = {
    restWeight: number;
    maxWeight: number;
    cursorRadius: number;
};

type LiveItem = LivePresetSettings & {
    element: HTMLElement;
    preset: LivePreset;
    hasIntro: boolean;
    index: number;
    weight: number;
    renderedWeight: number;
};

type Cursor = {
    x: number;
    y: number;
    active: boolean;
};

type LiveTypeState = {
    root: HTMLElement;
    reducedMotion: boolean;
    introDelay: number;
    startTime: number;
    cursor: Cursor;
    liveItems: Map<Element, LiveItem>;
    visibleItems: Set<LiveItem>;
    frameId: number;
};

const LIVE_TYPE_PRESETS: Record<LivePreset, LivePresetSettings> = {
    hero: { restWeight: 300, maxWeight: 900, cursorRadius: 460 },
    title: { restWeight: 500, maxWeight: 900, cursorRadius: 220 },
    cta: { restWeight: 300, maxWeight: 900, cursorRadius: 320 },
    word: { restWeight: 400, maxWeight: 800, cursorRadius: 300 },
    year: { restWeight: 300, maxWeight: 800, cursorRadius: 240 },
};

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const INTRO_START_WEIGHT = 200;
const HERO_WEIGHT_RANGE = LIVE_TYPE_PRESETS.hero.maxWeight - INTRO_START_WEIGHT;
const INTRO_HOLD_SECONDS = 0.9;
const WEIGHT_STEP = 10;
const WEIGHT_EASING = 0.16;
const REDUCED_MOTION_EASING = 0.5;
const VISIBILITY_MARGIN = '80px 0px';

function isLivePreset(value: string | undefined): value is LivePreset {
    return value !== undefined && Object.hasOwn(LIVE_TYPE_PRESETS, value);
}

function collectLiveItems(reducedMotion: boolean) {
    const liveItems = new Map<Element, LiveItem>();

    for (const element of document.querySelectorAll<HTMLElement>('[data-live-preset]')) {
        const { livePreset, index } = element.dataset;

        if (!isLivePreset(livePreset)) continue;

        const settings = LIVE_TYPE_PRESETS[livePreset];
        const hasIntro = livePreset === 'hero' && !reducedMotion;

        liveItems.set(element, {
            ...settings,
            element,
            preset: livePreset,
            hasIntro,
            index: Number(index ?? 0),
            weight: hasIntro ? INTRO_START_WEIGHT : settings.restWeight,
            renderedWeight: 0,
        });
    }

    return liveItems;
}

function createLiveTypeState(): LiveTypeState {
    const root = document.documentElement;
    const reducedMotion = matchMedia(REDUCED_MOTION_QUERY).matches;

    return {
        root,
        reducedMotion,
        introDelay: parseFloat(getComputedStyle(root).getPropertyValue('--intro-delay')) || 0,
        startTime: performance.now(),
        cursor: { x: 0, y: 0, active: false },
        liveItems: collectLiveItems(reducedMotion),
        visibleItems: new Set(),
        frameId: 0,
    };
}

function requestRender(state: LiveTypeState) {
    state.frameId ||= requestAnimationFrame(() => renderFrame(state));
}

function getCursorHeat(box: DOMRect, cursor: Cursor, radius: number) {
    if (!cursor.active) return 0;

    const offsetX = cursor.x - (box.left + box.width / 2);
    const offsetY = (cursor.y - (box.top + box.height / 2)) * 1.25;
    const proximity = Math.max(0, 1 - Math.hypot(offsetX, offsetY) / radius);

    return proximity * proximity * (3 - 2 * proximity);
}

function getIntroHeat(index: number, time: number, introDelay: number) {
    const wavePeak = introDelay + 1.35 + index * 0.13;
    const wave = Math.exp(-(((time - wavePeak) / 0.24) ** 2));

    return wave;
}

function renderItemWeight(item: LiveItem) {
    const renderedWeight = Math.round(item.weight / WEIGHT_STEP) * WEIGHT_STEP;

    if (renderedWeight === item.renderedWeight) return;

    item.renderedWeight = renderedWeight;
    item.element.style.fontWeight = String(renderedWeight);

    if (item.preset !== 'hero') return;

    const letterHeat = (item.weight - INTRO_START_WEIGHT) / HERO_WEIGHT_RANGE;

    item.element.style.setProperty('--letter-weight', String(renderedWeight));
    item.element.style.setProperty('--letter-heat', letterHeat.toFixed(3));
}

function updateItemWeight(state: LiveTypeState, item: LiveItem, box: DOMRect, time: number) {
    const { cursor, introDelay, reducedMotion } = state;
    const cursorHeat = getCursorHeat(box, cursor, item.cursorRadius);
    const introHeat = item.hasIntro ? getIntroHeat(item.index, time, introDelay) : 0;
    const heat = Math.max(cursorHeat, introHeat);
    const isIntroHold = item.hasIntro && time < introDelay + INTRO_HOLD_SECONDS;
    const targetWeight = isIntroHold
        ? INTRO_START_WEIGHT
        : item.restWeight + (item.maxWeight - item.restWeight) * heat;
    const easing = reducedMotion ? REDUCED_MOTION_EASING : WEIGHT_EASING;

    item.weight += (targetWeight - item.weight) * easing;
    renderItemWeight(item);

    return item.hasIntro || Math.abs(targetWeight - item.weight) > 0.5;
}

function renderFrame(state: LiveTypeState) {
    state.frameId = 0;

    const time = (performance.now() - state.startTime) / 1000;
    const measuredItems = [...state.visibleItems].map((item) => ({
        item,
        box: item.element.getBoundingClientRect(),
    }));
    let isAnimating = false;

    for (const { item, box } of measuredItems) {
        if (updateItemWeight(state, item, box, time)) isAnimating = true;
    }

    if (isAnimating) requestRender(state);
}

function updateVisibleItems(state: LiveTypeState, entries: IntersectionObserverEntry[]) {
    for (const entry of entries) {
        const item = state.liveItems.get(entry.target);

        if (!item) continue;

        if (entry.isIntersecting) state.visibleItems.add(item);
        else state.visibleItems.delete(item);
    }

    requestRender(state);
}

function moveCursor(state: LiveTypeState, event: PointerEvent) {
    state.cursor.x = event.clientX;
    state.cursor.y = event.clientY;
    state.cursor.active = true;
    requestRender(state);
}

function hideCursor(state: LiveTypeState) {
    state.cursor.active = false;
    requestRender(state);
}

function releaseCursor(state: LiveTypeState, event: PointerEvent) {
    if (event.pointerType !== 'mouse') hideCursor(state);
}

export function startLiveType() {
    const state = createLiveTypeState();
    const listeners = new AbortController();
    const { signal } = listeners;
    const observer = new IntersectionObserver((entries) => updateVisibleItems(state, entries), {
        rootMargin: VISIBILITY_MARGIN,
    });

    state.liveItems.forEach((item) => observer.observe(item.element));
    addEventListener('pointermove', (event) => moveCursor(state, event), {
        passive: true,
        signal,
    });
    addEventListener('pointerup', (event) => releaseCursor(state, event), {
        passive: true,
        signal,
    });
    state.root.addEventListener('pointerleave', () => hideCursor(state), { signal });

    return () => {
        listeners.abort();
        observer.disconnect();
        cancelAnimationFrame(state.frameId);
    };
}
