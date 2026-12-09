const DCP18599CONSTANTS = {
    EXPERIMENT_ID: 'DCP-18599',
    EXPERIMENT_VARIANT: 'variant',
    TARGET_ELEMENT: '[data-testid="plans"]',
    PLAN_CARD_SELECTOR: '[data-testid^="plan-card-PRD_PREPAID_"]',
    ADD_TO_CART_SELECTOR: '[data-testid="select-plan-cta"]',
    FILTER_MAPPING: {
        expiry7: ['7 day expiry'],
        expiry28: ['28 day expiry'],
        expiry185: ['6 month expiry'],
        expiry365: ['12 month expiry']
    },

    MUTATION_DEBOUNCE: 500,

    TEMPLATE_HTML: `
<section class="filter-section" id="DCP-18599-filter-section">
    <div class="s-12 l-12">
        <div id="wrapper-DCP-18599-Prepaid-filter">
            <div id="DCP-18599-Prepaid-filterHolder">
                <div class="title">Pick your plan length</div>
                <div id="deviceSelector" role="group">
                    <span>
                        <input id="expiry7" type="checkbox" name="deviceSelector" value="7 day expiry">
                        <label for="expiry7">7 day plan
                            <span>
                                <svg width="16" height="16" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg" role="presentation">
                                    <g stroke-width="2" fill="none" fill-rule="evenodd">
                                        <path d="M0 0h24v24H0z"></path>
                                        <path d="M20 4L4 20M4 4l16 16" stroke="#FFF" stroke-linecap="round"></path>
                                    </g>
                                </svg></span>
                        </label>
                    </span>
                    <span>
                        <input id="expiry28" type="checkbox" name="deviceSelector" value="28 day expiry">
                        <label for="expiry28">28 day plan
                            <span>
                                <svg width="16" height="16" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg" role="presentation">
                                    <g stroke-width="2" fill="none" fill-rule="evenodd">
                                        <path d="M0 0h24v24H0z"></path>
                                        <path d="M20 4L4 20M4 4l16 16" stroke="#FFF" stroke-linecap="round"></path>
                                    </g>
                                </svg></span>
                        </label>
                    </span>
                    <span>
                        <input id="expiry185" type="checkbox" name="deviceSelector" value="6 month expiry">
                        <label for="expiry185">6 month plan
                            <span>
                                <svg width="16" height="16" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg" role="presentation">
                                    <g stroke-width="2" fill="none" fill-rule="evenodd">
                                        <path d="M0 0h24v24H0z"></path>
                                        <path d="M20 4L4 20M4 4l16 16" stroke="#FFF" stroke-linecap="round"></path>
                                    </g>
                                </svg></span>
                        </label>
                    </span>
                    <span>
                        <input id="expiry365" type="checkbox" name="deviceSelector" value="12 month expiry">
                        <label for="expiry365">12 month plan
                            <span>
                                <svg width="16" height="16" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg" role="presentation">
                                    <g stroke-width="2" fill="none" fill-rule="evenodd">
                                        <path d="M0 0h24v24H0z"></path>
                                        <path d="M20 4L4 20M4 4l16 16" stroke="#FFF" stroke-linecap="round"></path>
                                    </g>
                                </svg></span>
                        </label>
                    </span>
                </div>
                <div class="counter">Showing <span class="visible"></span> of <span class="total"></span> results</div>
            </div>
        </div>
    </div>
</section>`,

    CUSTOM_CSS: `
        .filter-section{background:rgb(244,244,244);}
        #DCP-18599-Prepaid-filter{max-width:1180px;margin:0 auto;padding:20px 10px;margin-bottom: -48px;}
        #DCP-18599-Prepaid-filterHolder{max-width:1180px;margin:0 auto;padding:20px 10px;}
        #DCP-18599-Prepaid-filterHolder .title{padding:16px 10px;font-size:18px;}
        #DCP-18599-Prepaid-filterHolder .counter{padding:20px 0 10px 10px;font-size:18px;}
        #DCP-18599-Prepaid-filterHolder span{display:inline-block;}
        #DCP-18599-Prepaid-filterHolder span input{opacity:0;width:0;height:0;}
        #DCP-18599-Prepaid-filterHolder span label{display:inline-flex;padding:6px 12px 6px 20px;border-radius:20px;background:#fff;cursor:pointer;margin:4px 0;}
        #DCP-18599-Prepaid-filterHolder span input:checked+label{background:#e60000;color:#fff;}
        .visible{font-weight:bold;}
        [data-dcp-hidden="1"]{display:none !important;}
        #DCP-18599-Prepaid-filterHolder span label span{ display: none; margin: 4px 0 0 8px; }
        #DCP-18599-Prepaid-filterHolder span label span svg{ display: block; height: 16px; width: 16px; }
        #DCP-18599-Prepaid-filterHolder span input:checked + label { background-color: #e60000; color: #fff; }
        #DCP-18599-Prepaid-filterHolder span input:checked + label span { display: block; }
    `
};

