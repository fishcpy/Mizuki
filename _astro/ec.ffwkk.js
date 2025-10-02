try{(()=>{function a(e){if(!e)return;let t=e.getAttribute("tabindex")!==null,r=e.scrollWidth>e.clientWidth;r&&!t?(e.setAttribute("tabindex","0"),e.setAttribute("role","region")):!r&&t&&(e.removeAttribute("tabindex"),e.removeAttribute("role"))}var u=window.requestIdleCallback||(e=>setTimeout(e,1)),s=window.cancelIdleCallback||clearTimeout;function l(e){let t=new Set,r,n;return new ResizeObserver(c=>{c.forEach(o=>t.add(o.target)),r&&clearTimeout(r),n&&s(n),r=setTimeout(()=>{n&&s(n),n=u(()=>{t.forEach(o=>e(o)),t.clear()})},250)})}function i(e,t){e.querySelectorAll?.(".expressive-code pre > code").forEach(r=>{let n=r.parentElement;n&&t.observe(n)})}var d=l(a);i(document,d);var b=new MutationObserver(e=>e.forEach(t=>t.addedNodes.forEach(r=>{i(r,d)})));b.observe(document.body,{childList:!0,subtree:!0});document.addEventListener("astro:page-load",()=>{i(document,d)});})();}catch(e){console.error("[EC] tabindex-js-module failed:",e)}
// Language badge touch functionality
			document.addEventListener('DOMContentLoaded', function() {
				function initializeLanguageBadges() {
					// 在移动端添加触摸事件支持
					if (window.matchMedia('(hover: none)').matches) {
						const frames = document.querySelectorAll('.frame:not(.has-title):not(.is-terminal):not([data-language-events-initialized])');
						frames.forEach(frame => {
							// 添加触摸开始事件
							frame.addEventListener('touchstart', function() {
								this.classList.add('touch-active');
								
								// 3秒后自动隐藏按钮（除非处于成功状态）
								setTimeout(() => {
									const copyBtn = this.querySelector('.copy-btn');
									if (copyBtn && !copyBtn.classList.contains('success')) {
										this.classList.remove('touch-active');
									}
								}, 3000);
							}, { passive: true });
							
							frame.setAttribute('data-language-events-initialized', 'true');
						});
					}
				}
				
				// Initialize on page load
				initializeLanguageBadges();
				
				// Re-initialize after page transitions
				if (window.swup) {
					window.swup.hooks.on('page:view', initializeLanguageBadges);
				}
				
				// Handle dynamic content loading
				const observer = new MutationObserver(function(mutations) {
					mutations.forEach(function(mutation) {
						if (mutation.addedNodes.length > 0) {
							initializeLanguageBadges();
						}
					});
				});
				
				observer.observe(document.body, {
					childList: true,
					subtree: true
				});
			});
// Copy button functionality
			document.addEventListener('DOMContentLoaded', function() {
				function initializeCopyButtons() {
					const copyButtons = document.querySelectorAll('.copy-btn:not([data-initialized])');
					
					copyButtons.forEach(button => {
						button.addEventListener('click', async function() {
							const codeBlock = this.closest('pre');
							if (!codeBlock) return;
							
							const code = codeBlock.querySelector('code');
							if (!code) return;
							
							try {
								await navigator.clipboard.writeText(code.textContent || '');
								
								// Show success state
								this.classList.add('success');
								
								// Reset after 2 seconds
								setTimeout(() => {
									this.classList.remove('success');
									// 在移动端，复制成功后也重置touch-active状态
									const frame = this.closest('.frame');
									if (frame && window.matchMedia('(hover: none)').matches) {
										frame.classList.remove('touch-active');
									}
								}, 2000);
								
							} catch (err) {
								console.error('Failed to copy code:', err);
							}
						});
						
						// 在移动端添加触摸事件支持
						if (window.matchMedia('(hover: none)').matches) {
							const frame = button.closest('.frame');
							if (frame) {
								// 添加触摸开始事件
								frame.addEventListener('touchstart', function() {
									this.classList.add('touch-active');
									
									// 3秒后自动隐藏按钮（除非处于成功状态）
									setTimeout(() => {
										const copyBtn = this.querySelector('.copy-btn');
										if (copyBtn && !copyBtn.classList.contains('success')) {
											this.classList.remove('touch-active');
										}
									}, 3000);
								}, { passive: true });
							}
						}
						
						button.setAttribute('data-initialized', 'true');
					});
				}
				
				// Initialize on page load
				initializeCopyButtons();
				
				// Re-initialize after page transitions
				if (window.swup) {
					window.swup.hooks.on('page:view', initializeCopyButtons);
				}
				
				// Handle dynamic content loading
				const observer = new MutationObserver(function(mutations) {
					mutations.forEach(function(mutation) {
						if (mutation.addedNodes.length > 0) {
							initializeCopyButtons();
						}
					});
				});
				
				observer.observe(document.body, {
					childList: true,
					subtree: true
				});
			});