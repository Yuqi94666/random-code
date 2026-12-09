const DCP18599CONSTANTS = {
    EXPERIMENT_ID: 'DCP-18599', // Experiment ID
    PAGES_INCLUDE: [], // ['iphone16'] // pages to be included, if empty observe is not used
    PAGES_EXCLUDE: [], //pages to be excluded
    EXPERIMENT_VARIANT: 'control', // possible values: variant|control|personalisation
    TARGET_ELEMENT: 'body', // Target element to be modified
    PLAN_CARD_SELECTOR: '[data-testid^="plan-card-PRD_PREPAID_"]',
    ADD_TO_CART_SELECTOR: '[data-testid="select-plan-cta"]',
    TEMPLATE_HTML: ``, // HTML template to be injected
    TEMPLATE_INJECT_TYPE: 'append', // possible values: replace|before|prepend|after|append
    CUSTOM_CSS: ``,
    // CSS to be injected
    INIT_RETRY_INTERVAL: 500, // milliseconds for init retry
    INIT_MAX_RETRIES: 20, // max retries for init
    ELEMENT_EVENT_PAIRS: [
        // '.cta-upgrade:click' // Example of an element event pair, format 'selector:eventType'
    ]
};

let DCP18599OBJ = {
  applyChanges: function (el) {
      try {

        // this.buildCSS(); 
        // this.buildTemplate();
        // DCP18599OBJ.tracking('display');
        DCP18599OBJ.bindAddToCartTracking();

      } catch (error) {
          console.error('Error in applyChanges function:', error);
          DCP18599OBJ.tracking('error applyChanges');
      }
  },

  // add-to-cart click inside a plan card (delegated, survives slick/React re-renders)
  bindAddToCartTracking: function () {
      if (DCP18599OBJ._cartBound) return;
      DCP18599OBJ._cartBound = true;

      document.addEventListener('click', e => {
          if (!e.target.closest || !e.isTrusted) return;
          const cta = e.target.closest(DCP18599CONSTANTS.ADD_TO_CART_SELECTOR);
          if (!cta) return;
          const plan = cta.closest(DCP18599CONSTANTS.PLAN_CARD_SELECTOR);
          if (!plan) return;

          const planId = (plan.getAttribute('data-testid') || plan.id || '').replace('plan-card-', '');
          DCP18599OBJ.tracking(`add to cart | ${planId}`);
      }, true);
  },

  tracking: function (value) {
      try {
          if (typeof dataLayer !== 'undefined' && dataLayer) { // Check if dataLayer exists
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
  waitForElement: function () {
      try {
          let rC = 0;
          let int = setInterval(() => {

              const el = document.querySelector(DCP18599CONSTANTS.TARGET_ELEMENT);

              if (el && croWD) {
                  clearInterval(int);
                  int = null;
                  DCP18599OBJ.applyChanges(el);
              } else {
                  rC++;
                  if (rC >= DCP18599CONSTANTS.INIT_MAX_RETRIES) {
                      clearInterval(int);
                      int = null;
                      console.error('Element not found after max retries. DCP18599OBJ');
                      DCP18599OBJ.tracking('error elementsNotFound');
                  }
              }
          }, DCP18599CONSTANTS.INIT_RETRY_INTERVAL);

      } catch (error) {
          console.error('Error in waitForElement function:', error);
          DCP18599OBJ.tracking('error waitForElement');
      }
  },
  init: function () {
    DCP18599OBJ.waitForElement();
  }

};

DCP18599OBJ.init();