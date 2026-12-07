const DCP15834CONSTANTS = {
    EXPERIMENT_ID: 'DCP15834',
    EXPERIMENT_VARIANT: 'variant',
    TARGET_ELEMENT: '[data-testid="plans"]',
    PLAN_CARD_SELECTOR: '[data-testid^="plan-card-PRD_PREPAID_"]',
    MOBILE_CONTAINER_SELECTOR: '#carousel-block-view-primaryPlans > div',

    // 每个 filter 显示的 data 值；没选任何 filter 时全部显示
    FILTER_MAPPING: {
        expiry7: [5],
        expiry28: [75, 90, 120, 165],
        expiry185: [180],
        expiry365: [225, 350]
    },

    MUTATION_DEBOUNCE: 500,

    TEMPLATE_HTML: `
<section class="filter-section" id="dcp15834-filter-section">
    <div class="s-12 l-12">
        <div id="wrapper-DCP15834-Prepaid-filter">
            <div id="DCP15834-Prepaid-filterHolder">
                <div class="title">Choose a plan that suits you</div>
                <p>And explore our best value plans (top 3 plans with lowest cost per GB) and special offers</p>
                <div id="deviceSelector" role="group">
                    <span>
                        <input id="expiry7" type="checkbox" name="deviceSelector" value="7 day expiry">
                        <label for="expiry7">7 day plan</label>
						<span>
							<svg width="16" height="16" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg"
								role="presentation">
								<g stroke-width="2" fill="none" fill-rule="evenodd">
									<path d="M0 0h24v24H0z"></path>
									<path d="M20 4L4 20M4 4l16 16" stroke="#FFF" stroke-linecap="round"></path>
								</g>
							</svg></span>
                    </span>
                    <span>
                        <input id="expiry28" type="checkbox" name="deviceSelector" value="28 day expiry">
                        <label for="expiry28">28 day plan</label>
						<span>
							<svg width="16" height="16" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg"
								role="presentation">
								<g stroke-width="2" fill="none" fill-rule="evenodd">
									<path d="M0 0h24v24H0z"></path>
									<path d="M20 4L4 20M4 4l16 16" stroke="#FFF" stroke-linecap="round"></path>
								</g>
							</svg></span>
                    </span>
                    <span>
                        <input id="expiry185" type="checkbox" name="deviceSelector" value="185 day expiry">
                        <label for="expiry185">6 month plan</label>
						<span>
							<svg width="16" height="16" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg"
								role="presentation">
								<g stroke-width="2" fill="none" fill-rule="evenodd">
									<path d="M0 0h24v24H0z"></path>
									<path d="M20 4L4 20M4 4l16 16" stroke="#FFF" stroke-linecap="round"></path>
								</g>
							</svg></span>
                    </span>
                    <span>
                        <input id="expiry365" type="checkbox" name="deviceSelector" value="365 day expiry">
                        <label for="expiry365">12 month plan</label>
						<span>
							<svg width="16" height="16" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg"
								role="presentation">
								<g stroke-width="2" fill="none" fill-rule="evenodd">
									<path d="M0 0h24v24H0z"></path>
									<path d="M20 4L4 20M4 4l16 16" stroke="#FFF" stroke-linecap="round"></path>
								</g>
							</svg></span>
                    </span>
                </div>
                <div class="counter">Showing <span class="visible"></span> of <span class="total"></span> results</div>
            </div>
        </div>
    </div>
</section>`,

    CUSTOM_CSS: `
        .filter-section{background:rgb(244,244,244);}
        #DCP15834-Prepaid-filter{max-width:1180px;margin:0 auto;padding:20px 10px;}
        #DCP15834-Prepaid-filterHolder{max-width:1180px;margin:0 auto;padding:20px 10px;}
        #DCP15834-Prepaid-filterHolder .title{padding:16px 0;font-size:18px;font-weight:700;}
        #DCP15834-Prepaid-filterHolder .counter{padding:20px 0 10px 0;font-size:18px;}
        #DCP15834-Prepaid-filterHolder span{display:inline-block;}
        #DCP15834-Prepaid-filterHolder span input{opacity:0;width:0;height:0;}
        #DCP15834-Prepaid-filterHolder span label{display:inline-flex;padding:6px 12px 6px 20px;border-radius:20px;background:#fff;cursor:pointer;margin:4px 0;}
        #DCP15834-Prepaid-filterHolder span input:checked+label{background:#e60000;color:#fff;}
        .visible{font-weight:bold;}
        [data-dcp-hidden="1"]{display:none !important;}
		#DCP15834-Prepaid-filterHolder span label span { display: none; margin: 4px 0 0 8px; }
        #DCP15834-Prepaid-filterHolder span label span svg { display: block; height: 16px; width: 16px; }
        #DCP15834-Prepaid-filterHolder span input:checked + label { background-color: #e60000; color: #fff; }
        #DCP15834-Prepaid-filterHolder span input:checked + label span { display: block; }
    `
};

