const DCP15834CONSTANTS = {
  EXPERIMENT_ID: 'DCP15834',
  TARGET_ELEMENT: '[data-testid="plans"]',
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
                    </span>
                    <span>
                        <input id="expiry28" type="checkbox" name="deviceSelector" value="28 day expiry">
                        <label for="expiry28">28 day plan</label>
                    </span>
                    <span>
                        <input id="expiry185" type="checkbox" name="deviceSelector" value="185 day expiry">
                        <label for="expiry185">6 month plan</label>
                    </span>
                    <span>
                        <input id="expiry365" type="checkbox" name="deviceSelector" value="365 day expiry">
                        <label for="expiry365">12 month plan</label>
                    </span>
                </div>
                <div class="counter">Showing <span class="visible"></span> of <span class="total"></span> results</div>
            </div>
        </div>
    </div>
</section>`,
  CUSTOM_CSS: `.filter-section{background:rgb(244, 244, 244);} #DCP15834-Prepaid-filter{max-width:1180px;margin:0 auto;padding:20px 10px;} #DCP15834-Prepaid-filterHolder{max-width: 1180px; margin: 0px auto; padding: 20px 10px;} #DCP15834-Prepaid-filterHolder .title{padding:16px 0;font-size:18px;font-weight: 700} #DCP15834-Prepaid-filterHolder .counter{padding:20px 0 10px 0;font-size:18px;} #DCP15834-Prepaid-filterHolder span{display:inline-block;} #DCP15834-Prepaid-filterHolder span input{opacity:0;width:0;height:0;} #DCP15834-Prepaid-filterHolder span label{display:inline-flex;padding:6px 12px 6px 20px;border-radius:20px;background:#fff;cursor:pointer;margin: 4px 0;} #DCP15834-Prepaid-filterHolder span input:checked+label{background:#e60000;color:#fff;} .section-hidden{display:none !important;} .carousel-controls-hidden .slick-prev, .carousel-controls-hidden .slick-next, .carousel-controls-hidden .slick-dots, .carousel-controls-hidden .carousel-arrows, .carousel-controls-hidden .carousel-dots, .carousel-controls-hidden [class*="arrow"], .carousel-controls-hidden [class*="dot"], .carousel-controls-hidden [class*="pagination"] { display: none !important; }.visible{font-weight:bold;}`
};

