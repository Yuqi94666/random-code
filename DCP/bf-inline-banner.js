document.querySelectorAll("vha-inline-banner").forEach(banner => {
	const root = banner.shadowRoot;
	if (!root) return;

	const container = root.querySelector(".container");
	if (!container) return;

	// your changes
	container.style.background = "red";
});

const host = document.querySelector("vha-inline-banner");
const root = host?.shadowRoot;

if (root) {
	root.innerHTML = `
    <style>
       .${extensionId}-extension .inline-banner {
            display: flex;
            align-items: stretch;
            width: 100%;
            min-height: 140px;
            max-width: 1180px;
            margin: auto;
            padding: 0;
            overflow: hidden;
            background: #fff;
            border: 1px solid #bebebe;
            border-radius: 16px;
            box-sizing: border-box;
        }

        .${extensionId}-extension .inline-banner__image {
            display: flex;
            flex: 0 0 280px;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            background: #f3f3f3;
            border-radius: 16px 0 0 16px;
        }

        .${extensionId}-extension .inline-banner__image-cta {
            position: relative;
            display: flex;
            width: 100%;
            height: 100%;
            overflow: hidden;
        }

        .${extensionId}-extension .inline-banner__image-link {
            display: block;
            width: 100%;
            min-height: 140px;
            background-repeat: no-repeat;
            background-position: center;
            background-size: cover;
        }

        .${extensionId}-extension .inline-banner__mobile-image {
            display: none;
        }

        .${extensionId}-extension .inline-banner__container {
            display: flex;
            flex: 1 1 auto;
            align-items: center;
            width: 100%;
            padding: 32px;
            color: #333;
            box-sizing: border-box;
        }

        .${extensionId}-extension .inline-banner__content {
            display: flex;
            flex: 1 1 auto;
            flex-direction: column;
            justify-content: center;
            padding-right: 32px;
        }

        .${extensionId}-extension .inline-banner__title {
            margin-bottom: 8px;
            font-family: "VodafoneRegularBold", Arial, sans-serif;
            font-size: 28px;
            line-height: 34px;
        }

        .${extensionId}-extension .inline-banner__description {
            margin-bottom: 8px;
            font-family: "VodafoneRegular", Arial, sans-serif;
            font-size: 18px;
            font-weight: 400;
            line-height: 24px;
        }

        .${extensionId}-extension .inline-banner__terms {
            margin-bottom: 0;
            font-family: "VodafoneRegular", Arial, sans-serif;
            font-size: 12px;
            line-height: 16px;
        }

        .${extensionId}-extension .inline-banner__cta {
            display: flex;
            flex: 0 0 auto;
            align-items: center;
            justify-content: center;
        }

        .${extensionId}-extension .inline-banner__button {
            display: flex;
            height: 50px;
            padding: 15px 20px;
            justify-content: center;
            align-items: center;
            color: #fff;
            background: #e60000;
            border: none;
            border-radius: 6px;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
            font-family: "VodafoneRegular", Arial, sans-serif;
            font-size: 20px;
            font-weight: 400;
            line-height: 24px;
            text-align: center;
            text-decoration: none;
            white-space: nowrap;
            min-width: 150px;
        }

        .${extensionId}-extension .inline-banner__button:hover {
            background: #b80000;
        }

        .${extensionId}-extension .inline-banner__button:focus-visible,
        .${extensionId}-extension .inline-banner__image-link:focus-visible {
            outline: 3px solid #007c92;
            outline-offset: 3px;
        }

        @media (max-width: 768px) {
            .${extensionId}-extension {
                min-width: 235px;
                margin: auto;
                padding: 32px 16px;
            }

            .${extensionId}-extension .inline-banner {
                flex-direction: column;
                min-height: auto;
            }

            .${extensionId}-extension .inline-banner__image {
                position: relative;
                flex: 0 0 180px;
                width: 100%;
                border-radius: 16px 16px 0 0;
            }

            .${extensionId}-extension .inline-banner__image-link {
                min-height: 180px;
                background-image: none !important;
            }

            .${extensionId}-extension .inline-banner__mobile-image {
                position: absolute;
                inset: 0;
                display: block;
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            .${extensionId}-extension .inline-banner__container {
                flex-direction: column;
                align-items: stretch;
                padding: 24px 16px;
            }

            .${extensionId}-extension .inline-banner__content {
                padding-right: 0;
                text-align: center;
            }

            .${extensionId}-extension .inline-banner__title {
                margin-bottom: 8px;
                font-size: 20px;
                line-height: 28px;
            }

            .${extensionId}-extension .inline-banner__description {
                margin-bottom: 8px;
                font-size: 16px;
                line-height: 22px;
            }

            .${extensionId}-extension .inline-banner__terms {
                font-size: 12px;
                line-height: 18px;
            }

            .${extensionId}-extension .inline-banner__cta {
                width: 100%;
                padding-top: 16px;
            }

            .${extensionId}-extension .inline-banner__button {
                width: 100%;
                padding: 15px 18px;
                font-size: 18px;
                box-sizing: border-box;
            }
        }
    </style>

    <div class="inline-banner">
	<div class="inline-banner__image">
		<div class="inline-banner__image-cta">
			<a class="inline-banner__image-link"
				href="https://www.vodafone.com.au/deals"
				aria-label="Looking for a deal on Black Friday?"
				style="background-image: url('https://www.vodafone.com.au/images/merch/events/black-friday-2026/1478-bf-generic-inline-desktop.webp')"></a>
			<img class="inline-banner__mobile-image"
				src="https://www.vodafone.com.au/images/merch/events/black-friday-2026/1478-bf-generic-inline-mobile.webp"
				alt="Looking for a deal on Black Friday?">
		</div>
	</div>

	<div class="inline-banner__container">
		<div class="inline-banner__content">
			<div class="inline-banner__title">
				Black Friday deals. Now we’re talking.
			</div>

			<div class="inline-banner__description">
				Explore our offers on mobile plans, devices, internet and accessories.
			</div>

			<div class="inline-banner__terms">

			</div>
		</div>

		<div class="inline-banner__cta">
			<a class="inline-banner__button"
				href="https://www.vodafone.com.au/deals" aria-label="Shop all deals">
				Shop all deals
			</a>
		</div>
	</div>
</div>
  `;
}