'use strict';
window.DCP17582DeviceCohort = 'popularDevices'; // popularDevices || appleDevices

// 1. Only this section needs to be updated in the future, phones come from api, we only need to update target phone name and href. if api fails, we need to update image, brand, recurringCharge, wasPrice
var DCP17582PhoneConfig = {
	popularDevices: [

		{
			name: 'Samsung Galaxy S26 Ultra', href: 'https://www.vodafone.com.au/mobile/mobile-phones/samsung/samsung-galaxy-s26-ultra', cta: 'Shop now',
			image: 'https://www.vodafone.com.au/images/devices/samsung/samsung-galaxy-s26-ultra/samsung-galaxy-s26-ultra-cobalt-violet-01-m.webp', brand: 'Samsung',
			recurringCharge: 27.06, wasPrice: 45.81, minCost:1376.88,
			footerImage: 'https://www.vodafone.com.au/images/icons/dollar-sign.svg',
			footerText: 'Save $700 - $900 based on your chosen plan'
		},
		{
			name: 'iPhone 18 Pro Max', href: 'https://www.vodafone.com.au/mobile/mobile-phones/apple/iphone-18-pro-max', cta: 'Shop now',
			image: 'https://www.vodafone.com.au/images/devices/apple/iphone-18-pro-max/iphone-18-pro-max-burgundy-01-m.webp', brand: 'Apple', 
			recurringCharge: 47.89, wasPrice: 0,
			footerImage: 'https://www.vodafone.com.au/images/icons/all-rewards.svg',
			footerText: 'Get 3 months of Apple One'
		},
		{
			name: 'iPhone Air', href: 'https://www.vodafone.com.au/mobile/mobile-phones/apple/iphone-air', cta: 'Shop now',
			image: 'https://www.vodafone.com.au/images/devices/apple/iphone-air/iphone-air-sky-blue-01-l.webp', brand: 'Apple',
			recurringCharge: 16.64, wasPrice: 39.56,
			footerImage: 'https://www.vodafone.com.au/images/icons/dollar-sign.svg',
			footerText: 'Save on this phone\'s RRP +1 more offer'
		},
		{
			name: 'Google Pixel 11 Pro XL', href: 'https://www.vodafone.com.au/mobile/mobile-phones/google/google-pixel-11-pro-xl', cta: 'Shop now',
			image: 'https://www.vodafone.com.au/images/merch/events/black-friday-2026/google-pixel-11-pro-xl-canyon-gwp-m.webp', brand: 'Google',
			recurringCharge: 43.72, wasPrice: 0,
			footerImage: 'https://www.vodafone.com.au/images/icons/all-rewards.svg',
			footerText: 'Bonus Google Pixel 11 256GB Obsidian + 1 more offer'
		},

	],
};

var DCP17582PlanData = {
	simonly: [
		{
			title: '',
			href: 'https://www.vodafone.com.au/mobile/sim-only-phone-plans',
			image: 'https://www.vodafone.com.au/images/merch/events/black-friday-2026/1478-bf-sim-only-s-tile.webp',
			imageAlt: 'Save $19/mth for a full year.',
			onlineExclusive: false,
			heading: 'Save $19/mth for a full year.',
			subheading: '$39/mth on our Small SIM Only or Handset plan for the first 12 months, then $58/mth & 65GB.',
			tc: 'New connections only. Ends 03/12.',
			tcTooltip: 'Reverts to standard pricing and data inclusions after first 12 months. T&C apply.',
		},
		{
			title: '',
			href: 'https://www.vodafone.com.au/mobile/sim-only-phone-plans',
			image: 'https://www.vodafone.com.au/images/merch/events/black-friday-2026/1478-bf-sim-only-m-tile.webp',
			imageAlt: 'Save $19/mth for a full year.',
			onlineExclusive: false,
			heading: 'Save $19/mth for a full year.',
			subheading: '$49/mth on our Medium SIM Only or Handset plan for the first 12 months, then $68/mth.',
			tc: 'New connections only. Ends 03/12.',
			tcTooltip: 'Reverts to standard pricing and data inclusions after first 12 months. T&C apply.',
		},
	],
	prepaid: [
		{
			title: '',
			href: 'https://www.vodafone.com.au/prepaid/plans',
			image: 'https://www.vodafone.com.au/images/merch/events/black-friday-2026/1478-bf-prepaid-35-tile.webp',
			imageAlt: 'Get our $35 Auto Recharge Only SIM for $12. Plus bonus data.',
			onlineExclusive: "Online only",
			heading: 'Get our $35 Auto Recharge Only SIM for $12. Plus bonus data.',
			subheading: "That’s 100GB on activation only. 75GB on 6 recharges. 25GB thereafter.",
			tc: 'Ends 03/12. Activate by 03/12 for Black Friday activation bonus data. ',
			tcTooltip: '100GB total data = 25GB Black Friday bonus data on activation only + 50GB bonus data on 6 recharges + 25GB base data. New connections only. T&C apply.',
		},
		{
			title: '',
			href: 'https://www.vodafone.com.au/prepaid/plans/50-plus',
			image: 'https://www.vodafone.com.au/images/merch/events/black-friday-2026/1478-bf-prepaid-50-tile.webp',
			imageAlt: '$50 Prepaid Starter Pack',
			onlineExclusive: 'Online only',
			heading: 'Get our $50 Prepaid Plus SIM for $17. Plus bonus data.',
			subheading: "That’s 160GB on activation only. 120GB on 3 recharges. 40GB thereafter.",
			tc: 'Ends 03/12. Activate by 03/12 for Black Friday activation bonus data.',
			tcTooltip: '160GB total data = 40GB Black Friday bonus data on activation only + 80GB bonus data on 3 recharges + 40GB base data. New connections only. T&C apply.',
		},
	],
	homeInternet: [
		{
			title: '',
			href: 'https://www.vodafone.com.au/home-internet/nbn',
			image: 'https://www.vodafone.com.au/images/merch/events/black-friday-2026/1478-bf-nbn-tile.webp',
			imageAlt: '500Mbps nbn® $69/mth for a year.',
			onlineExclusive: false,
			heading: 'Connect and forget for a year to save $360.',
			subheading: 'On high speed nbn<sup>®</sup> when you bundle with our mobile plan. Modem and first Mesh included over 24 months.',
			tc: 'New FTTP/HFC connections only. Savings based on Black Friday discount $20/mth off for a year (ends 03/12) + $10/mth ongoing bundle discount. ',
			tcTooltip: 'Reverts to $89/mth. 500Mbps typical evening speed (7-11pm). Speeds vary. Minimum cost $543 (1mth discounted plan fee $69 + modem $336 + mesh $138). T&C apply.',
			cta: 'Shop now'
		}
	],
};