const DCP15834OBJ = {
    currentFilters: [],
    slideWidth: 0,     // 单个 slide 宽度（由 slick 自己写的 track 宽度推算）
    appliedWidth: 0,   // 我们上次写入的 track 宽度，用来判断 slick 是否重置过
    slidesToShow: 1,
    bound: false,
    observer: null,
    _mutationTimer: null,
    _resizeTimer: null,

    // ==================== INIT ====================
    applyChanges: function () {
        try {
            this.buildCSS();
            this.buildTemplate();
            this.bindEvents();
            this.applyFilters([], false);
            this.startDomObserver();
        } catch (error) {
            console.error('Error in applyChanges:', error);
        }
    },

    isMobile: function () {
        return window.innerWidth < 1024;
    },

    buildCSS: function () {
        const id = `${DCP15834CONSTANTS.EXPERIMENT_ID}-styles`;
        if (document.getElementById(id)) return;
		const mainElement = document.querySelector(DCP15834CONSTANTS.TARGET_ELEMENT);
        const style = document.createElement('style');
        mainElement.insertAdjacentHTML('beforebegin', DCP15834CONSTANTS.TEMPLATE_HTML);
        style.id = id;
        style.textContent = DCP15834CONSTANTS.CUSTOM_CSS;
        document.head.appendChild(style);
    },

    // 已存在就不重建；被 React 清掉后会重建，并恢复勾选状态
    buildTemplate: function () {
        if (document.getElementById('dcp15834-filter-section')) return;
        const mainElement = document.querySelector(DCP15834CONSTANTS.TARGET_ELEMENT);
		console.log("[DCP15834] mainElement:",mainElement);
        if (!mainElement) {
            console.error('Could not find main plan list container');
            return;
        }
        mainElement.insertAdjacentHTML('beforebegin', DCP15834CONSTANTS.TEMPLATE_HTML);

        this.currentFilters.forEach(id => {
            const cb = document.getElementById(id);
            if (cb) cb.checked = true;
        });
    },

    // ==================== EVENTS ====================
    bindEvents: function () {
        if (this.bound) return;
        this.bound = true;

        // filter 勾选（事件委托，HTML 被重建也不用重新绑定）
        document.addEventListener('change', e => {
            const checkbox = e.target;
            if (!checkbox.matches || !checkbox.matches('input[name="deviceSelector"]')) return;

            const checkboxes = document.querySelectorAll('input[name="deviceSelector"]');

            // 单选：选中一个就取消其他
            if (checkbox.checked) {
                checkboxes.forEach(cb => { if (cb !== checkbox) cb.checked = false; });
            }

            this.currentFilters = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.id);
            this.applyFilters(this.currentFilters, true);

            if (checkbox.checked) {
                this.tracking(`filter | ${checkbox.value || checkbox.id}`);
            }
        });

        // 捕获阶段拦截：到了最后一页就不让 slick 继续往后滑（slick 以为还有更多张）
        document.addEventListener('click', e => {
            if (this.isMobile() || !e.target.closest) return;
            const carousel = this.getCarousel();
            if (!carousel || !carousel.contains(e.target)) return;

            if (e.target.closest('.slick-next')) {
                const max = Math.max(0, this.getVisibleCount() - this.slidesToShow);
                if (this.getPos() >= max) {
                    e.preventDefault();
                    e.stopPropagation();
                    return;
                }
            } else if (!e.target.closest('.slick-prev') && !e.target.closest('.slick-dots')) {
                return;
            }
            setTimeout(() => this.updateArrows(), 60);
        }, true);

        // resize 后 slick 会重算宽度，重新应用当前 filter
        window.addEventListener('resize', () => {
            clearTimeout(this._resizeTimer);
            this._resizeTimer = setTimeout(() => this.applyFilters(this.currentFilters, false), 300);
        });
    },

    // ==================== HELPERS ====================
    setHidden: function (el, hidden) {
        if (hidden) el.setAttribute('data-dcp-hidden', '1');
        else el.removeAttribute('data-dcp-hidden');
    },

    isHidden: function (el) {
        return el.getAttribute('data-dcp-hidden') === '1';
    },

    // 只取装着 plan card 的那个 carousel，避免影响页面上其他 slick
    getTrack: function () {
        for (const card of document.querySelectorAll(DCP15834CONSTANTS.PLAN_CARD_SELECTOR)) {
            const track = card.closest('.slick-track');
            if (track) return track;
        }
        return null;
    },

    getCarousel: function () {
        const track = this.getTrack();
        if (!track) return null;
        return track.closest('.slick-slider') || track.parentElement.parentElement;
    },

    getSlides: function (track) {
        return [...track.querySelectorAll('.slick-slide:not(.slick-cloned)')];
    },

    getContainers: function () {
        if (this.isMobile()) {
            return [...document.querySelectorAll(DCP15834CONSTANTS.MOBILE_CONTAINER_SELECTOR)];
        }
        const track = this.getTrack();
        return track ? this.getSlides(track) : [];
    },

    getVisibleCount: function () {
        return this.getContainers().filter(el => !this.isHidden(el)).length;
    },

    // 当前页位置：以 slick 自己维护的 active dot 为准
    getPos: function () {
        const carousel = this.getCarousel();
        if (!carousel) return 0;
        const dots = [...carousel.querySelectorAll('.slick-dots li')];
        return Math.max(0, dots.findIndex(d => d.classList.contains('slick-active')));
    },

    shouldShowPlan: function (plan, activeFilters) {
        if (!plan) return false;
        if (!activeFilters || activeFilters.length === 0) return true;

        const dataEle = plan.querySelector('[data-testid="data"]');
        let dataValue = null;
        if (dataEle) {
            const raw = dataEle.textContent.trim();
            const num = parseInt(raw, 10);
            if (!isNaN(num)) dataValue = raw.toLowerCase().includes('gb') ? num * 1000 : num;
        }

        return activeFilters.some(filter => {
            const mapping = DCP15834CONSTANTS.FILTER_MAPPING[filter];
            return Array.isArray(mapping) && dataValue !== null && mapping.includes(dataValue);
        });
    },

    // ==================== APPLY FILTERS ====================
    // resetPosition = true 仅在用户点击 filter 时回到第一页
    applyFilters: function (activeFilters, resetPosition) {
        const mobile = this.isMobile();

        // 先让 slick 回到第一页（slick 自己会把 transform 设成 0），避免位置错乱
        if (resetPosition && !mobile && this.getPos() > 0) {
			console.log('[dcp] resetPosition triggered,active filters:', activeFilters, 'current pos:', this.getPos());
            const carousel = this.getCarousel();
            const firstDot = carousel && carousel.querySelector('.slick-dots li:first-child button');
            if (firstDot) firstDot.click();
        }

        // 1. 隐藏没选中的 plan（不删节点，取消 filter 时直接恢复）
        this.getContainers().forEach(container => {
            const plan = container.querySelector(DCP15834CONSTANTS.PLAN_CARD_SELECTOR);
			console.log('[dcp] checking plan:', plan);
            const shouldShow = this.shouldShowPlan(plan, activeFilters);
			console.log('[dcp] should show plan:', shouldShow);
            this.setHidden(container, !shouldShow);
        });

        this.updateCounter();
        if (!mobile) this.syncCarousel();
    },

    // ==================== CAROUSEL（沿用 hide $40 脚本的做法） ====================
    syncCarousel: function () {
        const track = this.getTrack();
        if (!track || !track.style.width) return;

        const carousel = this.getCarousel();
        const slides = this.getSlides(track);
        const total = slides.length;
        const visibleSlides = slides.filter(s => !this.isHidden(s));
        const visible = visibleSlides.length;
        if (!carousel || !total || !visible) return;

        // 1. 重新编号可见的 slide
        visibleSlides.forEach((slide, index) => {
            if (slide.getAttribute('data-slick-index') !== String(index)) {
                slide.setAttribute('data-slick-index', index);
            }
        });

        // 2. 宽度：当前宽度不是我们写的 => slick 重置过，重新推算单个 slide 宽度
        const current = parseFloat(track.style.width);
        if (!this.slideWidth || Math.abs(current - this.appliedWidth) > 1) {
            this.slideWidth = current / total;
        }
        const width = this.slideWidth * visible;
        track.style.setProperty('width', `${width}px`, 'important');
        this.appliedWidth = width;

        // 3. grid 列数
        track.style.setProperty('grid-template-columns', `repeat(${visible}, 1fr)`, 'important');

        // 4. 一屏显示几张
        const list = carousel.querySelector('.slick-list');
        this.slidesToShow = list
            ? Math.max(1, Math.round(list.getBoundingClientRect().width / this.slideWidth))
            : 1;

        // 5. dots：只保留 (可见数 - 一屏数 + 1) 个，从末尾开始隐藏，始终保留第一个，并重新编号
        const dots = [...carousel.querySelectorAll('.slick-dots li')];
        const keep = Math.max(1, Math.min(dots.length, visible - this.slidesToShow + 1));
        dots.forEach((dot, index) => {
            this.setHidden(dot, index >= keep);
            dot.setAttribute('data-index', index);
            const button = dot.querySelector('button');
            if (button) {
                button.setAttribute('data-index', index);
                button.setAttribute('aria-label', `${index + 1} of ${keep}`);
            }
        });

        // 6. 不够一屏时，箭头和 dots 全部隐藏
        const hideControls = visible <= this.slidesToShow;
        carousel.querySelectorAll('.slick-prev, .slick-next, .slick-dots').forEach(el => {
            el.style.display = hideControls ? 'none' : '';
        });

        setTimeout(() => this.updateArrows(), 60);
    },

    updateArrows: function () {
        const carousel = this.getCarousel();
        if (!carousel) return;
        const max = Math.max(0, this.getVisibleCount() - this.slidesToShow);
        const pos = this.getPos();
        const prev = carousel.querySelector('.slick-prev');
        const next = carousel.querySelector('.slick-next');
        if (prev) prev.classList.toggle('slick-disabled', pos <= 0);
        if (next) next.classList.toggle('slick-disabled', pos >= max);
    },

    // ==================== COUNTER ====================
    updateCounter: function () {
        const all = this.getContainers();
        const visible = all.filter(el => !this.isHidden(el)).length;

        const set = (selector, value) => {
            const el = document.querySelector(`.counter ${selector}`);
            // 值没变就不写，避免触发 MutationObserver 循环
            if (el && el.textContent !== String(value)) el.textContent = value;
        };
        set('.visible', visible);
        set('.total', all.length);
    },

    // ==================== RE-RENDER GUARD ====================
    // React 重渲染后（SPA 跳转等）重建 filter HTML，并在 DOM 和 filter 状态不一致时重新应用
    startDomObserver: function () {
        if (this.observer) return;

        this.observer = new MutationObserver(() => {
            clearTimeout(this._mutationTimer);
            this._mutationTimer = setTimeout(() => {
                this.buildTemplate();
                if (this.needsSync()) {
                    this.applyFilters(this.currentFilters, false);
                } else {
                    this.updateCounter();
                }
            }, DCP15834CONSTANTS.MUTATION_DEBOUNCE);
        });

        this.observer.observe(document.body, { childList: true, subtree: true });
    },

    needsSync: function () {
        const containers = this.getContainers();
        if (!containers.length) return false;

        return containers.some(container => {
            const plan = container.querySelector(DCP15834CONSTANTS.PLAN_CARD_SELECTOR);
            const shouldHide = !this.shouldShowPlan(plan, this.currentFilters);
            return this.isHidden(container) !== shouldHide;
        });
    },

    // ==================== TRACKING ====================
    tracking: function (value) {
        try {
            if (typeof dataLayer !== 'undefined' && dataLayer) {
                croWD.utils.launchTracking(
                    DCP15834CONSTANTS.EXPERIMENT_ID,
                    value,
                    DCP15834CONSTANTS.EXPERIMENT_VARIANT,
                    ''
                );
            } else {
                console.warn('dataLayer is not defined. Tracking event:', value, 'was not sent.');
            }
        } catch (error) {
            console.error('Error in tracking function:', error);
        }
    },

    // ==================== BOOTSTRAP ====================
    // 等 plans 容器和 plan card 都渲染出来；slick 没好时 syncCarousel 会直接 return，observer 之后再补
    init: function () {
        let retryCount = 0;
        const maxRetries = 20;
        const interval = setInterval(() => {
            const el = document.querySelector(DCP15834CONSTANTS.TARGET_ELEMENT);
            const card = document.querySelector(DCP15834CONSTANTS.PLAN_CARD_SELECTOR);
            if (el && card) {
                clearInterval(interval);
                this.applyChanges();
            } else if (++retryCount > maxRetries) {
                clearInterval(interval);
                console.error('Could not find plans container after max retries');
            }
        }, 300);
    }
};

DCP15834OBJ.init();