const DCP15834OBJ = {
  currentFilters: [],
  slickInstance: null,

  isMobile: function () {
    return window.innerWidth < 1024;
  },

  applyChanges: function (el) {
    try {
      this.buildCSS();
      this.buildTemplate();
      this.initializeSectionToggler();
      this.initializeSlickInstance();
      this.applyFilters([]);
    } catch (error) {
      console.error('❌ Error in applyChanges:', error);
    }
  },

  buildCSS: function () {
    if (!document.getElementById(`${DCP15834CONSTANTS.EXPERIMENT_ID}-styles`)) {
      const style = document.createElement('style');
      style.id = `${DCP15834CONSTANTS.EXPERIMENT_ID}-styles`;
      style.textContent = DCP15834CONSTANTS.CUSTOM_CSS;
      document.head.appendChild(style);
    }
  },

  buildTemplate: function () {
    if (document.getElementById('dcp15834-filter-section')) return;
    let mainElement = document.querySelector(DCP15834CONSTANTS.TARGET_ELEMENT);
    if (!mainElement) {
      console.error('❌ Could not find main plan list container');
      return;
    }
    mainElement.insertAdjacentHTML('beforebegin', DCP15834CONSTANTS.TEMPLATE_HTML);
  },

  initializeSlickInstance: function () {
    const slickContainer = document.querySelector('.slick-slider');
    if (slickContainer && window.jQuery && window.jQuery(slickContainer).hasClass('slick-initialized')) {
      this.slickInstance = window.jQuery(slickContainer);
    }
  },

  initializeSectionToggler: function () {
    const checkboxes = document.querySelectorAll('input[name="deviceSelector"]');
    checkboxes.forEach(checkbox => {
      checkbox.addEventListener('change', () => {
        if (checkbox.checked){
          checkboxes.forEach(cb=>{if (cb!==checkbox) cb.checked=false;});
        }
        const activeFilters = Array.from(checkboxes)
          .filter(cb => cb.checked)
          .map(cb => cb.id);
        this.currentFilters = activeFilters;
        this.applyFilters(activeFilters);
        if (checkbox.checked) {
          const label = checkbox.value || checkbox.id;
          this.tracking(`filter_${action} | ${label}`);
        }
      });
    });
  },

  shouldShowPlan: function (plan, activeFilters) {
    const filterMapping = {
      'expiry7': [5],
      'expiry28': [75, 90, 120,165],
      'expiry185': [180],
      'expiry365': [225, 350],
      'bestValue': [85, 55, 110, 300],
      'plansOffers': 'plansOffers'
    };
    if (!plan) return false;
    if (!activeFilters || activeFilters.length === 0) return true;

    const dataEle = plan.querySelector('[data-testid="data"]');
    const badgeEle = plan.querySelector('[data-testid="plan-card-badge"]');
    let dataValue = null;
    if (dataEle) {
      const raw = dataEle.textContent.trim();
      const num = parseInt(raw);
      if (!isNaN(num)) dataValue = raw.toLowerCase().includes('gb') ? num * 1000 : num;
    }

    return activeFilters.some(filter => {
      const mapping = filterMapping[filter];
      if (filter === 'plansOffers') return !!badgeEle;
      if (Array.isArray(mapping)) return dataValue !== null && mapping.includes(dataValue);
      return false;
    });
  },

  applyFilters: function (activeFilters) {
    const planCardsContainer = this.isMobile()
      ? document.querySelectorAll('#carousel-block-view-primaryPlans > div')
      : document.querySelectorAll('.slick-slide');

    planCardsContainer.forEach(container => {
      const plan = container.querySelector('[data-testid^="plan-card-PRD_PREPAID_"]');
      const show = this.shouldShowPlan(plan, activeFilters);
      container.style.display = show ? '' : 'none';
      container.classList.toggle('section-hidden', !show);
    });

    this.updateCounter();
    this.reorderVisibleSlides();
    this.handleCarouselControls();
  },

  handleCarouselControls: function () {
    const visibleCount = this.getVisiblePlansCount();
    const threshold = 4;
    const controlSelectors = [
      '.slick-prev',
      '.slick-next',
      '.slick-dots'
    ];

    controlSelectors.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        if (visibleCount < threshold) {
          el.style.display = 'none';
          el.style.visibility = 'hidden';
        } else {
          el.style.display = '';
          el.style.visibility = '';
        }
      });
    });
  },

  getVisiblePlansCount: function () {
    let visiblePlans;
    if (this.isMobile()) {
      visiblePlans = document.querySelectorAll('#carousel-block-view-primaryPlans > div:not(.section-hidden)');
    } else {
      visiblePlans = document.querySelectorAll('.slick-slide:not(.section-hidden) [data-testid*="plan-card-PRD_PREPAID"]');
    }
    return visiblePlans.length;
  },

  reorderVisibleSlides: function () {
    const slickTrack = document.querySelector('.slick-track');
    if (!slickTrack) return;
    if (this.currentFilters.length > 0 && !this.currentFilters.includes('expiry7')) {
      slickTrack.style.transform = 'translate3d(-394px, 0px, 0px)';
    } else {
      slickTrack.style.transform = 'translate3d(0px, 0px, 0px)';
    }

  },

  updateCounter: function () {
    let visiblePlans, totalPlans;
    if (this.isMobile()) {
      visiblePlans = Array.from(document.querySelectorAll('#carousel-block-view-primaryPlans > div:not(.section-hidden)'));
      totalPlans = Array.from(document.querySelectorAll('#carousel-block-view-primaryPlans > div'));
    } else {
      visiblePlans = Array.from(document.querySelectorAll('.slick-slide:not(.section-hidden) [data-testid*="plan-card-PRD_PREPAID"]'));
      totalPlans = Array.from(document.querySelectorAll('.slick-slide [data-testid*="plan-card-PRD_PREPAID"]'));
    }
    const visibleElement = document.querySelector('.counter .visible');
    const totalElement = document.querySelector('.counter .total');
    if (visibleElement) visibleElement.textContent = visiblePlans.length;
    if (totalElement) totalElement.textContent = totalPlans.length;
  },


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

  init: function () {
    let retryCount = 0;
    const maxRetries = 20;
    const interval = setInterval(() => {
      const el = document.querySelector(DCP15834CONSTANTS.TARGET_ELEMENT);
      if (el) {
        clearInterval(interval);
        this.applyChanges(el);
      } else if (++retryCount > maxRetries) {
        clearInterval(interval);
        console.error('❌ Could not find plans container after max retries');
      }
    }, 300);
  }
};

DCP15834OBJ.init();