// 2. build poplular offers template dynamically
var DCP17582Templates = {
	generateDeviceCard: function (d) {
		let minCost = d.minCost ? d.minCost : (d.recurringCharge * 48).toFixed(2);
		return `
            <a class="deviceCard itemCard" title="${d.deviceName}" href="${d.href}" aria-hidden="false">
            <div class="device-item">
                <div class="device-item-device">
                    <div class="device-item-badge">
                        <img src="https://www.vodafone.com.au/images/icons/5g.svg" />
                        <img src="https://www.vodafone.com.au/images/icons/e-sim-logo.svg" />
                    </div>
                    <img alt="${d.deviceName}" src="${d.image}" />
                    <p class="brand">${d.brand}</p>
                    <p class="device-name">${d.deviceName}</p>
                    <p class="device-prefix">Device from</p>
                    <p class="device-price"><span class="dollar">$</span>
					<span class="device-recurringCharge">${d.recurringCharge.toFixed(2)}</span>
					${d.wasPrice ? `<span class="device-was-price">$${d.wasPrice}</span>` : ''}
					<span class="mth">per month</span>
                    </p>
					${d.minCost != null ? `
					<div class="extra-save-container">
						<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 192 192" class="[&amp;_path]:fill-feedback-success">
							<rect width="192" height="192" fill="none"></rect>
							<path
								d="M95.75,16.25C51.637,16.25,15.75,52.138,15.75,96.25s35.888,80,80,80,80-35.888,80-80S139.862,16.25,95.75,16.25ZM144.448,66.097l-65.665,65.665-30.756-30.756c-1.562-1.562-1.562-4.095,0-5.656,1.562-1.562,4.095-1.562,5.657,0l25.099,25.098,60.008-60.007c1.563-1.562,4.095-1.562,5.657,0s1.562,4.095,0,5.656Z"
								fill="rgb(0, 138, 0)"></path>
						</svg>
						<span class="text-caption font-normal text-feedback-success">Save up to $900 with a Large Plan</span>
					</div>
					` : ''}
                    <p class="device-mincost">Min cost $${minCost} over 48 months. Plan cost additional.</p>
                    <div class="primaryBtn">${d.cta ? d.cta : `Shop now`}</div>
                </div>
            </div>
			<div class="device-item-footer-container ${d.footerImage && d.footerText ? '' : 'hidden'}">
				<div class="device-item-footer">
					<img src="${d.footerImage}" />
					<div class="device-item-footer-text">${d.footerText}</div>
				</div>
			</div>

        </a>
    `
	},

	generatePlanCard: function (p) {
		var exclusiveClass = p.onlineExclusive ? p.onlineExclusive : 'XonlineExclusive';
		//console.log('p.onlineExclusive :',p.onlineExclusive );

		var tooltipHtml = p.tcTooltip
			? '<tooltip copy="' + p.tcTooltip.replace(/"/g, '&quot;') + '">T&amp;C apply.</tooltip>'
			: '';
		return `
            <a class="planCard itemCard ${exclusiveClass}" title="${p.title}" href="${p.href}" aria-hidden="false">
				 ${p.onlineExclusive ? `<div class="plan-badge">${exclusiveClass}</div>` : ''}
                <div class="plan-item">
                    <img src="${p.image}" alt="${p.imageAlt || ''}" />
                    <div class="plan-text">
                        <h3 class="plan-heading">${p.heading}</h3>
                        <p class="plan-subheading">${p.subheading}</p>
                        <p class="plan-tc">${p.tc} ${tooltipHtml}</p>
                        <p class="plan-link">${p.cta ? p.cta : `Shop now`}</p>
                    </div>
                </div>
            </a>
                `
	},

	deviceSet: function (id, devices) {
		return '<div class="deviceSet" id="' + id + '">' +
			devices.map(DCP17582Templates.generateDeviceCard).join('') +
			'</div>';
	},

	phonesContent: function (phones) {
		return DCP17582Templates.deviceSet('popularDevices', phones.popularDevices);
	},

	planContent: function (plans) {
		return plans.map(DCP17582Templates.generatePlanCard).join('');
	},
};

// 3. main controller for tab
var DCP17582Fn = {
	aid: 'DCP-17582',
	config: {
		checkingKey: '',
		targetPaths: ['/', '/agents/DCP-17582/', '/cro-demo','/existing-customer'],
		DCP17582TABHTML: `
    <div id="DCP17582Wrapper">
        <h2 id="DCP17582WrapperHeading">Popular offers for you</h2>
        <div id="DCP17582Wrapper_tabs">
          <ul>
            <li data-cat="phones" tabindex="0" class="active">Phones</li>
            <li data-cat="simonly" tabindex="0">SIM only</li>
            <li data-cat="prepaid" tabindex="0">Prepaid</li>
            <li data-cat="homeInternet" tabindex="0">Home Internet</li>
          </ul>
        </div>
        <div id="DCP17582Wrapper_tabContents">
          <div class="DCP17582Wrapper_tabItem deviceCardContainer active" data-cat="phones"></div>
          <div class="DCP17582Wrapper_tabItem planCardContainer" data-cat="simonly"></div>
          <div class="DCP17582Wrapper_tabItem planCardContainer" data-cat="prepaid"></div>
          <div class="DCP17582Wrapper_tabItem planCardContainer" data-cat="homeInternet"></div>
          <div class="modal">
            <div class="tooltip">
              <div class="text"><p class="copy"></p></div>
              <div class="close-link">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" role="presentation" class="close-icon">
                  <g fill="none" fill-rule="evenodd">
                    <path d="M0 0h24v24H0z"></path>
                    <path d="M20 4L4 20M4 4l16 16" stroke="currentColor" stroke-linecap="round"></path>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
        `,
		DCP17582CSS: `/* ── Slick core ── */
      .slick-slider {
        position: relative; display: block; box-sizing: border-box;
        -webkit-user-select: none; -moz-user-select: none; -ms-user-select: none; user-select: none;
        -webkit-touch-callout: none; -khtml-user-select: none;
        -ms-touch-action: pan-y; touch-action: pan-y;
        -webkit-tap-highlight-color: transparent;
      }
      .slick-list { position: relative; display: block; overflow: hidden; margin: 0; padding: 0; height: 630px;}
      .slick-list:focus { outline: none; }
      .slick-list.dragging { cursor: pointer; cursor: hand; }
      .slick-slider .slick-track,
      .slick-slider .slick-list {
        -webkit-transform: translate3d(0,0,0); -moz-transform: translate3d(0,0,0);
        -ms-transform: translate3d(0,0,0); -o-transform: translate3d(0,0,0); transform: translate3d(0,0,0);
      }
      .slick-track { position: relative; top: 0; left: 0; display: block; margin-left: auto; margin-right: auto; }
      .slick-track:before, .slick-track:after { display: table; content: ""; }
      .slick-track:after { clear: both; }
      .slick-loading .slick-track { visibility: hidden; }
      .slick-slide { display: none; float: left; height: auto; min-height: 1px; }
      [dir="rtl"] .slick-slide { float: right; }
      .slick-slide img { display: block; }
      .slick-slide.slick-loading img { display: none; }
      .slick-slide.dragging img { pointer-events: none; }
      .slick-initialized .slick-slide { display: block; }
      .slick-loading .slick-slide { visibility: hidden; }
      .slick-vertical .slick-slide { display: block; height: auto; border: 1px solid transparent; }
      .slick-arrow.slick-hidden { display: none; }

      /* ── Slick arrows ── */
      .slick-arrow {
        z-index: 2; text-indent: -99999px; cursor: pointer;
        border: 2px solid #333; top: 126px; width: 48px; height: 48px;
        border-radius: 24px; box-shadow: 0 2px 12px 0 rgba(0,0,0,0.08);
        position: absolute; background-color: #fff !important;
      }
      .slick-arrow.slick-prev { left: -10px; }
      .slick-arrow.slick-next { right: -10px; }
      .slick-arrow.slick-prev:before {
        display: block; content: ""; width: 36px; height: 36px;
        position: absolute; left: 1px; top: 24px;
        transform: translateY(-50%) rotate(90deg);
        background-image: url("data:image/svg+xml, %3Csvg width='36' height='36' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' style='stroke-width:2px' fill-rule='evenodd'%3E%3Cpath fill='none' d='M32 0H0v32h32z' /%3E%3Cpath stroke='%23333333' stroke-linecap='round' stroke-linejoin='round' d='M4.667 11.333L16 22.667l11.333-11.334' /%3E%3C/g%3E%3C/svg%3E");
        background-repeat: no-repeat; background-position: right center; background-size: contain;
      }
      .slick-arrow.slick-next:before {
        display: block; content: ""; width: 36px; height: 36px;
        position: absolute; left: 6px; top: 20px;
        transform: translateY(-50%) rotate(270deg);
        background-image: url("data:image/svg+xml, %3Csvg width='36' height='36' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' style='stroke-width:2px' fill-rule='evenodd'%3E%3Cpath fill='none' d='M32 0H0v32h32z' /%3E%3Cpath stroke='%23333333' stroke-linecap='round' stroke-linejoin='round' d='M4.667 11.333L16 22.667l11.333-11.334' /%3E%3C/g%3E%3C/svg%3E");
        background-repeat: no-repeat; background-position: right center; background-size: contain;
      }
      .slick-arrow:hover, .slick-arrow:focus { border: 2px solid #333; background-color: #333 !important; }
      .slick-arrow:focus { border-color: #007C92; }
      .slick-arrow.slick-prev:hover:before, .slick-arrow.slick-prev:focus:before,
      .slick-arrow.slick-next:hover:before, .slick-arrow.slick-next:focus:before {
        background-image: url("data:image/svg+xml, %3Csvg width='36' height='36' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' style='stroke-width:2px' fill-rule='evenodd'%3E%3Cpath fill='none' d='M32 0H0v32h32z' /%3E%3Cpath stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round' d='M4.667 11.333L16 22.667l11.333-11.334' /%3E%3C/g%3E%3C/svg%3E");
      }
      .slick-arrow.slick-disabled { display: none !important; }

      /* ── Wrapper & heading ── */
      #DCP17582Wrapper { padding: 60px 0 0 0; background: #f4f4f4; }
      #DCP17582Wrapper h2#DCP17582WrapperHeading {
        color: #25282B; text-align: center;
        font-size: 44px; font-weight: 300; line-height: 52px;
        font-family: VodafoneLight, Arial, sans-serif; margin: 0;
      }

      /* ── Tabs ── */
      #DCP17582Wrapper_tabs ul {
        display: flex; gap: 20px; justify-content: center;
        border-bottom: 1px solid #CCC; margin: 48px 0; overflow: auto;
      }
      #DCP17582Wrapper_tabs ul li {
        list-style: none; font-size: 18px; font-weight: 400; line-height: 24px;
        padding: 16px 0; min-width: 110px; max-width: 200px; text-align: center; cursor: pointer;
      }
      #DCP17582Wrapper_tabs ul li.active { border-bottom: 2px solid red; }
      /* ── Tab contents ── */
      #DCP17582Wrapper_tabContents {
        position: relative; width: 90%; max-width: 1180px; margin: 0 auto; min-height: 620px;
      }
      .DCP17582Wrapper_tabItem { left: -99999px; position: absolute; width: 100%;}
      .DCP17582Wrapper_tabItem.active { left: 0; }
      .DCP17582Wrapper_tabItem .deviceSet { left: -99999px; position: absolute; width: 100%; }
      .DCP17582Wrapper_tabItem .deviceSet.active { left: 0; }

      /* ── Device cards ── */
      .deviceCardContainer { max-width: 1180px; margin: auto; }
      .deviceCardContainer .deviceCard { text-decoration: none; margin: 0 10px; border-radius: 6px; box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.16); background: #fff;}
      .DCP17582Wrapper_tabItem .itemCard { padding: 0; }
      .DCP17582Wrapper_tabItem .itemCard .plan-badge{ 
	  	background: #9C2AA0;border-radius: 6px 6px 6px 0;display: flex;padding: 6px 18px;justify-content: center;align-items: center;
		font-family: VodafoneRegularBold;color: #fff; line-height: 22px; width: 148px;
	  }
      .DCP17582Wrapper_tabItem .itemCard.onlineExclusive:before {
        content: 'Online exclusive'; background: ##FECB00; padding: 6px 18px;
        bottom: 6px; position: relative; color: #fff; font-size: 16px;
        line-height: 22px; border-radius: 6px 6px 6px 0;
      }
      .DCP17582Wrapper_tabItem .itemCard.XonlineExclusive:before {
        content: ' '; background: none; padding: 6px 18px; bottom: 6px;
        position: relative; color: #fff; font-size: 16px; line-height: 22px; border-radius: 6px 6px 6px 0;
      }
      .deviceCardContainer .deviceCard .device-item {
        color: rgb(51,51,51); padding: 20px 16px 26px; background-color: #fff; border-radius: 6px 6px 0 0;
        
      }
      .deviceCardContainer .deviceCard .device-item .device-item-badge img { margin: 0; width: 45px; height: 45px; display: inline-block; }
      .deviceCardContainer .deviceCard .device-item img { width: 168px; height: auto; margin: 20px auto; display: block; }
      .deviceCardContainer .deviceCard .device-item p { margin: 0; }
      .deviceCardContainer .deviceCard .device-item .brand { font-size: 14px; line-height: 18px; font-family: VodafoneRegular, Arial, sans-serif; }
      .deviceCardContainer .deviceCard .device-item .device-name { color: rgb(51,51,51); font-family: VodafoneRegularBold, Arial, sans-serif; margin-bottom: 16px; font-size: 18px; line-height: 24px; }
      .deviceCardContainer .deviceCard .device-item .device-prefix { font-size: 14px; line-height: 18px; padding-top: 10px; }
      .deviceCardContainer .deviceCard .device-item .device-price { position: relative; }
      .deviceCardContainer .deviceCard .device-item .device-price .dollar { font-family: VodafoneRegularBold, Arial, sans-serif; display: inline-block; vertical-align: top; font-size: 18px; line-height: 36px; }
      .deviceCardContainer .deviceCard .device-item .device-price .device-recurringCharge { font-family: VodafoneRegularBold, Arial, sans-serif; font-size: 40px; line-height: 48px; }
      .deviceCardContainer .deviceCard .device-item .device-price .device-was-price { font-size: 14px; line-height: 18px; padding: 3px 0 0 2px; text-decoration: line-through; position: absolute; top: 3px; }
      .deviceCardContainer .deviceCard .device-item .device-price .mth { display: inline-block; font-size: 14px; line-height: 18px; padding: 3px 0 0 2px; }
      .deviceCardContainer .deviceCard .device-item .device-mincost { margin-top: 12px; font-size: 14px; line-height: 18px; }
      .deviceCardContainer .deviceCard .device-item .primaryBtn {
        width: 100%; height: auto; margin: 30px auto 0; border-radius: 6px;
        padding: 8px 24px; line-height: 24px; font-family: VodafoneLight, Arial, sans-serif;
        font-size: 18px; text-align: center; text-decoration: none; outline: none;
        pointer-events: auto; user-select: none; white-space: nowrap; vertical-align: middle;
        box-sizing: border-box; border: 1px solid #999; background: #fff;color: #333;
      }
      .deviceCardContainer .deviceCard .device-item .primaryBtn:hover { background: rgb(244, 244, 244); border-color: rgb(0, 0, 0); }
      @keyframes SeniorEntered { 100% { background-position: left center; } }
      .deviceCardContainer .deviceCard .device-item .device-saving {
        height: 24px; width: fit-content; padding: 5px 10px; margin: 5px 0;
        background: linear-gradient(to right, rgb(156,42,160) 50%, white 50%) right center / 200% 200%;
        animation: 1s ease 0s 1 normal forwards running SeniorEntered;
        font-size: 14px; line-height: 1; text-align: center; color: #fff;
        white-space: nowrap; font-family: VodafoneRegular, Arial, sans-serif;
      }
	  .device-item-footer{ display: flex;align-items: center;flex: 0 0 auto;width: 100%; min-height: 64px;padding: 14px 16px;box-sizing: border-box; background-color: #f5f5f5;
		border-radius: 0 0 6px 6px;
	  }
	  .device-item-footer-container.hidden {visibility: hidden;}
	  .device-item-footer img{margin-right: 12px;width: 24px;height: 24px; }
	  .device-item-footer .device-item-footer-text{ margin: 0px;font-size: 14px;line-height: 18px;color: rgb(51, 51, 51);max-width: 780px; }
	
      /* ── Plan cards ── */
      .planCardContainer { max-width: 1180px; margin: auto; }
      .planCardContainer .planCard { text-decoration: none; margin: 0 10px; display: flex; flex-direction: column; gap: 8px;}
      .planCardContainer .planCard .plan-item { border-radius: 20px; box-shadow: rgba(0,0,0,0.16) 0px 2px 8px 0px; overflow: hidden; background-color:#E60000;}
      .planCardContainer .planCard .plan-item img {
        width: 100%; width: -moz-available; width: -webkit-fill-available; width: stretch;
        border-radius: 20px;
      }
      .planCardContainer .planCard .plan-item .plan-text { padding: 24px 30px; color: #fff; display: flex; flex-direction: column; position: relative; flex-grow: 1;}
      .planCardContainer .planCard .plan-item .plan-text .plan-heading { margin: 0; font-size: 28px; line-height: 34px; font-weight: 700; font-family: VodafoneRegularBold, Arial, sans-serif !important; }
      .planCardContainer .planCard .plan-item .plan-text .plan-subheading {font-size: 18px; font-weight: 400; line-height: 24px; }
      .planCardContainer .planCard .plan-item .plan-text .plan-tc { font-size: 14px; font-weight: 400; line-height: 18px; margin: 0; }
      .planCardContainer .planCard .plan-item .plan-text .plan-tc tooltip { text-decoration: underline; cursor: pointer; position: relative; z-index: 1; }
      .planCardContainer .planCard .plan-item .plan-text .plan-tc tooltip:hover { text-decoration: none; }
      .planCardContainer .planCard .plan-item .plan-text .plan-link {font-size: 18px; font-weight: 700; line-height: 24px; color: #fff; padding-right: 30px;margin-bottom: 0; position: relative; width: fit-content; }
      .planCardContainer .planCard .plan-item .plan-text .plan-link:after {
        display: block; content: ''; width: 24px; height:24px; bottom: 0; left: 80px; position: absolute; transform: rotate(270deg);
        background-image: url("data:image/svg+xml, %3Csvg width='32' height='32' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath fill='none' d='M32 0H0v32h32z' /%3E%3Cpath stroke='%23FFFFFF' style='stroke-width:2px' stroke-linecap='round' stroke-linejoin='round' d='M4.667 11.333L16 22.667l11.333-11.334' /%3E%3C/g%3E%3C/svg%3E");
        background-size: 100%; transition: all 0.2s ease-in-out;
      }
      .planCardContainer .planCard .plan-item .plan-text .plan-link:hover::after { left: 85px; }

      /* ── Modal ── */
      div.modal {
        display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        z-index: 830; background-color: rgba(0,0,0,0.5); align-items: center; justify-content: center;
      }
      div.modal .tooltip {
        position: relative; display: flex; flex-direction: column; background-color: #fff;
        width: 80%; max-height: 95%; overflow-y: auto; color: #333;
        padding: 40px 60px 48px; border-radius: 6px; margin: 0 16px; max-width: 768px;
      }
      div.modal .close-link {
        border: none; margin: 0; padding: 0; width: auto; background: rgba(0,0,0,0);
        line-height: normal; -webkit-appearance: none; -moz-appearance: none; appearance: none;
        align-self: flex-end; cursor: pointer; z-index: 10; position: fixed;
        margin-top: -30px; margin-right: -50px;
      }
      div.modal .close-link svg.close-icon { position: relative; color: #333; display: block; height: 24px; width: 24px; }
      div.modal h3 { margin-bottom: 24px; font-size: 40px; line-height: 48px; }
      div.modal p.text { font-size: 18px; line-height: 24px; }
      div.modal p.term { font-size: 12px; line-height: 16px; }

      /* ── Responsive ── */
      @media (max-width: 1280px) {
        .planCardContainer .planCard .plan-item { min-height: 550px; }
      }
      @media (max-width: 1024px) {
        .planCardContainer .planCard .plan-item { min-height: 530px; }
        
      }
      @media (max-width: 768px) {
        #DCP17582Wrapper { padding: 30px 0 0 0; }
        #DCP17582Wrapper h2#DCP17582WrapperHeading { font-size: 32px; line-height: 40px; }
        #DCP17582Wrapper_tabs ul { padding: 0; justify-content: space-evenly; margin: 24px 0; }
		#DCP17582Wrapper_tabs ul li{display: flex;width: 80px;min-width: 80px;max-width: 180px;flex-direction: column;justify-content: center;align-items: center;align-self: stretch;}
        #DCP17582Wrapper_tabContents { min-height: 550px; }
        .planCardContainer .planCard .plan-item { min-height: auto; }
        .planCardContainer .planCard .plan-item img { border-radius: 6px 6px 0 0; }
		.planCardContainer .planCard .plan-item .plan-text .plan-heading { font-size: 20px; line-height: 28px; }
		.planCardContainer .planCard .plan-item .plan-text .plan-subheading { font-size: 16px; line-height: 22px; }
        div.modal h3 { font-size: 24px; line-height: 30px; margin-bottom: 16px; }
        div.modal p.text { font-size: 16px; line-height: 22px; }
        div.modal .tooltip { width: 100%; margin: 0; border-radius: 0; padding: 24px 16px 32px; }
        div.modal .close-link { margin-top: -10px; margin-right: -10px; }
      }`
	},

	observe: function () {
		//console.log('###### DCP17582Fn observe ######');
		croWD.hotbed.listen('croPageTrack', function (observable, eventType, data) {
			//console.log('#########croPageTrack DATA####:', data);
			DCP17582Fn.init('1');
		});
		if (DCP17582Fn.config.targetPaths.includes(window.location.pathname)) {
			DCP17582Fn.init('0');
		}
	},

	init: function (s) {
		//console.log('###### DCP17582Fn init ######', s);
		if (DCP17582Fn.config.targetPaths.includes(window.location.pathname) && $('#DCP17582Wrapper').length === 0) {
			$('<style>' + DCP17582Fn.config.DCP17582CSS + '</style>').appendTo('head');
			$('vha-popular-products').before(DCP17582Fn.config.DCP17582TABHTML);

			var watch = setInterval(function () {
				if ($('#DCP17582Wrapper').length > 0 && jQuery.fn.slick) {
					clearInterval(watch);
					DCP17582Fn.fetchDevices().then(function (phones) {
						DCP17582Fn.renderContent(phones);
						$('.DCP17582Wrapper_tabItem .deviceSet').removeClass('active');
						$('.DCP17582Wrapper_tabItem #' + DCP17582DeviceCohort).addClass('active');
						DCP17582Fn.applySlick();
						DCP17582Fn.assignClicks();
					});
				}
			}, 200);

			croWD.utils.launchTracking('DCP17582:Popular Phones Expansion', 'Solution initialised');
		}
	},

	normName: function (name) {
		return String(name || '').toLowerCase().trim().replace(/\s+/g, ' ');
	},
	// ── API fetch ─────────────────────────────────
	fetchDevices: function () {
		let disableDeviceApi = true;
		if (disableDeviceApi) {
        //console.log('[DCP17582] API disabled - using config fallback');
        return Promise.resolve(
            DCP17582Fn.buildAllCohorts(null, true)
        );
    }
		//API:  https://api.vodafone.com.au/device/postpaid?serviceType=Upgrade
		return fetch('https://api.vodafone.com.au/device/postpaid?serviceType=New')
			.then(function (response) {
				if (!response.ok) throw new Error('Network error: ' + response.status);
				return response.json();
			})
			.then(function (json) {
				var apiDevices = (json.deviceListing && json.deviceListing.devices) || [];
				var apiMap = {};

				// ✅ Force fallback if shape is wrong or empty
				if (!apiDevices || apiDevices.length === 0) {
					throw new Error('Unexpected API shape or empty device list');
				}

				apiDevices.forEach(function (d) { apiMap[DCP17582Fn.normName(d.name)] = d; });
				//console.log('[DCP17582] API map:', apiMap);
				return DCP17582Fn.buildAllCohorts(apiMap, false);
			})
			.catch(function (err) {
				console.error('[DCP17582] fetchDevices failed, using fallback:', err);
				return DCP17582Fn.buildAllCohorts(null, true);
			});
	},

	buildAllCohorts: function (apiMap, useFallback) {
		//console.log("apiMap:", apiMap);
		//console.log("DCP17582PhoneConfig.popularDevices:", DCP17582PhoneConfig.popularDevices);
		return {
			popularDevices: DCP17582Fn.buildCohort(DCP17582PhoneConfig.popularDevices, apiMap, useFallback),
		};
	},

	buildCohort: function (whitelist, apiMap, useFallback) {
		return whitelist.reduce(function (acc, cfg) {

			// Global fallback (API failed completely)
			if (useFallback) {
				//console.log('[DCP17582] GLOBAL FALLBACK push:', cfg.name);
				acc.push({
					deviceName: cfg.name,
					brand: cfg.brand,
					image: cfg.image,
					recurringCharge: cfg.recurringCharge,
					wasPrice: cfg.wasPrice,
					href: cfg.href,
					cta: cfg.cta || null,
					footerImage: cfg.footerImage || null,
					footerText: cfg.footerText || null,
					minCost: cfg.minCost
				});
				return acc;
			}

			// API path
			var key = DCP17582Fn.normName(cfg.name);
			var api = apiMap && apiMap[key];

			// ✅ Per-device fallback if API is missing this specific phone
			if (!api) {
				//console.log('[DCP17582] PER-DEVICE FALLBACK (missing in API):', cfg.name, 'key=', key);
				acc.push({
					deviceName: cfg.name,
					brand: cfg.brand,
					image: cfg.image,
					recurringCharge: cfg.recurringCharge,
					wasPrice: cfg.wasPrice,
					href: cfg.href,
					cta: cfg.cta || null,
					footerImage: cfg.footerImage || null,
					footerText: cfg.footerText || null,
					minCost: cfg.minCost
				});
				return acc;
			}

			// Normal API build
			//console.log('[DCP17582] Building device from API for:', cfg);
			var recurring = api.discountedRecurringCharge || api.recurringCharge || 0;
			var was = api.discountedRecurringCharge ? api.recurringCharge : null;
			//console.log('[DCP17582] Building device from API:', api);
			var built = {
				deviceName: api.name,
				brand: api.manufacturer || '',
				image: api.imageUrl || '',
				recurringCharge: recurring,
				wasPrice: was,
				href: cfg.href,
				cta: cfg.cta || null,
				footerImage: api.promotions && api.promotions[0] ? api.promotions[0].iconUrl : null,
				footerText: api.promotions && api.promotions[0] ? api.promotions[0].title : null,
				minCost: cfg.minCost
			};

			//console.log('[DCP17582] API match OK:', cfg.name, '->', built.deviceName);
			acc.push(built);
			return acc;

		}, []);
	},

	// ── Render ────────────────────────────────────
	renderContent: function (phones) {
		$('[data-cat="phones"].deviceCardContainer').html(DCP17582Templates.phonesContent(phones));
		$('[data-cat="simonly"].planCardContainer').html(DCP17582Templates.planContent(DCP17582PlanData.simonly));
		$('[data-cat="prepaid"].planCardContainer').html(DCP17582Templates.planContent(DCP17582PlanData.prepaid));
		$('[data-cat="homeInternet"].planCardContainer').html(DCP17582Templates.planContent(DCP17582PlanData.homeInternet));
	},

	openModal: function (copyText) {
		DCP17582Fn.closeModal();
		var modal = document.querySelector('#DCP17582Wrapper .modal');
		if (modal && copyText) { modal.querySelector('.copy').innerHTML = copyText; modal.style.display = 'flex'; }
	},

	closeModal: function () {
		var modal = document.querySelector('#DCP17582Wrapper .modal');
		if (modal) { modal.querySelector('.copy').innerHTML = ''; modal.style.display = 'none'; }
	},

	// ── Events ────────────────────────────────────
	assignClicks: function () {
		$('html').on('click', '#DCP17582Wrapper_tabs ul li', function () {
			$('#DCP17582Wrapper_tabs ul li').removeClass('active');
			$('.DCP17582Wrapper_tabItem').removeClass('active');
			$(this).addClass('active');
			$('.DCP17582Wrapper_tabItem[data-cat="' + $(this).attr('data-cat') + '"]').addClass('active');
			croWD.utils.launchTracking('DCP-17582 :Popular Phones Expansion', 'Tab Click - ' + $(this).attr('data-cat'));
		});

		$('html').on('click', '.DCP17582Wrapper_tabItem a', function () {
			croWD.utils.launchTracking('DCP-17582:Popular Phones Expansion', 'Item Click - ' + $(this).attr('title'));
		});

		document.querySelectorAll('#DCP17582Wrapper_tabs ul li').forEach(function (tab) {
			tab.addEventListener('keydown', function (e) {
				if (e.key === 'Enter') { e.preventDefault(); DCP17582Fn.tabClick(tab.dataset.cat); }
			});
		});

		document.querySelectorAll('#DCP17582Wrapper tooltip').forEach(function (el) {
			el.addEventListener('click', function (e) {
				e.stopPropagation(); e.preventDefault();
				var copy = el.getAttribute('copy') || '';
				if (copy) DCP17582Fn.openModal(copy);
			});
		});

		var closeLink = document.querySelector('#DCP17582Wrapper .modal .close-link');
		if (closeLink) closeLink.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); DCP17582Fn.closeModal(); });

		var overlay = document.querySelector('#DCP17582Wrapper .modal');
		if (overlay) overlay.addEventListener('click', function (e) { if (e.target === overlay) DCP17582Fn.closeModal(); });

		document.addEventListener('keydown', function (e) { if (e.key === 'Escape') DCP17582Fn.closeModal(); });
	},

	tabClick: function (val) {
		$('#DCP17582Wrapper_tabs ul li').removeClass('active');
		$('.DCP17582Wrapper_tabItem').removeClass('active');
		$('#DCP17582Wrapper_tabs ul li[data-cat="' + val + '"]').addClass('active');
		$('.DCP17582Wrapper_tabItem[data-cat="' + val + '"]').addClass('active');
		croWD.utils.launchTracking('DCP-17582:Popular Phones Expansion', 'Tab Click - ' + val);
	},

	// ── Slick ─────────────────────────────────────
	applySlick: function () {
		//console.log('#### applySlick');
		var deviceOpts = {
			dots: false, infinite: false, speed: 300, slidesToShow: 4, adaptiveHeight: true,
			responsive: [
				{ breakpoint: 1170, settings: { slidesToShow: 3 } },
				{ breakpoint: 870, settings: { slidesToShow: 2 } },
				{ breakpoint: 550, settings: { slidesToShow: 1 } },
			],
		};
		var planOpts = {
			dots: false, infinite: false, speed: 300, slidesToShow: 2, adaptiveHeight: true,
			responsive: [{ breakpoint: 550, settings: { slidesToShow: 1 } }],
		};
		try {
			jQuery('.DCP17582Wrapper_tabItem.deviceCardContainer .deviceSet').slick(deviceOpts);
			jQuery('.DCP17582Wrapper_tabItem.planCardContainer').slick(planOpts);
		} catch (e) {
			//console.log('#### slick retry', e);
			jQuery('.DCP17582Wrapper_tabItem.deviceCardContainer .deviceSet').slick('unslick').slick(deviceOpts);
			jQuery('.DCP17582Wrapper_tabItem.planCardContainer').slick('unslick').slick(planOpts);
		}
	},
};

var crowdMaxDCP17582 = 100;
var crowdFinderDCP17582 = setInterval(function () {
	crowdMaxDCP17582--;
	try {
		if (croWD && jQuery && $('vha-popular-products').length > 0) {
			var slickScript = document.createElement('script');
			slickScript.setAttribute('src', 'https://www.vodafone.com.au/content/dam/vha/croassets/slick.min.js');
			document.body.appendChild(slickScript);
			clearInterval(crowdFinderDCP17582);
			crowdFinderDCP17582 = null;
			$('vha-popular-products').hide();
			DCP17582Fn.observe();
		}
		if (crowdMaxDCP17582 <= 0) {
			clearInterval(crowdFinderDCP17582);
			crowdFinderDCP17582 = null;
		}
	} catch (e) { }
}, 100);