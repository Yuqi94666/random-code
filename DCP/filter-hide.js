(() => {
	const TARGET_ID =
		'plan-card-PRD_PREPAID_$40PREPAID_PLUS2_STARTER_PACK';

	const MAX_ATTEMPTS = 60;
	const CHECK_INTERVAL = 250;

	let attempts = 0;
	let processing = false;

	const run = () => {
		if (processing) return;

		const card = document.getElementById(TARGET_ID);

		if (!card) {
			return;
		}

		const slide = card.closest('.slick-slide');
		const track = card.closest('.slick-track');

		if (!slide || !track) {
			return;
		}

		const carousel =
			track.closest('.slick-slider') ||
			track.parentElement.parentElement;

		if (!carousel) {
			return;
		}

		const slides = [
			...track.querySelectorAll(
				'.slick-slide:not(.slick-cloned)'
			)
		];

		const dots = [
			...carousel.querySelectorAll('.slick-dots li')
		];

		/*
		 * IMPORTANT:
		 * Don't modify it until the carousel is actually ready.
		 */
		const trackWidth = track.getBoundingClientRect().width;

		if (
			slides.length < 2 ||
			trackWidth <= 0 ||
			!track.style.width
		) {
			return;
		}

		processing = true;

		console.log('[CRO] Carousel ready');
		console.log('[CRO] slides before:', slides.length);
		console.log('[CRO] dots before:', dots.length);
		console.log('[CRO] width before:', track.style.width);

		/*
		 * -----------------------------------------
		 * 1. Save original dimensions
		 * -----------------------------------------
		 */

		const oldCount = slides.length;

		const currentWidth =
			parseFloat(track.style.width) ||
			parseFloat(
				getComputedStyle(track).width
			);

		/*
		 * -----------------------------------------
		 * 2. Remove target slide
		 * -----------------------------------------
		 */

		slide.remove();

		const remainingSlides = [
			...track.querySelectorAll(
				'.slick-slide:not(.slick-cloned)'
			)
		];

		const newCount = remainingSlides.length;

		/*
		 * -----------------------------------------
		 * 3. Re-index slides
		 * -----------------------------------------
		 */

		remainingSlides.forEach((item, index) => {
			item.setAttribute(
				'data-slick-index',
				index
			);
		});

		/*
		 * -----------------------------------------
		 * 4. Fix grid
		 * -----------------------------------------
		 */

		track.style.setProperty(
			'grid-template-columns',
			`repeat(${newCount}, 1fr)`,
			'important'
		);

		/*
		 * -----------------------------------------
		 * 5. Fix width
		 *
		 * Example:
		 * 3264 / 8 = 408
		 * 408 * 7 = 2856
		 * -----------------------------------------
		 */

		if (currentWidth > 0 && oldCount > 0) {
			const slideWidth =
				currentWidth / oldCount;

			const newWidth =
				slideWidth * newCount;

			track.style.setProperty(
				'width',
				`${newWidth}px`,
				'important'
			);

			console.log(
				'[CRO] width after:',
				newWidth
			);
		}

		/*
		 * -----------------------------------------
		 * 6. Remove LAST dot
		 *
		 * Do NOT remove dot 0.
		 * -----------------------------------------
		 */

		let currentDots = [
			...carousel.querySelectorAll(
				'.slick-dots li'
			)
		];

		while (currentDots.length > newCount) {
			currentDots[
				currentDots.length - 1
			].remove();

			currentDots = [
				...carousel.querySelectorAll(
					'.slick-dots li'
				)
			];
		}

		/*
		 * -----------------------------------------
		 * 7. Re-index dots
		 * -----------------------------------------
		 */

		currentDots.forEach((dot, index) => {
			dot.setAttribute(
				'data-index',
				index
			);

			const button =
				dot.querySelector('button');

			if (button) {
				button.setAttribute(
					'data-index',
					index
				);

				button.setAttribute(
					'aria-label',
					`${index + 1} of ${newCount}`
				);
			}
		});

		console.log(
			'[CRO] slides after:',
			remainingSlides.length
		);

		console.log(
			'[CRO] dots after:',
			currentDots.length
		);

		/*
		 * -----------------------------------------
		 * 8. Release lock
		 * -----------------------------------------
		 */

		setTimeout(() => {
			processing = false;
		}, 100);
	};

	/*
	 * ==========================================
	 * INITIAL LOAD
	 *
	 * This is intentionally polling.
	 *
	 * Optimizely may execute before:
	 *
	 * React render
	 *      ↓
	 * cards render
	 *      ↓
	 * Slick initialises
	 *      ↓
	 * Slick calculates width/dots
	 *      ↓
	 * OUR CODE
	 *
	 * 60 × 250ms = up to 15 seconds
	 * ==========================================
	 */

	const waitForCarousel = setInterval(() => {
		attempts++;

		const card =
			document.getElementById(TARGET_ID);

		if (card) {
			const track =
				card.closest('.slick-track');

			if (
				track &&
				track.style.width &&
				track.getBoundingClientRect().width > 0
			) {
				clearInterval(waitForCarousel);

				/*
				 * Give the carousel one more render cycle.
				 */
				setTimeout(() => {
					requestAnimationFrame(() => {
						requestAnimationFrame(() => {
							run();
						});
					});
				}, 300);

				return;
			}
		}

		if (attempts >= MAX_ATTEMPTS) {
			clearInterval(waitForCarousel);

			console.log(
				'[CRO] Carousel not found after 15 seconds'
			);
		}
	}, CHECK_INTERVAL);

	/*
	 * ==========================================
	 * SPA / RESPONSIVE RE-RENDER
	 * ==========================================
	 */

	let mutationTimer;

	const observer =
		new MutationObserver(() => {

			clearTimeout(mutationTimer);

			mutationTimer = setTimeout(() => {
				/*
				 * Only run if the target appeared again.
				 *
				 * This means React/carousel rebuilt
				 * the original 8-slide DOM.
				 */
				if (
					document.getElementById(TARGET_ID)
				) {
					run();
				}
			}, 500);
		});

	observer.observe(document.body, {
		childList: true,
		subtree: true
	});

})();