const DCP18599OBJ = {
    currentFilters: [],
    slideWidth: 0,
    appliedWidth: 0,
    slidesToShow: 1,
    bound: false,
    observer: null,
    _mutationTimer: null,
    _resizeTimer: null,
    _resetTimer: null,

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

    buildCSS: function () {
        const id = `${DCP18599CONSTANTS.EXPERIMENT_ID}-styles`;
        if (document.getElementById(id)) return;
        const style = document.createElement('style');
        style.id = id;
        style.textContent = DCP18599CONSTANTS.CUSTOM_CSS;
        document.head.appendChild(style);
    },

    buildTemplate: function () {
        if (document.getElementById('DCP-18599-filter-section')) return;
        const mainElement = document.querySelector(DCP18599CONSTANTS.TARGET_ELEMENT);
        if (!mainElement) {
            console.error('Could not find main plan list container');
            return;
        }
        mainElement.insertAdjacentHTML('beforebegin', DCP18599CONSTANTS.TEMPLATE_HTML);
        this.currentFilters.forEach(id => {
            const cb = document.getElementById(id);
            if (cb) cb.checked = true;
        });
    },

    // ==================== EVENTS ====================
    bindEvents: function () {
        if (this.bound) return;
        this.bound = true;

        // filter events (checkbox change)
        document.addEventListener('change', e => {
            const checkbox = e.target;
            if (!checkbox.matches || !checkbox.matches('input[name="deviceSelector"]')) return;

            const checkboxes = document.querySelectorAll('input[name="deviceSelector"]');

            // // single selection: if one is checked, uncheck the others
            // if (checkbox.checked) {
            //     checkboxes.forEach(cb => { if (cb !== checkbox) cb.checked = false; });
            // }

            this.currentFilters = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.id);
            this.applyFilters(this.currentFilters, true);

            if (checkbox.checked) {
                this.tracking(`filter | ${checkbox.value || checkbox.id}`);
            }
        });

        // capture phase: stop slick from sliding past the last visible page (slick thinks there are more slides)
        document.addEventListener('click', e => {
            if (!e.target.closest) return;
            const carousel = this.getCarousel();
            if (!carousel || !carousel.contains(e.target)) return;

            const isNext = !!e.target.closest('.slick-next');
            const isControl = isNext || !!e.target.closest('.slick-prev') || !!e.target.closest('.slick-dots');
            if (!isControl) return;

            // a real user click takes over: stop any pending “go back to first page” retries
            // (our own programmatic dot clicks are not trusted events, so they don’t cancel it)
            if (e.isTrusted) clearTimeout(this._resetTimer);

            if (isNext) {
                const max = Math.max(0, this.getVisibleCount() - this.slidesToShow);
                if (this.getCurrentSlide() >= max) {
                    e.preventDefault();
                    e.stopPropagation();
                    return;
                }
            }
            setTimeout(() => this.updateArrows(), 60);
        }, true);

        // after resize, slick will recalculate width, reapply current filter
        window.addEventListener('resize', () => {
            clearTimeout(this._resizeTimer);
            this._resizeTimer = setTimeout(() => this.applyFilters(this.currentFilters, false), 300);
        });

        // add-to-cart click inside a plan card (delegated, survives slick/React re-renders)
        document.addEventListener('click', e => {
            if (!e.target.closest || !e.isTrusted) return;
            const cta = e.target.closest(DCP18599CONSTANTS.ADD_TO_CART_SELECTOR);
            if (!cta) return;
            const plan = cta.closest(DCP18599CONSTANTS.PLAN_CARD_SELECTOR);
            if (!plan) return;

            const planId = (plan.getAttribute('data-testid') || plan.id || '').replace('plan-card-', '');
            const filters = this.currentFilters && this.currentFilters.length ? this.currentFilters.join('+') : 'none';
            this.tracking(`add to cart | ${planId} | filter: ${filters}`);
        }, true);

		this.bindSwipe();
    },
	isSwipeBlocked: function (target) {
        if (!this.currentFilters.length || !target || !target.closest) return false;
        const carousel = this.getCarousel();
        const list = carousel && carousel.querySelector('.slick-list');
        return !!list && list.contains(target) && !!list.getClientRects().length;
    },

    bindSwipe: function () {
        let start = null;
        const MIN_DISTANCE = 40;

        document.addEventListener('touchstart', e => {
            if (!this.isSwipeBlocked(e.target) || !e.touches || !e.touches.length) return;
            e.stopPropagation();
            start = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }, true);

        document.addEventListener('touchmove', e => {
            if (start) e.stopPropagation();
        }, { capture: true, passive: true });

        document.addEventListener('touchend', e => {
            if (!start) return;
            e.stopPropagation();
            const touch = e.changedTouches && e.changedTouches[0];
            const from = start;
            start = null;
            if (!touch) return;

            const dx = touch.clientX - from.x;
            const dy = touch.clientY - from.y;
            if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < Math.abs(dy)) return; // not a horizontal swipe
            this.swipeTo(dx < 0 ? 'next' : 'prev');
        }, true);

        document.addEventListener('touchcancel', e => {
            if (!start) return;
            e.stopPropagation();
            start = null;
        }, true);

        // desktop mouse drag: same problem, just don’t let slick start the drag
        document.addEventListener('mousedown', e => {
            if (this.isSwipeBlocked(e.target)) e.stopPropagation();
        }, true);
    },

    swipeTo: function (direction) {
        const carousel = this.getCarousel();
        if (!carousel) return;
        // everything fits on one screen: nothing to swipe to
        if (this.getVisibleCount() <= this.slidesToShow) return;
        const arrow = carousel.querySelector(direction === 'next' ? '.slick-next' : '.slick-prev');
        if (arrow) arrow.click();
    },

    // ==================== HELPERS ====================
    setHidden: function (el, hidden) {
        if (hidden) el.setAttribute('data-dcp-hidden', '1');
        else el.removeAttribute('data-dcp-hidden');
    },

    isHidden: function (el) {
        return el.getAttribute('data-dcp-hidden') === '1';
    },

    // Only get the carousel that contains the plan card, avoid affecting other slicks on the page
    getTrack: function () {
        for (const card of document.querySelectorAll(DCP18599CONSTANTS.PLAN_CARD_SELECTOR)) {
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

    /*
     * The page renders two sets of cards simultaneously: the desktop slick carousel and the mobile list.
     * CSS media queries display only one of them at a time, so both sets are hidden/restored.
     */
    getSlickContainers: function () {
        const track = this.getTrack();
        return track ? this.getSlides(track) : [];
    },

    getContainers: function () {
        return [...this.getSlickContainers(), ...this.getListContainers()];
    },

    // The set that is actually visible on the screen (the counter is based on this)
    getActiveContainers: function () {
        const track = this.getTrack();
        if (track && track.getClientRects().length > 0) return this.getSlickContainers();
        const list = this.getListContainers();
        return list.length ? list : this.getSlickContainers();
    },

    /*
     * mobile list: does not rely on hard-coded selectors
     * 1. Get all plan cards not in slick
     * 2. Find the nearest common ancestor that contains them
     * 3. Each direct child of the common ancestor = outer container of a card
     */
    getListContainers: function () {
        const all = [...document.querySelectorAll(DCP18599CONSTANTS.PLAN_CARD_SELECTOR)]
            .filter(card => !card.closest('.slick-track'));
        const cards = all.filter(card => !all.some(other => other !== card && other.contains(card)));
        if (!cards.length) return [];

        let ancestor = cards[0].parentElement;
        while (ancestor && !cards.every(card => ancestor.contains(card))) {
            ancestor = ancestor.parentElement;
        }
        if (!ancestor) return cards;

        const containers = [];
        cards.forEach(card => {
            let node = card;
            while (node.parentElement && node.parentElement !== ancestor) node = node.parentElement;
            if (node.parentElement === ancestor && !containers.includes(node)) containers.push(node);
        });
        return containers;
    },

    // Mobile list without slick: find the horizontally scrollable container and scroll back to the leftmost position
    resetListScroll: function () {
        const containers = this.getListContainers();
        if (!containers.length) return;

        let node = containers[0].parentElement;
        while (node && node !== document.body) {
            const overflowX = getComputedStyle(node).overflowX;
            if ((overflowX === 'auto' || overflowX === 'scroll') && node.scrollWidth > node.clientWidth) {
                node.scrollLeft = 0;
                return;
            }
            node = node.parentElement;
        }
    },

    getVisibleCount: function () {
        return this.getSlickContainers().filter(el => !this.isHidden(el)).length;
    },

    // Current page position: based on the active dot maintained by slick itself
    getPos: function () {
        const carousel = this.getCarousel();
        if (!carousel) return 0;
        const dots = [...carousel.querySelectorAll('.slick-dots li')];
        return Math.max(0, dots.findIndex(d => d.classList.contains('slick-active')));
    },

    // slick’s real current slide: use the jQuery slick instance when available, otherwise the active dot
    getCurrentSlide: function () {
        const carousel = this.getCarousel();
        try {
            if (carousel && window.jQuery && window.jQuery.fn && window.jQuery.fn.slick) {
                const instance = window.jQuery(carousel).slick('getSlick');
                if (instance && typeof instance.currentSlide === 'number') return instance.currentSlide;
            }
        } catch (e) { /* not jQuery slick, fall back to the active dot */ }
        return this.getPos();
    },

    shouldShowPlan: function (plan, activeFilters) {
        if (!plan) return false;
        if (!activeFilters || activeFilters.length === 0) return true;

        // Match on the expiry label (e.g. "7 day expiry”) rather than the data allowance, which changes often
        const labelEle = plan.querySelector('[data-testid="price-small-label"]');
        const expiryText = labelEle ? labelEle.textContent.trim().toLowerCase() : '';
        if (!expiryText) return false;

        return activeFilters.some(filter => {
            const mapping = DCP18599CONSTANTS.FILTER_MAPPING[filter];
            return Array.isArray(mapping) && mapping.some(label => label.toLowerCase() === expiryText);
        });
    },

    // ==================== APPLY FILTERS ====================
    // resetPosition = true: only scroll back to the first page when the user clicks a filter
    applyFilters: function (activeFilters, resetPosition) {
        const track = this.getTrack();
        const slickShown = !!track && track.getClientRects().length > 0;

        // When the user clicks a filter, first scroll back to the first page to avoid staying on a position that has been hidden
        if (resetPosition) {
            if (slickShown) this.resetCarouselPosition();
            this.resetListScroll();
        }

        // 1. Hide all plan cards that are not selected by the active filters (both desktop and mobile sets)
        this.getContainers().forEach(container => {
            const plan = container.matches(DCP18599CONSTANTS.PLAN_CARD_SELECTOR)
                ? container
                : container.querySelector(DCP18599CONSTANTS.PLAN_CARD_SELECTOR);
            this.setHidden(container, !this.shouldShowPlan(plan, activeFilters));
        });

        this.updateCounter();
        if (track) this.syncCarousel(resetPosition);
    },

    /*
     * Bring slick’s own state (currentSlide / active dot) back to the first slide.
     * Only moving the track with CSS is not enough: if slick still thinks it is on slide N,
     * the next arrow is blocked or jumps to the wrong place until prev is clicked.
     * A click can also be ignored while slick is animating, so retry until it really is at slide 0.
     */
    resetCarouselPosition: function () {
        clearTimeout(this._resetTimer);
        let tries = 0;

        const attempt = () => {
            const carousel = this.getCarousel();
            if (!carousel || this.getCurrentSlide() === 0) return true;

            let done = false;
            try {
                if (window.jQuery && window.jQuery.fn && window.jQuery.fn.slick &&
                    window.jQuery(carousel).hasClass('slick-initialized')) {
                    window.jQuery(carousel).slick('slickGoTo', 0, true);
                    done = this.getCurrentSlide() === 0;
                }
            } catch (e) { /* not jQuery slick, use the dot fallback below */ }

            if (!done) {
                // Click the first child inside the first dot (not a hard-coded <button>):
                // some sliders bind onClick on the child (e.g. react-slick’s customPaging), some on the <li>;
                // a click on the child works for both because it bubbles up to the <li>.
                const firstDotItem = carousel.querySelector('.slick-dots li:first-child');
                const target = firstDotItem && (firstDotItem.firstElementChild || firstDotItem);
                console.log('[DCP-18599] reset slick position, current slide:', this.getCurrentSlide(), '| dot target:', target);
                if (target) target.click();
            }
            return false;
        };

        const loop = () => {
            if (attempt() || ++tries >= 10) {
                setTimeout(() => this.updateArrows(), 60);
                return;
            }
            this._resetTimer = setTimeout(loop, 150);
        };
        loop();
    },

    // ==================== CAROUSEL (following the approach of the hide $40 script) ====================
    syncCarousel: function (resetPosition) {
        const track = this.getTrack();
        if (!track || !track.style.width) return;
        // When slick is hidden by media queries (mobile), the width is 0, do not process; when switching back to desktop, resize will reapply
        if (!track.getClientRects().length) return;

        const carousel = this.getCarousel();
        const slides = this.getSlides(track);
        const total = slides.length;
        const visibleSlides = slides.filter(s => !this.isHidden(s));
        const visible = visibleSlides.length;
        if (!carousel || !total || !visible) return;

        // 1. Width: if the current width is not what we set => slick has reset it, recalculate the width of a single slide
        const current = parseFloat(track.style.width);
        if (!this.slideWidth || Math.abs(current - this.appliedWidth) > 1) {
            this.slideWidth = current / total;
        }
        const width = this.slideWidth * visible;
        track.style.setProperty('width', `${width}px`, 'important');
        this.appliedWidth = width;

        // 2. Number of grid columns
        track.style.setProperty('grid-template-columns', `repeat(${visible}, 1fr)`, 'important');

        // 2.1 When a filter is selected, explicitly pin the visible slides to the first row and columns 1..N
        //     (do not rely on automatic grid layout to avoid being pushed to the second row by other placeholder elements in the track)
        const filtering = this.currentFilters.length > 0;
        slides.forEach(slide => {
            const col = visibleSlides.indexOf(slide);
            if (filtering && col > -1) {
                slide.style.setProperty('grid-row', '1', 'important');
                slide.style.setProperty('grid-column', String(col + 1), 'important');
            } else {
                slide.style.removeProperty('grid-row');
                slide.style.removeProperty('grid-column');
            }
        });

        // 2.2 By default, slick sets margin: auto on the track, which centers it when it becomes narrower; here we change it to align left
        if (filtering) {
            track.style.setProperty('margin-left', '0px', 'important');
            track.style.setProperty('margin-right', 'auto', 'important');
        } else {
            track.style.removeProperty('margin-left');
            track.style.removeProperty('margin-right');
        }

        // 3. Number of slides visible in one screen
        const list = carousel.querySelector('.slick-list');
        this.slidesToShow = list
            ? Math.max(1, Math.round(list.getBoundingClientRect().width / this.slideWidth))
            : 1;

        // 3.1 Position: if not enough to fill one screen, fix to the left; if enough, scroll back to the first page when the user clicks a filter, otherwise let slick handle it
        if (visible <= this.slidesToShow) {
            track.style.setProperty('transform', 'translate3d(0px, 0px, 0px)', 'important');
        } else if (track.style.getPropertyPriority('transform') === 'important') {
            track.style.removeProperty('transform');
            track.style.transform = 'translate3d(0px, 0px, 0px)';
        } else if (resetPosition) {
            track.style.transform = 'translate3d(0px, 0px, 0px)';
        }

        // 4. Dots: only keep (visible - slidesToShow + 1) dots, hide from the end, always keep the first one, and renumber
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

        // 5. When not enough to fill one screen, hide all arrows and dots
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
        const pos = this.getCurrentSlide();
        const prev = carousel.querySelector('.slick-prev');
        const next = carousel.querySelector('.slick-next');
        if (prev) prev.classList.toggle('slick-disabled', pos <= 0);
        if (next) next.classList.toggle('slick-disabled', pos >= max);
    },

    // ==================== COUNTER ====================
    updateCounter: function () {
        const all = this.getActiveContainers();
        const visible = all.filter(el => !this.isHidden(el)).length;

        const set = (selector, value) => {
            const el = document.querySelector(`.counter ${selector}`);
            // If the value hasn’t changed, do not write it to avoid triggering a MutationObserver loop
            if (el && el.textContent !== String(value)) el.textContent = value;
        };
        set('.visible', visible);
        set('.total', all.length);
    },

    // ==================== RE-RENDER GUARD ====================
    // After React re-renders (e.g., SPA navigation), rebuild the filter HTML and reapply if the DOM and filter state are inconsistent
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
            }, DCP18599CONSTANTS.MUTATION_DEBOUNCE);
        });

        this.observer.observe(document.body, { childList: true, subtree: true });
    },

    needsSync: function () {
        const containers = this.getContainers();
        if (!containers.length) return false;

        return containers.some(container => {
            const plan = container.matches(DCP18599CONSTANTS.PLAN_CARD_SELECTOR)
                ? container
                : container.querySelector(DCP18599CONSTANTS.PLAN_CARD_SELECTOR);
            const shouldHide = !this.shouldShowPlan(plan, this.currentFilters);
            return this.isHidden(container) !== shouldHide;
        });
    },

    // ==================== TRACKING ====================
    tracking: function (value) {
        try {
            if (typeof dataLayer !== 'undefined' && dataLayer) {
                croWD.utils.launchTracking(
                    DCP18599CONSTANTS.EXPERIMENT_ID,
                    value,
                    DCP18599CONSTANTS.EXPERIMENT_VARIANT,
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
    // Wait for the plans container and plan cards to be rendered; if slick is not ready, syncCarousel will return immediately, and the observer will handle it later
    init: function () {
        let retryCount = 0;
        const maxRetries = 20;
        const interval = setInterval(() => {
            const el = document.querySelector(DCP18599CONSTANTS.TARGET_ELEMENT);
            const card = document.querySelector(DCP18599CONSTANTS.PLAN_CARD_SELECTOR);
            // Wait for slick to be initialized if it exists; if not (e.g., on mobile), after exceeding max retries, handle as a regular list
            const ready = el && card && !!this.getTrack();
            if (ready) {
                clearInterval(interval);
                this.applyChanges();
            } else if (++retryCount > maxRetries) {
                clearInterval(interval);
                if (el && card) {
                    this.applyChanges();
                } else {
                    console.error('Could not find plans container after max retries');
                }
            }
        }, 300);
    }
};

DCP18599OBJ.init();