window.__ModuleLoader__.load({
	id: "@dsh-plugin/dsh-subagent-intro",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		// \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		react = __toESM(react, 1);
		let react_dom = require("react-dom");
		let react_dom_client = require("react-dom/client");
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/schema.js
		var ConfigError = class extends Error {
			code;
			fields;
			constructor(code, message, fields = {}) {
				super(message);
				this.code = code;
				this.fields = fields;
				this.name = "ConfigError";
			}
		};
		function defaultConfigRoutePrefix(id) {
			if (!/^[a-z0-9][a-z0-9._-]{0,99}$/i.test(id)) throw new ConfigError("invalid-template", `Invalid config route id: ${id}`);
			return `/api/dsh-config/${encodeURIComponent(id)}`;
		}
		const unsafe = /* @__PURE__ */ new Set([
			"__proto__",
			"prototype",
			"constructor"
		]);
		function checkJSON(value, depth = 0) {
			if (depth > 40) throw new ConfigError("invalid", "Configuration is too deeply nested");
			if (value === null || ["string", "boolean"].includes(typeof value)) return;
			if (typeof value === "number" && Number.isFinite(value)) return;
			if (typeof value !== "object" || !value) throw new ConfigError("invalid", "Configuration must contain JSON values only");
			if (!Array.isArray(value) && Object.getPrototypeOf(value) !== Object.prototype && Object.getPrototypeOf(value) !== null) throw new ConfigError("invalid", "Configuration must contain plain objects");
			for (const [key, entry] of Object.entries(value)) {
				if (unsafe.has(key)) throw new ConfigError("invalid", `Unsafe configuration key: ${key}`);
				checkJSON(entry, depth + 1);
			}
		}
		function findConfigField(fields, path) {
			for (const field of fields) if (field.type === "group") {
				const found = findConfigField(field.fields, path);
				if (found) return found;
			} else if (field.key === path[0]) return path.length === 1 ? field : field.type === "object" ? findConfigField(field.fields, path.slice(1)) : field.type === "array" && /^(0|[1-9][0-9]*)$/.test(path[1]) ? findConfigField([{
				...field.item,
				key: path[1]
			}], path.slice(1)) : void 0;
		}
		function configAt(value, path) {
			return path.reduce((current, key) => current != null && Object.hasOwn(Object(current), key) ? current[key] : void 0, value);
		}
		function configOptions(field, saved, results = {}) {
			const source = field.optionsFrom;
			if (!source) return field.options ?? [];
			const items = "config" in source ? configAt(saved, source.config) : configAt(results[source.operation]?.value, source.path ?? []);
			if (!Array.isArray(items)) return [];
			return items.map((item) => ({
				label: configAt(item, source.label ?? []),
				value: configAt(item, source.value ?? [])
			})).filter((option) => typeof option.label === "string" && (typeof option.value === "string" || typeof option.value === "number"));
		}
		function operationFields(fields, input) {
			if (!input) return fields;
			return fields.flatMap((field) => field.type === "group" ? [{
				...field,
				fields: operationFields(field.fields, input)
			}] : input.includes(field.key) ? [field] : []);
		}
		function fieldDefault(field) {
			if (field.default !== void 0) return structuredClone(field.default);
			if (field.type === "model") return null;
			if (field.type === "object") return defaultsFor(field.fields);
			if (field.type === "array" || field.type === "multiselect") return [];
			if (field.type === "boolean") return false;
			if (field.type === "number") return field.min ?? 0;
			if (field.type === "select") return field.options?.[0]?.value ?? "";
			return "";
		}
		function defaultsFor(fields) {
			return mapValues(fields, {}, (_field, value) => value);
		}
		/** Walks schema-owned values; groups never create an extra data level. */
		function mapValues(fields, input, map, path = []) {
			const result = {};
			const visit = (field, value, at) => {
				if (field.type === "object" && value && typeof value === "object" && !Array.isArray(value)) return map(field, mapValues(field.fields, value, map, at), at);
				if (field.type === "array" && Array.isArray(value)) return map(field, value.map((item, index) => visit(field.item, item, [...at, String(index)])), at);
				return map(field, value, at);
			};
			for (const field of fields) if (field.type === "group") Object.assign(result, mapValues(field.fields, input, map, path));
			else {
				const inherited = field.defaultFrom === void 0 ? void 0 : input[field.defaultFrom];
				const stored = input[field.key];
				const value = stored !== void 0 ? stored : typeof inherited === "boolean" ? inherited : fieldDefault(field);
				result[field.key] = visit(field, value, [...path, field.key]);
			}
			return result;
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/lifecycle.js
		/** Tracks cleanup callbacks and disposes them in reverse registration order. */
		var ResourceScope = class {
			closed = false;
			resources = /* @__PURE__ */ new Set();
			get disposed() {
				return this.closed;
			}
			add(dispose) {
				let active = true;
				const release = () => {
					if (!active) return;
					active = false;
					this.resources.delete(release);
					dispose();
				};
				if (this.closed) release();
				else this.resources.add(release);
				return release;
			}
			dispose = () => {
				if (this.closed) return;
				this.closed = true;
				const errors = [];
				for (const release of [...this.resources].reverse()) try {
					release();
				} catch (error) {
					errors.push(error);
				}
				if (errors.length) throw new AggregateError(errors, "Resource cleanup failed");
			};
		};
		function ownedScope(owner) {
			const scope = new ResourceScope();
			owner?.effect?.(() => scope.dispose);
			return scope;
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/client/api-client.js
		function createConfigClient(fetchImpl, createEvents, prefix = "/api/dsh-config") {
			const normalized = prefix.length > 1 && prefix.endsWith("/") ? prefix.slice(0, -1) : prefix;
			const listeners = /* @__PURE__ */ new Set();
			const calls = /* @__PURE__ */ new Set();
			let disposed = false;
			let stream;
			const notify = () => {
				for (const listener of listeners) listener();
			};
			const request = async (suffix, body, signal) => {
				if (disposed) throw new ConfigError("disposed", "Config client disposed");
				const response = await fetchImpl(normalized + suffix, body === void 0 ? { cache: "no-store" } : {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: JSON.stringify(body),
					...signal ? { signal } : {}
				});
				let result;
				try {
					result = await response.json();
				} catch {
					throw new ConfigError("http", response.status === 401 ? "身份验证已失效，请重新加载页面" : `配置请求失败（HTTP ${response.status ?? "unknown"}）`);
				}
				if (!result.ok) throw new ConfigError(result.code, result.message ?? "Configuration request failed", result.fields);
				return result.value;
			};
			return {
				list: () => request(""),
				read: (id) => request("/" + encodeURIComponent(id)),
				update: (id, value, expectedRevision, signal) => request("/" + encodeURIComponent(id), {
					value,
					expectedRevision
				}, signal),
				reset: (id, expectedRevision) => request("/" + encodeURIComponent(id) + "/reset", { expectedRevision }),
				async invoke(id, operation, body, signal) {
					const controller = new AbortController();
					const abort = () => controller.abort();
					if (signal?.aborted) abort();
					else signal?.addEventListener("abort", abort, { once: true });
					calls.add(controller);
					try {
						return await request("/" + encodeURIComponent(id) + "/operations/" + encodeURIComponent(operation), body, controller.signal);
					} finally {
						calls.delete(controller);
						signal?.removeEventListener("abort", abort);
					}
				},
				subscribe(listener) {
					listeners.add(listener);
					if (!stream && createEvents) {
						stream = createEvents(normalized + "/events");
						stream.addEventListener("change", notify);
						stream.addEventListener("open", notify);
					}
					return () => {
						listeners.delete(listener);
						if (!listeners.size) {
							stream?.close();
							stream = void 0;
						}
					};
				},
				dispose() {
					disposed = true;
					for (const call of calls) call.abort();
					calls.clear();
					stream?.close();
					stream = void 0;
					listeners.clear();
				}
			};
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/client/list.js
		/** Lazily subscribes to the config endpoint only while a page component is mounted. */
		var ConfigList = class {
			client;
			snapshot = {
				status: "loading",
				views: []
			};
			listeners = /* @__PURE__ */ new Set();
			release;
			generation = 0;
			lifetime = 0;
			pending;
			constructor(client) {
				this.client = client;
			}
			getSnapshot = () => this.snapshot;
			subscribe = (listener) => {
				this.listeners.add(listener);
				if (this.listeners.size === 1) {
					this.release = this.client.subscribe(this.refresh);
					this.refresh();
				}
				return () => {
					this.listeners.delete(listener);
					if (!this.listeners.size) {
						this.release?.();
						this.release = void 0;
						this.lifetime++;
						this.pending = void 0;
					}
				};
			};
			refresh = () => {
				if (!this.listeners.size) return;
				this.generation++;
				if (this.pending) return;
				const lifetime = this.lifetime;
				let settled = this.generation;
				const pending = Promise.resolve().then(async () => {
					while (this.listeners.size && lifetime === this.lifetime) {
						const generation = this.generation;
						try {
							const views = await this.client.list();
							if (lifetime !== this.lifetime) return;
							if (generation !== this.generation) continue;
							this.publish({
								status: "ready",
								views
							});
						} catch (cause) {
							if (lifetime !== this.lifetime) return;
							if (generation !== this.generation) continue;
							this.publish({
								status: "error",
								views: this.snapshot.views,
								error: cause instanceof Error ? cause.message : String(cause)
							});
						}
						settled = generation;
						if (generation === this.generation) return;
					}
				}).finally(() => {
					if (this.pending === pending) {
						this.pending = void 0;
						if (settled !== this.generation && lifetime === this.lifetime) this.refresh();
					}
				});
				this.pending = pending;
				this.publish({
					status: "loading",
					views: this.snapshot.views
				});
			};
			publish(snapshot) {
				this.snapshot = snapshot;
				for (const listener of this.listeners) try {
					listener();
				} catch (cause) {
					console.error("[dsh-config-api] config list subscriber failed", cause);
				}
			}
		};
		const lists = /* @__PURE__ */ new WeakMap();
		function configListFor(client) {
			let list = lists.get(client);
			if (!list) {
				list = new ConfigList(client);
				lists.set(client, list);
			}
			return list;
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/client/model-source.js
		function validateModelList(value) {
			if (!value || !Array.isArray(value.groups) || !Array.isArray(value.failures) || value.groups.some((group) => !group || typeof group.id !== "string" || !group.id.trim() || typeof group.name !== "string" || !Array.isArray(group.models) || group.models.some((model) => !model || typeof model.id !== "string" || !model.id.trim() || typeof model.name !== "string" || model.reasoning !== void 0 && (!model.reasoning || !Array.isArray(model.reasoning.efforts) || model.reasoning.efforts.some((effort) => !effort || typeof effort.id !== "string" || !effort.id.trim() || typeof effort.name !== "string") || model.reasoning.defaultEffort !== void 0 && typeof model.reasoning.defaultEffort !== "string"))) || value.failures.some((failure) => !failure || typeof failure.id !== "string" || typeof failure.name !== "string" || typeof failure.message !== "string")) throw new ConfigError("invalid-result", "模型目录格式无效，请检查宿主版本");
			return value;
		}
		function readRemoteModels(source) {
			const direct = source?.get?.("remote.models");
			if (direct) return direct;
			return (source?.get?.("remote"))?.models;
		}
		/** 通过 DSH `remote.models.catalog`（或旧版 `connection.api.llm.models`）读取模型目录，随 Cordis 注入和卸载更新。 */
		function createConfigModelSource(ctx) {
			let remoteModels;
			let remoteGeneration = 0;
			let connection;
			let connectionGeneration = 0;
			const mountRemoteModels = (scope) => {
				const current = readRemoteModels(scope);
				const mounted = ++remoteGeneration;
				remoteModels = current;
				scope.effect?.(() => () => {
					if (remoteGeneration === mounted) {
						remoteModels = void 0;
						remoteGeneration++;
					}
				});
			};
			const mountConnection = (scope) => {
				const current = scope.get?.("connection");
				const mounted = ++connectionGeneration;
				connection = current;
				scope.effect?.(() => () => {
					if (connectionGeneration === mounted) {
						connection = void 0;
						connectionGeneration++;
					}
				});
			};
			if (ctx.inject) {
				ctx.inject(["remote.models"], mountRemoteModels);
				ctx.inject(["connection"], mountConnection);
			} else {
				mountRemoteModels(ctx);
				mountConnection(ctx);
			}
			return async (signal) => {
				signal.throwIfAborted();
				const activeRemote = remoteModels ?? readRemoteModels(ctx);
				if (typeof activeRemote?.catalog === "function") {
					const started = remoteGeneration;
					const response = await activeRemote.catalog();
					signal.throwIfAborted();
					if (remoteGeneration !== started) throw new ConfigError("unavailable", "模型连接已变化，请刷新模型列表");
					if (!response.ok) throw new ConfigError(response.error.code, response.error.message);
					return validateModelList(response.value);
				}
				const llm = connection?.api?.llm;
				if (!llm) throw new ConfigError("unavailable", "模型目录尚未连接，请稍后重试");
				const started = connectionGeneration;
				const response = await llm.models({});
				signal.throwIfAborted();
				if (connectionGeneration !== started) throw new ConfigError("unavailable", "模型连接已变化，请刷新模型列表");
				if (!response.result.ok) throw new ConfigError(response.result.error.code, response.result.error.message);
				return validateModelList(response.result.value);
			};
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/client/scrollbar.js
		const CSS$2 = `
.dshc-scrollbar{position:relative;display:flex;min-height:0;min-width:0;overflow:hidden}
.dshc-scrollbar-viewport{flex:1;min-height:0;min-width:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;padding-right:12px}
.dshc-scrollbar-viewport::-webkit-scrollbar{display:none}
.dshc-scrollbar-content{min-width:0;display:flow-root}
.dshc-scrollbar-thumb{position:absolute;right:0;width:6px;border-radius:4px;background:var(--dsw-alias-border-l2,#8888);touch-action:none;user-select:none;cursor:default}
.dshc-scrollbar-thumb:hover,.dshc-scrollbar-thumb:active{background:var(--dsw-alias-label-secondary,#888)}
.dshc-scrollbar-thumb:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary,Highlight));outline-offset:1px}
`;
		function Scrollbar({ children, className = "", ...props }) {
			const viewport = react.useRef(null);
			const content = react.useRef(null);
			const drag = react.useRef(void 0);
			const id = react.useId();
			const [size, setSize] = react.useState({
				height: 0,
				total: 0,
				top: 0
			});
			const measure = react.useCallback(() => {
				const element = viewport.current;
				if (!element) return;
				const next = {
					height: element.clientHeight,
					total: element.scrollHeight,
					top: element.scrollTop
				};
				setSize((previous) => previous.height === next.height && previous.total === next.total && previous.top === next.top ? previous : next);
			}, []);
			react.useLayoutEffect(() => {
				measure();
				if (typeof ResizeObserver === "undefined") return;
				const observer = new ResizeObserver(measure);
				if (viewport.current) observer.observe(viewport.current);
				if (content.current) observer.observe(content.current);
				return () => observer.disconnect();
			}, [measure]);
			react.useLayoutEffect(measure, [children, measure]);
			const range = Math.max(0, size.total - size.height);
			const thumb = Math.min(size.height, Math.max(24, size.height * size.height / (size.total || 1)));
			const travel = size.height - thumb;
			const scroll = (top) => {
				if (!viewport.current) return;
				viewport.current.scrollTop = Math.max(0, Math.min(range, top));
				measure();
			};
			return (0, react_jsx_runtime.jsxs)("div", {
				...props,
				className: `dshc-scrollbar ${className}`.trim(),
				children: [
					(0, react_jsx_runtime.jsx)("style", { children: CSS$2 }),
					(0, react_jsx_runtime.jsx)("div", {
						className: "dshc-scrollbar-viewport",
						id,
						ref: viewport,
						onScroll: measure,
						tabIndex: 0,
						children: (0, react_jsx_runtime.jsx)("div", {
							className: "dshc-scrollbar-content",
							ref: content,
							children
						})
					}),
					range > 0 && size.height > 0 && (0, react_jsx_runtime.jsx)("div", {
						className: "dshc-scrollbar-thumb",
						role: "scrollbar",
						tabIndex: 0,
						"aria-label": props["aria-label"] ?? "滚动内容",
						"aria-orientation": "vertical",
						"aria-controls": id,
						"aria-valuemin": 0,
						"aria-valuemax": range,
						"aria-valuenow": Math.round(size.top),
						style: {
							height: thumb,
							top: Math.max(0, Math.min(travel, size.top / range * travel))
						},
						onPointerDown: (event) => {
							if (event.button !== 0) return;
							event.preventDefault();
							event.currentTarget.focus();
							drag.current = {
								y: event.clientY,
								scroll: size.top
							};
							event.currentTarget.setPointerCapture?.(event.pointerId);
						},
						onPointerMove: (event) => {
							if (drag.current && travel > 0) scroll(drag.current.scroll + (event.clientY - drag.current.y) * range / travel);
						},
						onPointerUp: (event) => {
							drag.current = void 0;
							if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture?.(event.pointerId);
						},
						onPointerCancel: () => {
							drag.current = void 0;
						},
						onLostPointerCapture: () => {
							drag.current = void 0;
						},
						onKeyDown: (event) => {
							const steps = {
								ArrowDown: 40,
								ArrowUp: -40,
								PageDown: size.height,
								PageUp: -size.height,
								Home: -size.total,
								End: size.total
							};
							if (event.key in steps) {
								event.preventDefault();
								scroll(size.top + steps[event.key]);
							}
						}
					})
				]
			});
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/client/toast.js
		const TOAST_CSS = `
.dshc-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2000;display:inline-flex;align-items:center;gap:8px;max-width:min(92vw,480px);padding:8px 14px;border-radius:10px;border:1px solid var(--dsw-alias-border-l2,#8885);background:var(--dsw-alias-bg-layer-2,Canvas);color:var(--dsw-alias-label-primary,CanvasText);box-shadow:var(--dsw-elevation-panel,0 8px 24px #0003);font:13px/1.4 system-ui}
`;
		function ConfigToast({ text, success, onDone }) {
			const latest = react.useRef(onDone);
			latest.current = onDone;
			react.useEffect(() => {
				const timer = setTimeout(() => latest.current(), 2400);
				return () => clearTimeout(timer);
			}, []);
			const node = (0, react_jsx_runtime.jsxs)("div", {
				className: "dshc-toast",
				role: "status",
				"aria-live": "polite",
				children: [
					(0, react_jsx_runtime.jsx)("style", { children: TOAST_CSS }),
					(0, react_jsx_runtime.jsxs)("svg", {
						width: "16",
						height: "16",
						viewBox: "0 0 16 16",
						fill: "none",
						"aria-hidden": "true",
						style: {
							flex: "none",
							color: success ? "var(--dsw-alias-state-success-primary,#2e7d32)" : "var(--dsw-alias-state-error-primary,#d33)"
						},
						children: [(0, react_jsx_runtime.jsx)("circle", {
							cx: "8",
							cy: "8",
							r: "6",
							stroke: "currentColor",
							strokeWidth: "1.5"
						}), (0, react_jsx_runtime.jsx)("path", {
							d: success ? "m5 8 2 2 4-4" : "M8 4.5v4M8 11h.01",
							stroke: "currentColor",
							strokeWidth: "1.5",
							strokeLinecap: "round",
							strokeLinejoin: "round"
						})]
					}),
					(0, react_jsx_runtime.jsx)("span", { children: text })
				]
			});
			if (typeof document === "undefined" || !document.body) return node;
			return (0, react_dom.createPortal)(node, document.body);
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/client/markdown.js
		function isSafeHttpUrl(raw) {
			try {
				const parsed = new URL(raw);
				return parsed.protocol === "http:" || parsed.protocol === "https:";
			} catch {
				return false;
			}
		}
		function renderInline(text, keyPrefix) {
			const nodes = [];
			const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
			let last = 0;
			let index = 0;
			for (const match of text.matchAll(pattern)) {
				const pos = match.index ?? 0;
				if (pos > last) nodes.push(text.slice(last, pos));
				const token = match[0];
				const key = `${keyPrefix}-${index++}`;
				if (token.startsWith("`") && token.endsWith("`")) nodes.push((0, react_jsx_runtime.jsx)("code", { children: token.slice(1, -1) }, key));
				else if (token.startsWith("**") && token.endsWith("**")) nodes.push((0, react_jsx_runtime.jsx)("strong", { children: renderInline(token.slice(2, -2), key) }, key));
				else if (token.startsWith("*") && token.endsWith("*")) nodes.push((0, react_jsx_runtime.jsx)("em", { children: renderInline(token.slice(1, -1), key) }, key));
				else if (token.startsWith("[")) {
					const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
					if (linkMatch && isSafeHttpUrl(linkMatch[2].trim())) nodes.push((0, react_jsx_runtime.jsx)("a", {
						href: linkMatch[2].trim(),
						target: "_blank",
						rel: "noopener noreferrer",
						children: linkMatch[1]
					}, key));
					else nodes.push(token);
				} else nodes.push(token);
				last = pos + token.length;
			}
			if (last < text.length) nodes.push(text.slice(last));
			return nodes;
		}
		/** Zero-dependency XSS-safe Markdown renderer for OperationPanel result displays. */
		function MarkdownView({ text }) {
			const lines = text.replace(/\r\n?/g, "\n").split("\n");
			const blocks = [];
			let i = 0;
			while (i < lines.length) {
				const line = lines[i];
				if (!line.trim()) {
					i++;
					continue;
				}
				if (line.trimStart().startsWith("```")) {
					const codeLines = [];
					i++;
					while (i < lines.length && !lines[i].trimStart().startsWith("```")) {
						codeLines.push(lines[i]);
						i++;
					}
					if (i < lines.length) i++;
					blocks.push((0, react_jsx_runtime.jsx)("pre", { children: (0, react_jsx_runtime.jsx)("code", { children: codeLines.join("\n") }) }, blocks.length));
					continue;
				}
				const heading = /^(#{1,4})\s+(.+)$/.exec(line);
				if (heading) {
					const level = heading[1].length;
					const content = renderInline(heading[2], `h-${blocks.length}`);
					if (level === 1) blocks.push((0, react_jsx_runtime.jsx)("h1", { children: content }, blocks.length));
					else if (level === 2) blocks.push((0, react_jsx_runtime.jsx)("h2", { children: content }, blocks.length));
					else if (level === 3) blocks.push((0, react_jsx_runtime.jsx)("h3", { children: content }, blocks.length));
					else blocks.push((0, react_jsx_runtime.jsx)("h4", { children: content }, blocks.length));
					i++;
					continue;
				}
				if (/^\s*[-*+]\s+/.test(line)) {
					const items = [];
					while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
						const itemText = lines[i].replace(/^\s*[-*+]\s+/, "");
						items.push((0, react_jsx_runtime.jsx)("li", { children: renderInline(itemText, `ul-${blocks.length}-${items.length}`) }, items.length));
						i++;
					}
					blocks.push((0, react_jsx_runtime.jsx)("ul", { children: items }, blocks.length));
					continue;
				}
				if (/^\s*\d+\.\s+/.test(line)) {
					const items = [];
					while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
						const itemText = lines[i].replace(/^\s*\d+\.\s+/, "");
						items.push((0, react_jsx_runtime.jsx)("li", { children: renderInline(itemText, `ol-${blocks.length}-${items.length}`) }, items.length));
						i++;
					}
					blocks.push((0, react_jsx_runtime.jsx)("ol", { children: items }, blocks.length));
					continue;
				}
				const paraLines = [];
				while (i < lines.length && lines[i].trim() && !lines[i].trimStart().startsWith("```") && !/^(#{1,4})\s+/.test(lines[i]) && !/^\s*[-*+]\s+/.test(lines[i]) && !/^\s*\d+\.\s+/.test(lines[i])) {
					paraLines.push(lines[i]);
					i++;
				}
				blocks.push((0, react_jsx_runtime.jsx)("p", { children: renderInline(paraLines.join(" "), `p-${blocks.length}`) }, blocks.length));
			}
			return (0, react_jsx_runtime.jsx)("div", {
				className: "dshc-markdown",
				children: blocks
			});
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/client/model-select.js
		const ConfigModelsContext = react.createContext(void 0);
		const CSS$1 = `
.dshc-model{display:inline-flex;max-width:100%;font:inherit;color:inherit}
.dshc-model .dshc-model-trigger{display:flex;align-items:center;gap:6px;max-width:100%;min-height:30px;padding:5px 8px;border:1px solid var(--dsw-alias-border-l2,#8886);border-radius:7px;background:var(--dsw-alias-bg-layer-1,#8881);color:inherit;font:inherit;cursor:pointer}
.dshc-model-trigger:disabled{opacity:.5;cursor:default}.dshc-model-trigger[aria-invalid=true]{border-color:var(--dsw-alias-status-danger,#d33)}
.dshc-model-name{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.dshc-model-muted{color:var(--dsw-alias-label-secondary,GrayText)}
.dshc-model-effort{white-space:nowrap;font-size:.92em}.dshc-model-caret{width:12px;height:12px;flex:none}.dshc-model-trigger[aria-expanded=true]>.dshc-model-caret{transform:rotate(180deg)}
.dshc-model-popup{position:fixed;z-index:1000;box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden;padding:5px;border:1px solid var(--dsw-alias-border-l2,#8884);border-radius:13px;background:var(--dsw-alias-bg-base,Canvas);color:var(--dsw-alias-label-primary,CanvasText);box-shadow:0 8px 28px #0003;font:13px/1.4 system-ui}
.dshc-model-popup button{box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;flex:none;border:0;border-radius:8px;padding:8px 7px;background:transparent;color:inherit;text-align:start;font:inherit;cursor:pointer}
.dshc-model-popup button:disabled{opacity:.5;cursor:default}.dshc-model-popup button:hover:not(:disabled),.dshc-model-popup button[aria-selected=true]{background:var(--dsw-alias-bg-hover,#8882)}
.dshc-model button:focus-visible,.dshc-model-popup button:focus-visible,.dshc-model-popup input:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,Highlight);outline-offset:-2px}
.dshc-model-popup .dshc-model-back{gap:7px;font-weight:500}.dshc-model-back svg{transform:rotate(90deg)}.dshc-model-popup button[data-model-choice]>.dshc-model-caret{transform:rotate(-90deg)}
.dshc-model-popup .dshc-model-search{box-sizing:border-box;flex:none;width:100%;padding:8px 7px;margin:2px 0 5px;border:0;border-radius:7px;background:transparent;color:inherit;font:inherit}
.dshc-model-list{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--dsw-alias-border-l2,#8888) transparent}
.dshc-model-group{padding:9px 7px 5px;font-size:11px;font-weight:600;color:var(--dsw-alias-label-secondary,GrayText)}
.dshc-model-row-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dshc-model-row-value{min-width:0;max-width:75%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary,GrayText)}
.dshc-model-check{width:14px;height:14px;flex:none}.dshc-model-note{padding:8px 7px;margin:0;font-size:12px;overflow-wrap:anywhere;color:var(--dsw-alias-label-secondary,GrayText)}
.dshc-model-note[role=alert]{color:var(--dsw-alias-status-danger,#d33)}.dshc-model-footer{border-top:1px solid var(--dsw-alias-border-l1,#8884);margin-top:4px;padding-top:4px;flex:0 1 auto;min-height:0;max-height:150px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
.dshc-model-popup .dshc-model-refresh{font-size:12px;color:var(--dsw-alias-label-secondary,GrayText)}
`;
		function Caret() {
			return (0, react_jsx_runtime.jsx)("svg", {
				className: "dshc-model-caret",
				viewBox: "0 0 16 16",
				fill: "none",
				"aria-hidden": "true",
				children: (0, react_jsx_runtime.jsx)("path", {
					d: "m4 6 4 4 4-4",
					stroke: "currentColor",
					strokeWidth: "1.5",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		function Check() {
			return (0, react_jsx_runtime.jsx)("svg", {
				className: "dshc-model-check",
				viewBox: "0 0 16 16",
				fill: "none",
				"aria-hidden": "true",
				children: (0, react_jsx_runtime.jsx)("path", {
					d: "m3 8 3 3 7-7",
					stroke: "currentColor",
					strokeWidth: "1.5",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		/** 按提供商搜索模型，并在同一弹层中编辑该模型实际支持的推理等级。 */
		function ModelSelect({ value, onChange, loadModels, required, disabled, id, label = "模型", invalid, describedBy }) {
			const inheritedSource = react.useContext(ConfigModelsContext);
			const source = loadModels ?? inheritedSource;
			const popupId = `${react.useId()}-models`;
			const trigger = react.useRef(null);
			const popup = react.useRef(null);
			const [open, setOpen] = react.useState(false);
			const [page, setPage] = react.useState("overview");
			const [query, setQuery] = react.useState("");
			const [models, setModels] = react.useState(void 0);
			const [loading, setLoading] = react.useState(false);
			const [error, setError] = react.useState("");
			const [reload, refresh] = react.useReducer((count) => count + 1, 0);
			const [position, setPosition] = react.useState({});
			const selected = (models?.groups.find((group) => group.id === value?.provider))?.models.find((model) => model.id === value?.model);
			const efforts = selected?.reasoning?.efforts ?? [];
			const effortId = value?.reasoningEffort ?? selected?.reasoning?.defaultEffort;
			const effortName = efforts.find((effort) => effort.id === effortId)?.name ?? value?.reasoningEffort;
			const unavailable = Boolean(value && models && !loading && !error && !selected);
			const invalidEffort = Boolean(selected && value?.reasoningEffort && !efforts.some((effort) => effort.id === value.reasoningEffort));
			const name = selected?.name ?? value?.model ?? "选择模型";
			const close = react.useCallback((restoreFocus = true) => {
				setOpen(false);
				if (restoreFocus) trigger.current?.focus();
			}, []);
			react.useEffect(() => {
				if (disabled) close(false);
			}, [disabled, close]);
			react.useEffect(() => {
				if (!open) return;
				const controller = new AbortController();
				setLoading(true);
				setError("");
				Promise.resolve().then(() => {
					controller.signal.throwIfAborted();
					if (!source) throw new Error("模型目录尚未连接，请稍后重试");
					return source(controller.signal);
				}).then((result) => {
					if (!controller.signal.aborted) setModels(result);
				}, (cause) => {
					if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : String(cause));
				}).finally(() => {
					if (!controller.signal.aborted) setLoading(false);
				});
				return () => controller.abort();
			}, [
				open,
				reload,
				source
			]);
			react.useLayoutEffect(() => {
				if (!open) return;
				const place = () => {
					const rect = trigger.current?.getBoundingClientRect();
					if (!rect) return;
					if (rect.bottom < 0 || rect.top > window.innerHeight) {
						close(false);
						return;
					}
					const margin = 12;
					const gap = 6;
					const width = Math.min(Math.max(rect.width, 280), window.innerWidth - 24);
					const above = rect.top - margin - gap;
					const below = window.innerHeight - rect.bottom - margin - gap;
					const preferBelow = below >= Math.min(380, above);
					setPosition({
						width: Math.max(0, width),
						maxHeight: Math.max(0, Math.min(380, preferBelow ? below : above)),
						left: Math.max(margin, Math.min(rect.left, window.innerWidth - width - margin)),
						...preferBelow ? { top: Math.max(margin, rect.bottom + gap) } : { bottom: Math.max(margin, window.innerHeight - rect.top + gap) }
					});
				};
				place();
				const observer = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(place);
				if (trigger.current) observer?.observe(trigger.current);
				window.addEventListener("resize", place);
				window.addEventListener("scroll", place, true);
				return () => {
					observer?.disconnect();
					window.removeEventListener("resize", place);
					window.removeEventListener("scroll", place, true);
				};
			}, [open, close]);
			react.useEffect(() => {
				if (!open) return;
				const outside = (event) => {
					const target = event.target;
					if (target && !popup.current?.contains(target) && !trigger.current?.contains(target)) close(false);
				};
				const blur = () => close(false);
				document.addEventListener("pointerdown", outside, true);
				document.addEventListener("focusin", outside);
				window.addEventListener("blur", blur);
				return () => {
					document.removeEventListener("pointerdown", outside, true);
					document.removeEventListener("focusin", outside);
					window.removeEventListener("blur", blur);
				};
			}, [open, close]);
			react.useLayoutEffect(() => {
				if (open) {
					const root = popup.current;
					(root?.querySelector("input") ?? root?.querySelector("[aria-selected=true]") ?? root?.querySelector("[data-model-choice]"))?.focus();
				}
			}, [open, page]);
			const chooseModel = (provider, model) => {
				const available = model.reasoning?.efforts ?? [];
				const previous = value?.reasoningEffort;
				const effort = previous && available.some((item) => item.id === previous) ? previous : model.reasoning?.defaultEffort;
				onChange({
					provider,
					model: model.id,
					...effort && available.some((item) => item.id === effort) ? { reasoningEffort: effort } : {}
				});
				close();
			};
			const keyboard = (event) => {
				if (event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
				if (event.key === "Escape" || event.key === "ArrowLeft" && !(event.target instanceof HTMLInputElement)) {
					event.preventDefault();
					event.stopPropagation();
					if (page === "overview" || event.key === "Escape" && page === "models" && !value) close();
					else setPage("overview");
					return;
				}
				const choices = [...event.currentTarget.querySelectorAll("button[data-model-choice]:not(:disabled)")];
				const current = choices.indexOf(document.activeElement);
				if (event.key === "ArrowDown" || event.key === "ArrowUp" || !(event.target instanceof HTMLInputElement) && ["Home", "End"].includes(event.key)) {
					event.preventDefault();
					const index = event.key === "Home" ? 0 : event.key === "End" ? choices.length - 1 : current < 0 ? event.key === "ArrowUp" ? choices.length - 1 : 0 : (current + (event.key === "ArrowDown" ? 1 : choices.length - 1)) % choices.length;
					choices[index]?.focus();
					choices[index]?.scrollIntoView?.({ block: "nearest" });
				}
			};
			const search = query.trim().toLocaleLowerCase();
			const groups = models?.groups.map((group) => ({
				...group,
				models: group.models.filter((model) => [
					group.id,
					group.name,
					model.id,
					model.name
				].some((text) => text.toLocaleLowerCase().includes(search)))
			})).filter((group) => group.models.length);
			const listId = `${popupId}-list`;
			const portalHost = typeof document !== "undefined" ? trigger.current?.closest("dialog[open]") ?? document.body : null;
			return (0, react_jsx_runtime.jsxs)("span", {
				className: "dshc-model",
				children: [
					(0, react_jsx_runtime.jsx)("style", { children: CSS$1 }),
					(0, react_jsx_runtime.jsxs)("button", {
						ref: trigger,
						id,
						className: "dshc-model-trigger",
						type: "button",
						disabled,
						"aria-label": `${label}：${name}${effortName ? ` ${effortName}` : ""}`,
						"aria-haspopup": "dialog",
						"aria-expanded": open,
						"aria-controls": open ? popupId : void 0,
						"aria-invalid": invalid,
						"aria-describedby": describedBy,
						title: value ? `${value.provider} / ${value.model}` : label,
						onKeyDown: (event) => {
							if (["ArrowDown", "ArrowUp"].includes(event.key)) {
								event.preventDefault();
								setPage(value ? "overview" : "models");
								setQuery("");
								setOpen(true);
							}
						},
						onClick: () => {
							if (open) close();
							else {
								setPage(value ? "overview" : "models");
								setQuery("");
								setOpen(true);
							}
						},
						children: [
							(0, react_jsx_runtime.jsx)("span", {
								className: "dshc-model-name" + (!value ? " dshc-model-muted" : ""),
								children: name
							}),
							effortName && (0, react_jsx_runtime.jsx)("span", {
								className: "dshc-model-effort dshc-model-muted",
								children: effortName
							}),
							(0, react_jsx_runtime.jsx)(Caret, {})
						]
					}),
					open && portalHost && (0, react_dom.createPortal)((0, react_jsx_runtime.jsxs)("div", {
						ref: popup,
						id: popupId,
						role: "dialog",
						"aria-label": `${label}选择器`,
						className: "dshc-model-popup",
						style: position,
						onKeyDown: keyboard,
						children: [
							page !== "overview" && (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "dshc-model-back",
								onClick: () => setPage("overview"),
								children: [(0, react_jsx_runtime.jsx)(Caret, {}), page === "models" ? "模型" : "推理等级"]
							}),
							page === "overview" ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-model-choice": true,
								onClick: () => {
									setQuery("");
									setPage("models");
								},
								children: [
									(0, react_jsx_runtime.jsx)("span", {
										className: "dshc-model-row-label",
										children: "模型"
									}),
									(0, react_jsx_runtime.jsx)("span", {
										className: "dshc-model-row-value",
										title: value ? `${value.provider} / ${value.model}` : void 0,
										children: name
									}),
									(0, react_jsx_runtime.jsx)(Caret, {})
								]
							}), Boolean(efforts.length || value?.reasoningEffort) && (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-model-choice": true,
								disabled: !efforts.length,
								onClick: () => setPage("reasoning"),
								children: [
									(0, react_jsx_runtime.jsx)("span", {
										className: "dshc-model-row-label",
										children: "推理等级"
									}),
									(0, react_jsx_runtime.jsx)("span", {
										className: "dshc-model-row-value",
										children: effortName ?? "默认"
									}),
									(0, react_jsx_runtime.jsx)(Caret, {})
								]
							})] }) : page === "models" ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)("input", {
								className: "dshc-model-search",
								type: "search",
								"aria-label": "搜索模型",
								placeholder: "搜索模型或提供商…",
								value: query,
								"aria-controls": listId,
								onChange: (event) => setQuery(event.target.value)
							}), (0, react_jsx_runtime.jsxs)("div", {
								id: listId,
								className: "dshc-model-list",
								role: "listbox",
								"aria-label": "模型",
								"aria-busy": loading,
								children: [groups?.map((group) => (0, react_jsx_runtime.jsxs)("div", {
									role: "group",
									"aria-label": group.name,
									children: [(0, react_jsx_runtime.jsx)("div", {
										className: "dshc-model-group",
										children: group.name
									}), group.models.map((model) => {
										const active = value?.provider === group.id && value.model === model.id;
										return (0, react_jsx_runtime.jsxs)("button", {
											type: "button",
											role: "option",
											"aria-selected": active,
											"data-model-choice": true,
											title: model.description ?? `${group.id} / ${model.id}`,
											onClick: () => chooseModel(group.id, model),
											children: [(0, react_jsx_runtime.jsx)("span", {
												className: "dshc-model-row-label",
												children: model.name
											}), active && (0, react_jsx_runtime.jsx)(Check, {})]
										}, model.id);
									})]
								}, group.id)), !loading && !error && !groups?.length && (0, react_jsx_runtime.jsx)("p", {
									className: "dshc-model-note",
									role: "status",
									children: search ? "没有匹配的模型" : "暂无可用模型，请先配置模型提供商"
								})]
							})] }) : (0, react_jsx_runtime.jsxs)("div", {
								className: "dshc-model-list",
								role: "listbox",
								"aria-label": "推理等级",
								children: [efforts.map((effort) => (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "option",
									"data-model-choice": true,
									"aria-selected": effort.id === value?.reasoningEffort,
									title: effort.description,
									onClick: () => {
										if (value) {
											onChange({
												...value,
												reasoningEffort: effort.id
											});
											close();
										}
									},
									children: [(0, react_jsx_runtime.jsx)("span", {
										className: "dshc-model-row-label",
										children: effort.name
									}), effort.id === value?.reasoningEffort && (0, react_jsx_runtime.jsx)(Check, {})]
								}, effort.id)), (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "option",
									"data-model-choice": true,
									"aria-selected": value?.reasoningEffort === void 0,
									onClick: () => {
										if (value) {
											onChange({
												provider: value.provider,
												model: value.model
											});
											close();
										}
									},
									children: [(0, react_jsx_runtime.jsx)("span", {
										className: "dshc-model-row-label",
										children: "使用提供商默认值"
									}), value?.reasoningEffort === void 0 && (0, react_jsx_runtime.jsx)(Check, {})]
								})]
							}),
							(0, react_jsx_runtime.jsxs)("div", {
								className: "dshc-model-footer",
								children: [
									loading && (0, react_jsx_runtime.jsx)("p", {
										className: "dshc-model-note",
										role: "status",
										children: "正在加载模型…"
									}),
									error && (0, react_jsx_runtime.jsx)("p", {
										className: "dshc-model-note",
										role: "alert",
										children: error
									}),
									unavailable && (0, react_jsx_runtime.jsx)("p", {
										className: "dshc-model-note",
										role: "status",
										children: "当前模型未在目录中，已保留原配置。"
									}),
									invalidEffort && (0, react_jsx_runtime.jsx)("p", {
										className: "dshc-model-note",
										role: "status",
										children: "当前推理等级已不可用，请重新选择。"
									}),
									models?.failures.map((failure) => (0, react_jsx_runtime.jsxs)("p", {
										className: "dshc-model-note",
										role: "status",
										children: [
											failure.name,
											"：",
											failure.message
										]
									}, failure.id)),
									(0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "dshc-model-refresh",
										disabled: loading,
										onClick: refresh,
										children: error ? "重试加载" : "刷新模型列表"
									}),
									!required && value && (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											onChange(null);
											close();
										},
										children: "清除选择"
									})
								]
							})
						]
					}), portalHost)
				]
			});
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/client/fields.js
		function at(value, path) {
			return path.reduce((v, key) => v?.[key], value);
		}
		function setAt(value, path, next) {
			const copy = structuredClone(value);
			let target = copy;
			for (const key of path.slice(0, -1)) target = target[key] ??= {};
			target[path.at(-1)] = next;
			return copy;
		}
		/** Separate fieldset state keeps drafts mounted and each nested group independent. */
		function ConfigGroup({ field, children }) {
			const [collapsed, setCollapsed] = react.useState(Boolean(field.defaultCollapsed));
			const expanded = !field.collapsible || !collapsed;
			const bodyId = react.useId();
			return (0, react_jsx_runtime.jsxs)("fieldset", {
				className: "dshc-config-group",
				"data-collapsible": field.collapsible ? "" : void 0,
				"data-expanded": expanded,
				children: [(0, react_jsx_runtime.jsx)("legend", { children: field.collapsible ? (0, react_jsx_runtime.jsxs)("button", {
					className: "dshc-config-group-toggle",
					type: "button",
					"aria-expanded": expanded,
					"aria-controls": bodyId,
					onClick: () => setCollapsed((value) => !value),
					children: [(0, react_jsx_runtime.jsx)("span", { children: field.label }), (0, react_jsx_runtime.jsx)("svg", {
						className: "dshc-config-group-triangle",
						viewBox: "0 0 12 12",
						"aria-hidden": "true",
						children: (0, react_jsx_runtime.jsx)("path", {
							d: "M3 1 L10 6 L3 11 Z",
							fill: "currentColor"
						})
					})]
				}) : field.label }), (0, react_jsx_runtime.jsx)("div", {
					id: bodyId,
					className: "dshc-config-group-body",
					"aria-hidden": !expanded,
					...!expanded ? { inert: true } : {},
					children: (0, react_jsx_runtime.jsx)("div", {
						className: "dshc-config-group-clip",
						children: (0, react_jsx_runtime.jsxs)("div", {
							className: "dshc-config-group-content",
							children: [field.description && (0, react_jsx_runtime.jsx)("p", {
								className: "dshc-config-help",
								children: field.description
							}), children]
						})
					})
				})]
			});
		}
		function Fields({ fields, draft, path = [], change, errors, prefix, options, dialog, panel, disabled }) {
			return (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children: fields.map((field, index) => {
				if (field.hidden || field.visibleWhen && JSON.stringify(at(draft, field.visibleWhen.path)) !== JSON.stringify(field.visibleWhen.equals)) return null;
				const next = field.type === "group" ? path : [...path, field.key];
				const key = next.join(".") + ":" + index;
				if ((field.type === "group" || field.type === "object") && !field.dialog) return (0, react_jsx_runtime.jsxs)(ConfigGroup, {
					field,
					children: [(0, react_jsx_runtime.jsx)(Fields, {
						fields: field.fields,
						draft,
						path: next,
						change,
						errors,
						prefix,
						options,
						dialog,
						panel,
						disabled
					}), field.panel && panel?.(field.panel)]
				}, key);
				const stored = at(draft, next);
				const value = stored === void 0 ? fieldDefault(field) : stored;
				const choices = options?.(field) ?? field.options ?? [];
				const id = `${prefix}-${next.map(encodeURIComponent).join(".")}`;
				const error = errors[next.join(".")];
				let control;
				const props = {
					id,
					"aria-invalid": Boolean(error),
					"aria-describedby": field.description || error ? `${id}-help` : void 0
				};
				if (field.dialog) control = dialog?.(field, next, id) ?? (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					id,
					disabled: true,
					children: field.dialog.label ?? "打开配置弹窗"
				});
				else if (field.type === "model") control = (0, react_jsx_runtime.jsx)(ModelSelect, {
					...props,
					value,
					onChange: (model) => change(next, model),
					label: field.label,
					required: field.required,
					disabled,
					invalid: Boolean(error),
					describedBy: props["aria-describedby"]
				});
				else if (field.type === "array") control = (0, react_jsx_runtime.jsxs)("div", {
					className: "dshc-config-array",
					children: [(Array.isArray(value) ? value : []).map((_, itemIndex) => (0, react_jsx_runtime.jsxs)("section", { children: [(0, react_jsx_runtime.jsx)(Fields, {
						fields: [{
							...field.item,
							key: String(itemIndex)
						}],
						path: next,
						draft,
						change,
						errors,
						prefix,
						options,
						dialog,
						panel,
						disabled
					}), (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => change(next, value.filter((_unused, i) => i !== itemIndex)),
						children: [
							"删除第 ",
							itemIndex + 1,
							" 项"
						]
					})] }, itemIndex)), (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => change(next, [...value, fieldDefault(field.item)]),
						children: "新增"
					})]
				});
				else if (field.type === "boolean") {
					const condition = field.disabledWhen;
					const locked = disabled || condition !== void 0 && at(draft, condition.path) === condition.equals;
					control = (0, react_jsx_runtime.jsx)("input", {
						...props,
						type: "checkbox",
						checked: value === true,
						disabled: locked,
						onChange: (event) => {
							if (!locked) change(next, event.target.checked);
						}
					});
				} else if (field.type === "select" || field.type === "multiselect") control = (0, react_jsx_runtime.jsxs)("select", {
					...props,
					multiple: field.type === "multiselect",
					value: field.type === "multiselect" ? value.map((item) => JSON.stringify(item)) : JSON.stringify(value),
					onChange: (event) => {
						const decode = (text) => JSON.parse(text);
						change(next, field.type === "multiselect" ? [...event.target.selectedOptions].map((option) => decode(option.value)) : decode(event.target.value));
					},
					children: [
						field.optionsFrom && (0, react_jsx_runtime.jsx)("option", {
							value: JSON.stringify(""),
							children: "请选择"
						}),
						field.type === "select" && value !== "" && !choices.some((option) => option.value === value) && (0, react_jsx_runtime.jsxs)("option", {
							value: JSON.stringify(value),
							children: [String(value), "（选项已不可用）"]
						}),
						choices.map((option) => (0, react_jsx_runtime.jsx)("option", {
							value: JSON.stringify(option.value),
							children: option.label
						}, JSON.stringify(option.value)))
					]
				});
				else if (field.type === "textarea") control = (0, react_jsx_runtime.jsx)("textarea", {
					...props,
					value: String(value),
					onChange: (event) => change(next, event.target.value)
				});
				else control = (0, react_jsx_runtime.jsx)("input", {
					...props,
					type: field.type === "password" ? "password" : field.type === "number" ? "number" : "text",
					autoComplete: field.type === "password" ? "new-password" : void 0,
					value: typeof value === "object" ? "" : String(value),
					placeholder: field.type === "password" && value && typeof value === "object" && !Array.isArray(value) && value.set ? "已设置，留空保持不变" : void 0,
					min: field.min,
					max: field.max,
					onChange: (event) => change(next, field.type === "number" && event.target.value !== "" ? Number(event.target.value) : event.target.value)
				});
				return (0, react_jsx_runtime.jsxs)("div", {
					className: "dshc-config-item" + (field.type === "array" && !field.dialog ? " dshc-config-item-array" : ""),
					children: [(0, react_jsx_runtime.jsx)("label", {
						className: "dshc-config-label",
						htmlFor: id,
						children: (0, react_jsx_runtime.jsxs)("span", { children: [field.label, field.required ? " *" : ""] })
					}), (0, react_jsx_runtime.jsxs)("div", {
						className: "dshc-config-control",
						children: [
							control,
							field.type === "password" && !field.dialog && (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => change(next, ""),
								children: "清空"
							}),
							(0, react_jsx_runtime.jsxs)("div", {
								id: `${id}-help`,
								children: [field.description && (0, react_jsx_runtime.jsx)("div", {
									className: "dshc-config-help",
									children: field.description
								}), error && (0, react_jsx_runtime.jsx)("div", {
									className: "dshc-config-error",
									children: error
								})]
							})
						]
					})]
				}, key);
			}) });
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/client/dialogs.js
		const CSS = `
.dshc-config-dialog{width:min(720px,calc(100vw - 32px));max-height:calc(100dvh - 240px);margin:120px auto;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2,#8886);border-radius:12px;padding:20px;overflow:hidden;font:inherit;background:var(--dsw-alias-bg-base,Canvas);color:var(--dsw-alias-label-primary,CanvasText);color-scheme:inherit}
.dshc-config-dialog[open]{display:flex;flex-direction:column}.dshc-config-dialog-scroll{flex:0 1 auto}.dshc-config-dialog h2,.dshc-config-dialog-actions{flex-shrink:0}
.dshc-config-dialog::backdrop{background:#0007}.dshc-config-dialog h2{font-size:1.1em;margin:0 0 16px}
.dshc-config-dialog-body{min-width:0;overflow-wrap:anywhere}.dshc-config-dialog-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:20px}
.dshc-config-dialog-body textarea{max-width:100%;box-sizing:border-box;resize:vertical}
.dshc-config-dialog-actions button{font:inherit;border:1px solid var(--dsw-alias-border-l2,#8888);border-radius:6px;padding:6px 16px;background:transparent;color:inherit;cursor:pointer}.dshc-config-dialog-actions button:disabled{opacity:.5;cursor:default}
.dshc-config-dialog-error{color:var(--dsw-alias-status-danger,#d33);overflow-wrap:anywhere}
@media(max-width:480px){.dshc-config-dialog{padding:12px}}
`;
		var EditorBoundary = class extends react.Component {
			state = { failed: false };
			static getDerivedStateFromError() {
				return { failed: true };
			}
			componentDidCatch(error) {
				this.props.fail(error);
			}
			render() {
				return this.state.failed ? (0, react_jsx_runtime.jsx)("p", { children: "插件配置界面无法显示。" }) : this.props.children;
			}
		};
		function Dialog({ session, options, ready }) {
			react.useSyncExternalStore(session.subscribe, session.version);
			const element = react.useRef(null);
			const title = react.useId();
			react.useEffect(() => {
				try {
					element.current.showModal();
					ready();
				} catch (error) {
					ready(error);
				}
			}, []);
			const Component = options.component;
			return (0, react_jsx_runtime.jsxs)("dialog", {
				className: "dshc-config-dialog",
				ref: element,
				"aria-labelledby": title,
				"aria-busy": session.saving,
				onCancel: (event) => {
					event.preventDefault();
					session.close();
				},
				onClose: session.close,
				children: [
					(0, react_jsx_runtime.jsx)("style", { children: CSS }),
					(0, react_jsx_runtime.jsx)("h2", {
						id: title,
						children: options.title
					}),
					(0, react_jsx_runtime.jsxs)(Scrollbar, {
						className: "dshc-config-dialog-scroll",
						"aria-label": options.title,
						children: [(0, react_jsx_runtime.jsx)("fieldset", {
							className: "dshc-config-dialog-body",
							disabled: session.saving,
							style: {
								border: 0,
								margin: 0,
								padding: 0
							},
							children: (0, react_jsx_runtime.jsx)(EditorBoundary, {
								fail: session.broken,
								children: (0, react_jsx_runtime.jsx)(Component, {
									value: session.value,
									saving: session.saving,
									error: session.error,
									errors: session.errors,
									setValue: session.setValue,
									setReader: session.setReader,
									save: session.save,
									close: session.close
								})
							})
						}), session.error && (0, react_jsx_runtime.jsxs)("div", {
							role: "alert",
							className: "dshc-config-dialog-error",
							children: [(0, react_jsx_runtime.jsx)("p", { children: session.error }), Object.entries(session.errors).map(([field, message]) => (0, react_jsx_runtime.jsxs)("p", { children: [
								field,
								": ",
								message
							] }, field))]
						})]
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: "dshc-config-dialog-actions",
						children: [(0, react_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: session.close,
							children: "取消"
						}), (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: session.saving || session.failed,
							onClick: () => {
								session.save().then(session.close).catch(() => {});
							},
							children: session.saving ? "保存中…" : "确认"
						})]
					})
				]
			});
		}
		/** Browser registry for custom dialogs and panels attached to config templates. */
		function createConfigDialogs(client) {
			const registrations = /* @__PURE__ */ new Map();
			const panels = /* @__PURE__ */ new Map();
			const listeners = /* @__PURE__ */ new Set();
			let disposed = false;
			const key = (configId, id) => JSON.stringify([configId, id]);
			const emit = () => {
				for (const listener of listeners) listener();
			};
			const find = (configId, id, field) => {
				const registration = registrations.get(key(configId, id));
				return registration && JSON.stringify(registration.field) === JSON.stringify(field) ? registration : void 0;
			};
			return {
				registerPanel(owner, options) {
					if (disposed) throw new ConfigError("disposed", "配置界面已卸载");
					if (!options || typeof options.configId !== "string" || typeof options.id !== "string" || !/^[a-z0-9][a-z0-9._-]{0,99}$/.test(options.configId) || !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,99}$/.test(options.id) || !options.component || !["function", "object"].includes(typeof options.component)) throw new ConfigError("invalid", "自定义面板注册无效");
					const id = key(options.configId, options.id);
					if (panels.has(id)) throw new ConfigError("duplicate", "自定义面板已注册");
					const scope = ownedScope(owner);
					const registration = {
						component: options.component,
						dispose: scope.dispose
					};
					if (scope.disposed) throw new ConfigError("disposed", "面板所属插件已卸载");
					scope.add(() => {
						if (panels.get(id) === registration) {
							panels.delete(id);
							emit();
						}
					});
					panels.set(id, registration);
					emit();
					return scope.dispose;
				},
				panelComponent: (configId, id) => panels.get(key(configId, id))?.component,
				registerDialog(owner, input) {
					if (disposed) throw new ConfigError("disposed", "Config dialogs disposed");
					if (!input || typeof input.configId !== "string" || typeof input.id !== "string" || !/^[a-z0-9][a-z0-9._-]{0,99}$/.test(input.configId) || !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,99}$/.test(input.id) || !Array.isArray(input.field) || !input.field.length || input.field.some((part) => typeof part !== "string" || !part || [
						"__proto__",
						"constructor",
						"prototype"
					].includes(part)) || typeof input.title !== "string" || !input.title.trim() || !input.component || !["function", "object"].includes(typeof input.component)) throw new ConfigError("invalid", "Invalid config dialog registration");
					const id = key(input.configId, input.id);
					const options = {
						...input,
						field: [...input.field]
					};
					if (registrations.has(id)) throw new ConfigError("duplicate", "Config dialog already registered");
					const scope = ownedScope(owner);
					let opening;
					let live;
					let generation = 0;
					const assertActive = () => {
						if (scope.disposed || disposed) throw new ConfigError("disposed", "Config dialog unregistered");
					};
					const close = () => {
						generation++;
						opening = void 0;
						live?.close();
					};
					const registration = {
						field: options.field,
						open: () => {
							try {
								assertActive();
							} catch (error) {
								return Promise.reject(error);
							}
							if (opening) return opening;
							if (live) return Promise.resolve(live);
							const token = ++generation;
							opening = (async () => {
								let base = await client.read(options.configId);
								assertActive();
								if (token !== generation) throw new ConfigError("dialog-closed", "配置弹窗已关闭");
								const field = findConfigField(base.template.fields, options.field);
								const initial = configAt(base.value, options.field);
								if (!field || field.type === "group" || initial === void 0) throw new ConfigError("invalid", "Config dialog target field does not exist");
								let value = structuredClone(initial);
								let saving = false;
								let error = "";
								let errors = {};
								let active = true;
								let version = 0;
								let pending;
								const readers = /* @__PURE__ */ new Map();
								const subscribers = /* @__PURE__ */ new Set();
								const controller = new AbortController();
								const host = document.createElement("div");
								const previousFocus = document.activeElement;
								host.dataset.dshcConfigDialog = id;
								document.body.append(host);
								const root = (0, react_dom_client.createRoot)(host);
								const notify = () => {
									version++;
									for (const subscriber of subscribers) subscriber();
								};
								const check = () => {
									assertActive();
									if (!active) throw new ConfigError("dialog-closed", "配置弹窗已关闭");
								};
								let readyResolve;
								let readyReject;
								const ready = new Promise((resolve, reject) => {
									readyResolve = resolve;
									readyReject = reject;
								});
								const session = {
									get value() {
										return structuredClone(value);
									},
									get saving() {
										return saving;
									},
									get error() {
										return error;
									},
									get errors() {
										return { ...errors };
									},
									failed: false,
									setValue(next) {
										check();
										checkJSON(next);
										value = structuredClone(next);
										notify();
									},
									setReader(reader) {
										check();
										if (typeof reader !== "function") throw new ConfigError("invalid", "Reader must be a function");
										const sym = Symbol();
										readers.set(sym, reader);
										return () => {
											readers.delete(sym);
										};
									},
									subscribe(listener) {
										subscribers.add(listener);
										return () => {
											subscribers.delete(listener);
										};
									},
									version: () => version,
									broken(cause) {
										session.failed = true;
										error = cause.message;
										notify();
									},
									save() {
										try {
											check();
											if (session.failed) throw new ConfigError("render-error", "插件配置界面无法显示");
										} catch (err) {
											return Promise.reject(err);
										}
										if (pending) return pending;
										saving = true;
										error = "";
										errors = {};
										notify();
										let cancel = () => {};
										const cancelled = new Promise((_, reject) => {
											cancel = () => reject(new ConfigError("dialog-closed", "配置弹窗已关闭"));
											controller.signal.addEventListener("abort", cancel, { once: true });
										});
										const task = Promise.resolve().then(async () => {
											const reader = [...readers.values()].at(-1);
											const next = reader ? await reader(controller.signal) : value;
											check();
											checkJSON(next);
											value = structuredClone(next);
											notify();
											const saved = await client.update(options.configId, setAt(base.value, options.field, value), base.revision, controller.signal);
											check();
											base = saved;
											value = structuredClone(configAt(saved.value, options.field));
											return structuredClone(saved);
										});
										pending = Promise.race([task, cancelled]).catch((cause) => {
											if (active) {
												error = cause instanceof Error ? cause.message : String(cause);
												errors = cause instanceof ConfigError ? cause.fields : {};
											}
											throw cause;
										}).finally(() => {
											controller.signal.removeEventListener("abort", cancel);
											saving = false;
											pending = void 0;
											if (active) notify();
										});
										return pending;
									},
									close() {
										if (!active) return;
										active = false;
										controller.abort();
										readers.clear();
										subscribers.clear();
										readyReject(new ConfigError("dialog-closed", "配置弹窗已关闭"));
										try {
											host.querySelector("dialog")?.close();
										} finally {
											try {
												root.unmount();
											} finally {
												host.remove();
												if (live === session) {
													live = void 0;
													generation++;
													opening = void 0;
												}
												if (previousFocus?.isConnected) previousFocus.focus();
											}
										}
									}
								};
								live = session;
								root.render((0, react_jsx_runtime.jsx)(Dialog, {
									session,
									options,
									ready: (cause) => {
										if (cause) {
											readyReject(cause);
											session.close();
										} else readyResolve(session);
									}
								}));
								return ready;
							})().finally(() => {
								if (token === generation) opening = void 0;
							});
							return opening;
						},
						dispose: scope.dispose
					};
					scope.add(() => {
						try {
							close();
						} finally {
							if (registrations.get(id) === registration) registrations.delete(id);
							emit();
						}
					});
					assertActive();
					registrations.set(id, registration);
					emit();
					return {
						open: registration.open,
						save: () => live ? live.save() : Promise.reject(new ConfigError("dialog-closed", "请先打开配置弹窗")),
						close,
						dispose: scope.dispose
					};
				},
				hasDialog: (configId, id, field) => Boolean(find(configId, id, field)),
				openDialog: (configId, id, field) => find(configId, id, field)?.open() ?? Promise.reject(new ConfigError("not-found", "插件尚未注册此配置弹窗")),
				subscribe(listener) {
					listeners.add(listener);
					return () => {
						listeners.delete(listener);
					};
				},
				dispose() {
					if (disposed) return;
					disposed = true;
					const errors = [];
					for (const registration of [...registrations.values(), ...panels.values()]) try {
						registration.dispose();
					} catch (error) {
						errors.push(error);
					}
					registrations.clear();
					panels.clear();
					listeners.clear();
					if (errors.length) throw new AggregateError(errors, "Config dialog cleanup failed");
				}
			};
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/client/operations.js
		function Result({ display, result }) {
			const value = configAt(result.value, display.path ?? []);
			const text = typeof value === "string" ? value : JSON.stringify(value, null, 2) ?? "";
			if (display.type === "json") return (0, react_jsx_runtime.jsxs)("details", {
				className: "dshc-config-json",
				children: [(0, react_jsx_runtime.jsx)("summary", { children: display.title ?? "JSON 结果" }), (0, react_jsx_runtime.jsx)("pre", { children: JSON.stringify(value, null, 2) ?? "null" })]
			});
			return (0, react_jsx_runtime.jsxs)("section", {
				className: "dshc-config-result",
				children: [display.title && (0, react_jsx_runtime.jsx)("h4", { children: display.title }), display.type === "markdown" ? (0, react_jsx_runtime.jsx)(MarkdownView, { text }) : display.type === "list" ? (0, react_jsx_runtime.jsx)("ul", { children: (Array.isArray(value) ? value : []).map((item, index) => {
					const label = configAt(item, display.label ?? []);
					return (0, react_jsx_runtime.jsx)("li", { children: typeof label === "string" ? label : JSON.stringify(label) }, index);
				}) }) : (0, react_jsx_runtime.jsx)("pre", { children: text })]
			});
		}
		/** No config writes or config watcher notifications occur in this component. */
		function OperationPanel({ pluginId, panel, client, saved, available }) {
			const [draft, setDraft] = react.useState(() => defaultsFor(panel.fields));
			const [results, setResults] = react.useState({});
			const [resource, setResource] = react.useState(void 0);
			const [busy, setBusy] = react.useState([]);
			const [messages, setMessages] = react.useState({});
			const prefix = react.useId();
			const current = react.useRef(draft);
			const version = react.useRef(0);
			const edited = react.useRef(false);
			const calls = react.useRef(/* @__PURE__ */ new Map());
			const mounted = react.useRef(false);
			const resourceRef = react.useRef(resource);
			const latest = react.useRef({
				panel,
				available
			});
			latest.current = {
				panel,
				available
			};
			const updateResource = (next) => {
				resourceRef.current = next;
				setResource(next);
			};
			const allowed = (id) => !latest.current.available || latest.current.available.includes(id);
			const mutate = (next) => {
				current.current = next;
				setDraft(next);
			};
			const run = async (operation, inputDraft = current.current, reason = "button") => {
				if (!mounted.current || !allowed(operation.id)) return;
				const previous = calls.current.get(operation.id);
				if (previous) {
					if (!operation.readOnly || reason === "button") return;
					previous.abort();
				}
				if (!operation.readOnly && [...calls.current.keys()].some((id) => !latest.current.panel.operations.find((item) => item.id === id)?.readOnly)) return;
				if (operation.requiresRevision && !resourceRef.current) return;
				if (!operation.readOnly) version.current++;
				const controller = new AbortController();
				const started = version.current;
				const selectedResource = resourceRef.current;
				calls.current.set(operation.id, controller);
				setBusy([...calls.current.keys()]);
				setMessages((old) => ({
					...old,
					[operation.id]: {}
				}));
				try {
					const input = mapValues(operationFields(latest.current.panel.fields, operation.input), inputDraft, (_field, value) => value);
					const result = await client.invoke(pluginId, operation.id, {
						input,
						...operation.requiresRevision ? { resource: selectedResource } : {}
					}, controller.signal);
					if (!mounted.current || controller.signal.aborted || calls.current.get(operation.id) !== controller) return;
					setResults((old) => ({
						...old,
						[operation.id]: result
					}));
					const canFill = version.current === started && (reason !== "background" || !edited.current);
					if (operation.fill?.length && canFill) {
						let next = current.current;
						for (const binding of operation.fill) {
							const value = configAt(result.value, binding.from);
							if (value === void 0) throw new ConfigError("invalid-result", "操作结果缺少绑定字段");
							next = setAt(next, binding.to, value);
						}
						mutate(next);
						edited.current = !operation.readOnly;
						version.current++;
					}
					if (result.resource !== void 0 && canFill && (reason !== "background" || Boolean(operation.fill?.length))) updateResource(result.resource ?? void 0);
					const skipped = Boolean(operation.fill?.length && !canFill);
					setMessages((old) => ({
						...old,
						[operation.id]: { success: skipped ? "草稿已变化，未覆盖编辑内容。" : operation.button?.success ?? (reason === "button" ? "操作成功" : "") }
					}));
					if (reason !== "background") for (const id of operation.refresh ?? []) {
						const target = latest.current.panel.operations.find((item) => item.id === id);
						if (target) run(target, current.current, "background");
					}
				} catch (error) {
					if (mounted.current && !controller.signal.aborted && calls.current.get(operation.id) === controller) setMessages((old) => ({
						...old,
						[operation.id]: {
							error: error instanceof Error ? error.message : String(error),
							fields: error instanceof ConfigError ? error.fields : {}
						}
					}));
				} finally {
					if (calls.current.get(operation.id) === controller) {
						calls.current.delete(operation.id);
						if (mounted.current) setBusy([...calls.current.keys()]);
					}
				}
			};
			const runRef = react.useRef(run);
			runRef.current = run;
			const availableKey = available?.join(",");
			react.useEffect(() => {
				mounted.current = true;
				setBusy([]);
				const refresh = () => {
					for (const operation of latest.current.panel.operations) if (operation.autoRun) runRef.current(operation, current.current, "background");
				};
				const off = client.subscribe(refresh);
				refresh();
				return () => {
					mounted.current = false;
					off();
					for (const call of calls.current.values()) call.abort();
					calls.current.clear();
				};
			}, [
				client,
				pluginId,
				panel.id,
				availableKey
			]);
			const changing = busy.some((id) => !panel.operations.find((operation) => operation.id === id)?.readOnly);
			const fields = Object.assign({}, ...Object.values(messages).map((message) => message.fields));
			const change = (path, value) => {
				version.current++;
				edited.current = true;
				const next = setAt(current.current, path, value);
				mutate(next);
				for (const operation of panel.operations) if (operation.onChange?.some((trigger) => JSON.stringify(trigger) === JSON.stringify(path))) {
					if (operation.fill?.length) updateResource();
					run(operation, next, "change");
				}
			};
			return (0, react_jsx_runtime.jsxs)("section", {
				className: "dshc-config-panel",
				"aria-label": panel.title,
				children: [
					(0, react_jsx_runtime.jsx)("h3", { children: panel.title }),
					panel.description && (0, react_jsx_runtime.jsx)("p", { children: panel.description }),
					(0, react_jsx_runtime.jsxs)("form", {
						noValidate: true,
						onSubmit: (event) => event.preventDefault(),
						children: [
							(0, react_jsx_runtime.jsx)("fieldset", {
								className: "dshc-config-fields",
								disabled: changing,
								children: (0, react_jsx_runtime.jsx)(Fields, {
									disabled: changing,
									fields: panel.fields,
									draft,
									errors: fields,
									prefix,
									change,
									options: (field) => configOptions(field, saved, results)
								})
							}),
							(0, react_jsx_runtime.jsx)("div", {
								className: "dshc-config-actions",
								children: panel.operations.filter((operation) => operation.button).map((operation) => (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: !allowed(operation.id) || busy.includes(operation.id) || changing || Boolean(operation.requiresRevision && !resource),
									onClick: () => {
										run(operation);
									},
									children: busy.includes(operation.id) ? `${operation.button.label}中…` : operation.button.label
								}, operation.id))
							}),
							panel.operations.map((operation) => (0, react_jsx_runtime.jsxs)("div", {
								className: "dshc-config-operation",
								"aria-busy": busy.includes(operation.id),
								children: [
									busy.includes(operation.id) && (0, react_jsx_runtime.jsxs)("p", {
										role: "status",
										children: [
											operation.button?.label ?? operation.id,
											"：处理中…",
											" ",
											(0, react_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													calls.current.get(operation.id)?.abort();
													calls.current.delete(operation.id);
													setBusy([...calls.current.keys()]);
													setMessages((old) => ({
														...old,
														[operation.id]: { success: "操作已取消" }
													}));
												},
												children: "取消操作"
											})
										]
									}),
									messages[operation.id]?.error && (0, react_jsx_runtime.jsx)("p", {
										role: "alert",
										className: "dshc-config-error",
										children: messages[operation.id].error
									}),
									messages[operation.id]?.success && (0, react_jsx_runtime.jsx)("p", {
										role: "status",
										children: messages[operation.id].success
									}),
									results[operation.id] && operation.result?.map((display, index) => (0, react_jsx_runtime.jsx)(Result, {
										display,
										result: results[operation.id]
									}, index))
								]
							}, operation.id))
						]
					})
				]
			});
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/client/form.js
		var PanelBoundary = class extends react.Component {
			state = {
				error: "",
				component: this.props.component
			};
			static getDerivedStateFromProps(props, state) {
				return props.component === state.component ? null : {
					error: "",
					component: props.component
				};
			}
			static getDerivedStateFromError(error) {
				return { error: error instanceof Error ? error.message : String(error) };
			}
			render() {
				return this.state.error ? (0, react_jsx_runtime.jsxs)("p", {
					role: "alert",
					children: ["管理面板无法显示：", this.state.error]
				}) : this.props.children;
			}
		};
		function saveShortcut(event) {
			return event.ctrlKey && !event.altKey && !event.metaKey && !event.shiftKey && !event.isComposing && event.key.toLowerCase() === "s";
		}
		const CONFIG_CSS = `
.dshc-config{color:var(--color-text-primary,inherit);font:inherit;width:100%;box-sizing:border-box}
.dshc-config-card{border:1px solid var(--color-border,#8886);border-radius:12px;margin:12px 0;padding:12px;min-width:0}
.dshc-config-card summary{cursor:pointer;font-weight:600}.dshc-config-card summary:focus-visible{outline:2px solid Highlight}
.dshc-config-form{--config-label-width:0px;margin-top:16px;min-width:0}
.dshc-config-fields{border:0;margin:0;padding:0;min-width:0}
.dshc-config-item{display:grid;grid-template-columns:var(--config-label-width) minmax(0,1fr);gap:12px;align-items:start;margin:12px 0}
.dshc-config-label{padding-top:6px;white-space:nowrap}.dshc-config-label span{display:inline-block}
.dshc-config-control{min-width:0}.dshc-config-control input:not([type=checkbox]),.dshc-config-control select,.dshc-config-control textarea{width:100%;box-sizing:border-box;font:inherit;color:inherit;background:transparent;border:1px solid var(--color-border,#8888);border-radius:6px;padding:6px}
.dshc-config-control option{color:CanvasText;background:Canvas}.dshc-config-control textarea{min-height:80px;max-width:100%;resize:vertical}
.dshc-config-group{border:1px solid var(--color-border,#8888);border-radius:10px;min-width:0;margin:16px 0;padding:0 12px}
.dshc-config-group legend{padding:0 8px;margin-left:4px;font-weight:500;max-width:100%;overflow-wrap:anywhere}
.dshc-config-group-body{display:grid;grid-template-rows:1fr}
.dshc-config-group-clip{min-height:0;overflow:hidden}.dshc-config-group-content{padding-bottom:8px}
.dshc-config-group[data-collapsible]{--config-group-height-duration:220ms;--config-group-border-duration:120ms;transition:border-color var(--config-group-border-duration) ease}
.dshc-config-group[data-collapsible]>.dshc-config-group-body{transition:grid-template-rows var(--config-group-height-duration) ease var(--config-group-border-duration)}
.dshc-config-group[data-expanded=false]{border-color:transparent;transition-delay:var(--config-group-height-duration)}
.dshc-config-group[data-expanded=false]>.dshc-config-group-body{grid-template-rows:0fr;transition-delay:0s}
.dshc-config .dshc-config-group-toggle{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:3px;padding:0;font-weight:inherit;text-align:start}
.dshc-config-group-toggle:focus-visible{outline:2px solid Highlight;outline-offset:3px}
.dshc-config-group-triangle{width:12px;height:12px;flex:none;transition:transform 180ms ease}
.dshc-config-group[data-expanded=true]>legend .dshc-config-group-triangle{transform:rotate(90deg)}
@media(prefers-reduced-motion:reduce){.dshc-config-group[data-collapsible],.dshc-config-group[data-collapsible]>.dshc-config-group-body,.dshc-config-group-triangle{transition:none}}
.dshc-config-help{font-size:12px;opacity:.7;margin-top:4px}.dshc-config-error{color:var(--color-danger,#d33);font-size:13px;overflow-wrap:anywhere}
.dshc-config-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.dshc-config button:not([class*="arco-"]){font:inherit;color:inherit;background:transparent;border:1px solid var(--color-border,#8888);border-radius:6px;padding:6px 12px;cursor:pointer}.dshc-config button:not([class*="arco-"]):disabled{opacity:.5;cursor:default}
.dshc-config-card[data-layout=plugins] .dshc-config-save{position:sticky;top:var(--plugin-header-scroll-padding,0px);z-index:2;margin-top:0;margin-bottom:12px;padding:8px 0;border-bottom:1px solid var(--dsw-alias-border-l2,#8886);background:var(--dsw-alias-bg-base,Canvas);align-items:center}
.dshc-config-card[data-layout=plugins] .dshc-config-save>button[type=submit]{background:var(--dsw-alias-button-primary-fill,Highlight);color:var(--dsw-alias-label-primary-foreground,HighlightText);border-color:transparent}
.dshc-config-save-feedback{flex-basis:100%;font-size:12px}.dshc-config-save-feedback:empty{display:none}.dshc-config-save-feedback p{margin:0}
.dshc-config-item-array>.dshc-config-control{grid-column:1 / -1}
.dshc-config-array{min-width:0}.dshc-config-array>section{border-left:2px solid #8885;padding-left:8px;margin:8px 0}
.dshc-config-panel{border-top:1px solid var(--color-border,#8886);margin-top:24px;padding-top:8px;min-width:0}
.dshc-config-panel h3{font-size:1em}.dshc-config-result,.dshc-config-json{margin-top:12px;overflow-wrap:anywhere;min-width:0}
.dshc-config-result pre,.dshc-config-json pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:420px;overflow:auto;font-size:.9em}
.dshc-config-result img{max-width:100%}.dshc-config-json{border:1px solid var(--color-border,#8886);border-radius:8px;padding:8px}
@media(max-width:480px){.dshc-config-card{padding:8px}.dshc-config-item{gap:8px}.dshc-config-group{padding-left:8px;padding-right:8px}.dshc-config-control input,.dshc-config-control select{min-width:0}}
`;
		function ConfigCard({ view, client, dialogs, layout = "settings", defaultOpen = false, registerSave, onSaved }) {
			const [base, setBase] = react.useState(view);
			const [draft, setDraft] = react.useState(view.value);
			const [dirty, setDirty] = react.useState(false);
			const [busy, setBusy] = react.useState(false);
			const [error, setError] = react.useState("");
			const [errors, setErrors] = react.useState({});
			const [open, setOpen] = react.useState(defaultOpen);
			const form = react.useRef(null);
			const prefix = react.useId();
			const pendingSave = react.useRef(void 0);
			const embedded = /* @__PURE__ */ new Set();
			const collectPanels = (fields) => {
				for (const field of fields) {
					if (field.panel) embedded.add(field.panel);
					if (field.fields) collectPanels(field.fields);
					if (field.item) collectPanels([field.item]);
				}
			};
			collectPanels(view.template.fields);
			const renderPanel = (id, inline = false) => {
				const panel = view.template.panels?.find((item) => item.id === id);
				if (!panel) return null;
				if (!panel.custom) return (0, react_jsx_runtime.jsx)(OperationPanel, {
					pluginId: view.template.id,
					panel,
					client,
					saved: base.revision > view.revision ? base.value : view.value,
					available: view.availableOperations
				}, id);
				const Component = dialogs?.panelComponent(view.template.id, id);
				const field = panel.field;
				const bound = field === void 0 ? {} : {
					value: at(draft, field),
					setValue: (next) => {
						setDraft((current) => setAt(current, field, next));
						setDirty(true);
					}
				};
				return (0, react_jsx_runtime.jsxs)("section", {
					className: inline ? void 0 : "dshc-config-panel",
					"data-config-panel": id,
					children: [
						!inline && (0, react_jsx_runtime.jsx)("h3", { children: panel.title }),
						panel.description && (0, react_jsx_runtime.jsx)("p", {
							className: "dshc-config-help",
							children: panel.description
						}),
						Component ? (0, react_jsx_runtime.jsx)(PanelBoundary, {
							component: Component,
							children: (0, react_jsx_runtime.jsx)(Component, {
								view: base.revision > view.revision ? base : view,
								client,
								...bound
							})
						}) : (0, react_jsx_runtime.jsx)("p", {
							role: "status",
							children: "请启用插件客户端以显示此管理面板。"
						})
					]
				}, id);
			};
			const [, refreshDialogs] = react.useReducer((value) => value + 1, 0);
			react.useEffect(() => dialogs?.subscribe(refreshDialogs), [dialogs]);
			react.useEffect(() => {
				if (!dirty && view.revision >= base.revision) {
					setBase(view);
					setDraft(view.value);
				}
			}, [
				view,
				dirty,
				base.revision
			]);
			react.useLayoutEffect(() => {
				const root = form.current;
				if (!root || !open) return;
				const measure = () => {
					const widths = [...root.querySelectorAll(".dshc-config-label span")].filter((label) => !label.closest(".dshc-config-group-body[aria-hidden=true]")).map((label) => label.getBoundingClientRect().width);
					const width = `${Math.ceil(Math.max(0, ...widths))}px`;
					if (root.style.getPropertyValue("--config-label-width") !== width) root.style.setProperty("--config-label-width", width);
				};
				measure();
				const observer = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(measure);
				root.querySelectorAll(".dshc-config-label span").forEach((label) => observer?.observe(label));
				const groups = typeof MutationObserver === "undefined" ? void 0 : new MutationObserver(() => {
					root.querySelectorAll(".dshc-config-label span").forEach((label) => observer?.observe(label));
					measure();
				});
				groups?.observe(root, {
					subtree: true,
					childList: true,
					characterData: true,
					attributes: true,
					attributeFilter: ["aria-hidden"]
				});
				document.fonts?.addEventListener("loadingdone", measure);
				return () => {
					groups?.disconnect();
					observer?.disconnect();
					document.fonts?.removeEventListener("loadingdone", measure);
				};
			}, [
				open,
				draft,
				view.template
			]);
			const save = () => {
				if (pendingSave.current) return pendingSave.current;
				setBusy(true);
				setError("");
				setErrors({});
				const pending = Promise.resolve().then(async () => {
					try {
						const saved = await client.update(view.template.id, draft, base.revision);
						currentSave.current.dirty = false;
						setBase(saved);
						setDraft(saved.value);
						setDirty(false);
						return true;
					} catch (cause) {
						setError(cause instanceof Error ? cause.message : String(cause));
						if (cause instanceof ConfigError) setErrors(cause.fields);
						return false;
					} finally {
						pendingSave.current = void 0;
						setBusy(false);
					}
				});
				pendingSave.current = pending;
				return pending;
			};
			const currentSave = react.useRef({
				dirty,
				save
			});
			currentSave.current = {
				dirty,
				save
			};
			react.useLayoutEffect(() => registerSave?.(view.template.id, () => currentSave.current), [registerSave, view.template.id]);
			const feedback = (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [dirty && view.revision !== base.revision && (0, react_jsx_runtime.jsx)("p", {
				role: "status",
				children: "配置已有更新；保存前请取消修改以加载最新值。"
			}), error && (0, react_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "dshc-config-error",
				children: error
			})] });
			const actions = (0, react_jsx_runtime.jsxs)("div", {
				className: "dshc-config-actions dshc-config-save",
				children: [
					(0, react_jsx_runtime.jsx)("button", {
						type: "submit",
						title: "Ctrl+S 保存本页全部已修改配置",
						disabled: busy || !dirty,
						children: busy ? "保存中…" : "保存"
					}),
					(0, react_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy,
						onClick: () => {
							const latest = view.revision >= base.revision ? view : base;
							setBase(latest);
							setDraft(latest.value);
							setDirty(false);
							setError("");
							setErrors({});
						},
						children: "取消修改"
					}),
					(0, react_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy,
						onClick: () => {
							setDraft(structuredClone(view.defaults));
							setDirty(true);
						},
						children: "恢复默认值"
					}),
					layout === "plugins" && (0, react_jsx_runtime.jsxs)("div", {
						className: "dshc-config-save-feedback",
						children: [feedback, dirty && !error && view.revision === base.revision && (0, react_jsx_runtime.jsx)("span", {
							role: "status",
							children: "有未保存的修改"
						})]
					})
				]
			});
			return (0, react_jsx_runtime.jsxs)("details", {
				className: "dshc-config-card",
				"data-layout": layout,
				open,
				onToggle: (event) => setOpen(event.currentTarget.open),
				children: [
					(0, react_jsx_runtime.jsx)("summary", { children: view.template.title }),
					view.template.description && (0, react_jsx_runtime.jsx)("p", { children: view.template.description }),
					(0, react_jsx_runtime.jsxs)("div", {
						className: "dshc-config-form",
						ref: form,
						children: [(0, react_jsx_runtime.jsxs)("form", {
							noValidate: true,
							onSubmit: (event) => {
								event.preventDefault();
								save().then((success) => {
									if (success) onSaved?.();
								});
							},
							children: [
								layout === "plugins" && actions,
								(0, react_jsx_runtime.jsx)("fieldset", {
									className: "dshc-config-fields",
									disabled: busy,
									children: (0, react_jsx_runtime.jsx)(Fields, {
										disabled: busy,
										panel: (id) => renderPanel(id, true),
										dialog: (field, path, id) => (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											id,
											disabled: !dialogs?.hasDialog(view.template.id, field.dialog.id, path),
											onClick: () => {
												dialogs.openDialog(view.template.id, field.dialog.id, path).catch((cause) => setError(cause instanceof Error ? cause.message : String(cause)));
											},
											children: field.dialog.label ?? "打开配置弹窗"
										}),
										fields: view.template.fields,
										draft,
										errors,
										prefix,
										change: (path, value) => {
											setDraft((current) => setAt(current, path, value));
											setDirty(true);
										}
									})
								}),
								layout === "settings" && (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [feedback, actions] })
							]
						}), view.template.panels?.filter((panel) => !embedded.has(panel.id)).map((panel) => renderPanel(panel.id))]
					})
				]
			});
		}
		function ConfigPage({ client, ids, groupKey, dialogs, loadModels, layout = "settings" }) {
			const list = configListFor(client);
			const { views, status, error } = react.useSyncExternalStore(list.subscribe, list.getSnapshot);
			const visible = views.filter(({ template }) => (!ids || ids.includes(template.id)) && (!groupKey || groupKey === template.packageName + (template.rowId ? `#${template.rowId}` : "")));
			const [notice, setNotice] = react.useState(void 0);
			const notices = react.useRef(0);
			const saves = react.useRef(/* @__PURE__ */ new Map());
			const savingAll = react.useRef(void 0);
			const saveQueued = react.useRef(false);
			const shortcutHeld = react.useRef(false);
			const notify = react.useCallback((text, success) => setNotice({
				id: ++notices.current,
				text,
				success
			}), []);
			const registerSave = react.useCallback((id, current) => {
				saves.current.set(id, current);
				return () => {
					if (saves.current.get(id) === current) saves.current.delete(id);
				};
			}, []);
			const onSaved = react.useCallback(() => {
				list.refresh();
				if (!savingAll.current) notify("配置已保存", true);
			}, [list, notify]);
			const changedCards = () => [...saves.current].map(([id, current]) => ({
				id,
				action: current()
			})).filter((entry) => entry.action.dirty);
			const saveAll = () => {
				if (savingAll.current) {
					saveQueued.current = true;
					return;
				}
				const changed = changedCards();
				if (!changed.length) {
					notify("没有未保存的配置修改", true);
					return;
				}
				setNotice(void 0);
				saveQueued.current = false;
				savingAll.current = Promise.resolve().then(async () => {
					const outcomes = /* @__PURE__ */ new Map();
					let batch = changed;
					while (batch.length) {
						(await Promise.allSettled(batch.map((entry) => entry.action.save()))).forEach((result, index) => outcomes.set(batch[index].id, result.status === "fulfilled" && result.value));
						if (!saveQueued.current) break;
						saveQueued.current = false;
						batch = changedCards();
					}
					const saved = [...outcomes.values()].filter(Boolean).length;
					const failed = outcomes.size - saved;
					if (saved) list.refresh();
					const text = failed ? `已保存 ${saved} 项配置，${failed} 项保存失败，请检查错误提示` : changedCards().length ? `本次已保存 ${saved} 项配置，仍有新的修改未保存` : `已保存全部 ${saved} 项配置`;
					notify(text, failed === 0);
				}).finally(() => {
					savingAll.current = void 0;
					saveQueued.current = false;
				});
			};
			const keydown = (event) => {
				if (event.defaultPrevented || !saveShortcut(event.nativeEvent) || !(event.target instanceof Element) || !event.target.closest("input,textarea,select,[contenteditable=\"\"],[contenteditable=\"true\"],[contenteditable=\"plaintext-only\"]")) return;
				event.preventDefault();
				event.stopPropagation();
				shortcutHeld.current = true;
				saveAll();
			};
			react.useEffect(() => {
				const repeat = (event) => {
					if (event.repeat && shortcutHeld.current && saveShortcut(event)) {
						event.preventDefault();
						event.stopPropagation();
					}
				};
				const release = () => {
					shortcutHeld.current = false;
				};
				const keyup = (event) => {
					if (event.key.toLowerCase() === "s" || event.key === "Control") release();
				};
				document.addEventListener("keydown", repeat, true);
				document.addEventListener("keyup", keyup, true);
				window.addEventListener("blur", release);
				return () => {
					release();
					document.removeEventListener("keydown", repeat, true);
					document.removeEventListener("keyup", keyup, true);
					window.removeEventListener("blur", release);
				};
			}, []);
			return (0, react_jsx_runtime.jsx)(ConfigModelsContext.Provider, {
				value: loadModels,
				children: (0, react_jsx_runtime.jsxs)("div", {
					className: "dshc-config",
					"aria-keyshortcuts": "Control+S",
					onKeyDownCapture: keydown,
					children: [
						(0, react_jsx_runtime.jsx)("style", {
							"data-dsh-config-css": "",
							children: CONFIG_CSS
						}),
						status === "loading" && (0, react_jsx_runtime.jsx)("p", {
							role: "status",
							children: visible.length ? "正在更新插件配置…" : "正在加载插件配置…"
						}),
						status === "error" && (0, react_jsx_runtime.jsxs)("div", {
							role: "alert",
							children: [(0, react_jsx_runtime.jsxs)("p", { children: ["插件配置加载失败：", error] }), (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: list.refresh,
								children: "重试加载配置"
							})]
						}),
						visible.map((view) => (0, react_jsx_runtime.jsx)(ConfigCard, {
							view,
							client,
							dialogs,
							layout,
							defaultOpen: layout === "plugins" && visible.length === 1,
							registerSave,
							onSaved
						}, view.template.id)),
						status === "ready" && !visible.length && (0, react_jsx_runtime.jsx)("p", { children: "暂无已注册的插件配置。" }),
						notice && (0, react_jsx_runtime.jsx)(ConfigToast, {
							text: notice.text,
							success: notice.success,
							onDone: () => setNotice((current) => current?.id === notice.id ? void 0 : current)
						}, notice.id)
					]
				})
			});
		}
		// node_modules/.pnpm/@dsh-plugin+dsh-config-api@0.1.1_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@dsh-plugin/dsh-config-api/lib/client/mount.js
		function deriveSlug(packageName) {
			return (packageName.includes("/") ? packageName.slice(packageName.indexOf("/") + 1) : packageName) || packageName;
		}
		/**
		* Synchronously register a plugin's config page into DSH's native
		* `plugins.bundle.config` or `plugins.row.config` slot.
		*
		* Performs ZERO network calls and opens ZERO SSE streams during startup; data
		* fetching and SSE subscription happen lazily only while `<ConfigPage>` is mounted.
		*/
		function mountPluginConfig(ctx, options) {
			const scope = ownedScope(ctx);
			const routeKey = options.id ?? deriveSlug(options.packageName);
			const prefix = options.prefix ?? defaultConfigRoutePrefix(routeKey);
			const client = createConfigClient(typeof window !== "undefined" && typeof window.fetch === "function" ? window.fetch.bind(window) : globalThis.fetch.bind(globalThis), typeof EventSource !== "undefined" ? (url) => new EventSource(url) : void 0, prefix);
			scope.add(() => client.dispose());
			const loadModels = createConfigModelSource(ctx);
			const dialogs = createConfigDialogs(client);
			scope.add(() => dialogs.dispose());
			for (const dialog of options.dialogs ?? []) {
				const configId = dialog.configId ?? options.id;
				if (!configId) throw new Error("[dsh-config-api] dialog registration requires configId or options.id");
				dialogs.registerDialog(ctx, {
					...dialog,
					configId
				});
			}
			for (const panel of options.panels ?? []) {
				const configId = panel.configId ?? options.id;
				if (!configId) throw new Error("[dsh-config-api] panel registration requires configId or options.id");
				dialogs.registerPanel(ctx, {
					...panel,
					configId
				});
			}
			const slots = ctx.slots ?? ctx.get?.("slots");
			if (slots && typeof slots.inject === "function" && typeof slots.register === "function") {
				const slotName = options.rowId ? "plugins.row.config" : "plugins.bundle.config";
				const slotKey = options.rowId ? `${options.packageName}#${options.rowId}` : options.packageName;
				const ids = options.ids ?? (options.id ? [options.id] : void 0);
				const groupKey = ids ? void 0 : slotKey;
				const label = options.label ?? (() => "插件配置");
				const offSlot = slots.inject(slotName, () => slots.register({
					name: slotName,
					id: `dsh-config:${routeKey}`,
					key: slotKey,
					label,
					order: options.order ?? 40,
					inject: () => ({})
				}, (props) => {
					if (props?.view === "summary") return null;
					return (0, react_jsx_runtime.jsx)(ConfigPage, {
						client,
						ids,
						groupKey,
						dialogs,
						loadModels,
						layout: "plugins"
					});
				}));
				if (typeof offSlot === "function") scope.add(offSlot);
			}
			return {
				client,
				dialogs,
				dispose: scope.dispose
			};
		}
		// src/portable.ts
		/**
		* 配置的可移植文档：导出文本、导入解析与缺省语义。
		*
		* 导出的文档同时是导入的合法输入，因此格式只有一份定义。解析器面向用户粘贴
		* 或选择的外部文件，任何不认识的字段、缺失的必填字段或类型不符都必须定位到
		* 具体路径后报错，不做静默丢弃——静默丢弃会让用户以为导入成功，实际少了条目。
		*/
		/** 文档所属插件，用于在导入时拒绝别的插件的配置。 */
		const PORTABLE_PLUGIN = "@dsh-plugin/dsh-subagent-intro";
		/** 默认的子代理创建工具名；导入时缺失该字段即取此值，与 schema 默认值一致。 */
		const DEFAULT_TOOL_NAMES = ["subagent", "subagent_fork"];
		/** 配置主体允许的字段。 */
		const CONFIG_KEYS = /* @__PURE__ */ new Set([
			"toolNames",
			"intro",
			"announce",
			"models"
		]);
		/** 带标识的文档外壳允许的字段。 */
		const DOCUMENT_KEYS = /* @__PURE__ */ new Set([
			"plugin",
			"version",
			"exportedAt",
			"config"
		]);
		/** 单条模型介绍允许的字段。 */
		const MODEL_KEYS = /* @__PURE__ */ new Set([
			"model",
			"provider",
			"name",
			"ability",
			"scenario",
			"timing"
		]);
		/** 解析失败的载体：内部抛出，在 {@link parsePortable} 边界转成结果对象。 */
		var PortableParseError = class extends Error {};
		/**
		* 生成可导入的配置文档。
		*
		* @param config - 待导出的完整配置。
		* @param exportedAt - 导出时刻，由调用方提供以保证函数输出只取决于入参。
		* @returns 带两空格缩进的 JSON 文本，结尾带换行。
		*/
		function serializePortable(config, exportedAt) {
			const models = config.models.map((model) => {
				const entry = { model: model.model };
				if ((model.provider ?? "").trim() !== "") entry.provider = model.provider;
				if ((model.name ?? "").trim() !== "") entry.name = model.name;
				entry.ability = model.ability;
				entry.scenario = model.scenario;
				entry.timing = model.timing;
				return entry;
			});
			const document = {
				plugin: PORTABLE_PLUGIN,
				version: 1,
				exportedAt,
				config: {
					toolNames: [...config.toolNames],
					intro: config.intro,
					announce: config.announce,
					models
				}
			};
			return `${JSON.stringify(document, null, 2)}\n`;
		}
		/**
		* 解析导入文本。
		*
		* 接受两种形态，按根对象是否含 `config` 键区分：含 `config` 的是完整文档，此时
		* `plugin` 与 `version` 必须存在并匹配；不含的是裸配置对象，必须至少给出一个配置
		* 字段——空对象按整体替换会静默清空全部内容，因此视为无效输入。两种形态里缺失的
		* 可选字段都取默认值（与 schema 默认值一致），未知字段一律视为错误。
		*
		* @param text - 剪贴板文本或文件内容。
		* @returns 解析结果；失败时 `error` 说明具体到哪个字段。
		*/
		function parsePortable(text) {
			try {
				return {
					ok: true,
					config: readDocument(text)
				};
			} catch (error) {
				if (error instanceof PortableParseError) return {
					ok: false,
					error: error.message
				};
				throw error;
			}
		}
		/** 解析文档主体。 */
		function readDocument(text) {
			const source = text.replace(/^\uFEFF/, "");
			let raw;
			try {
				raw = JSON.parse(source);
			} catch (error) {
				throw new PortableParseError(`不是合法的 JSON：${describeError$1(error)}`);
			}
			if (!isPlainObject(raw)) throw new PortableParseError(`根节点必须是对象，实际是${describe(raw)}`);
			const wrapped = "config" in raw;
			if (!wrapped && ![...CONFIG_KEYS].some((key) => key in raw)) throw new PortableParseError("配置对象至少要包含 toolNames、intro、announce、models 中的一个字段");
			const body = wrapped ? unwrapDocument(raw) : raw;
			rejectUnknownKeys(body, CONFIG_KEYS, "配置中", "toolNames、intro、announce、models");
			return {
				toolNames: readToolNames(body.toolNames),
				intro: body.intro === void 0 ? "" : requireString(body.intro, "intro"),
				announce: body.announce === void 0 ? true : requireBoolean(body.announce, "announce"),
				models: body.models === void 0 ? [] : readModels(body.models)
			};
		}
		/** 校验文档外壳并取出配置主体。 */
		function unwrapDocument(document) {
			rejectUnknownKeys(document, DOCUMENT_KEYS, "文档中", "plugin、version、exportedAt、config");
			const plugin = requireString(document.plugin, "plugin");
			if (plugin !== "@dsh-plugin/dsh-subagent-intro") throw new PortableParseError(`文档属于 "${plugin}"，不是 ${PORTABLE_PLUGIN} 的配置`);
			const version = requireNumber(document.version, "version");
			if (version !== 1) throw new PortableParseError(`文档版本 ${version} 不受支持，当前只接受版本 1`);
			if (document.exportedAt !== void 0) requireString(document.exportedAt, "exportedAt");
			if (!isPlainObject(document.config)) throw new PortableParseError(`字段 "config" 必须是对象，实际是${describe(document.config)}`);
			return document.config;
		}
		/** 读取工具名列表。 */
		function readToolNames(value) {
			if (value === void 0) return [...DEFAULT_TOOL_NAMES];
			if (!Array.isArray(value)) throw new PortableParseError(`字段 "toolNames" 必须是字符串数组，实际是${describe(value)}`);
			return value.map((entry, index) => requireString(entry, `toolNames[${index}]`));
		}
		/** 读取模型条目。 */
		function readModels(value) {
			if (!Array.isArray(value)) throw new PortableParseError(`字段 "models" 必须是数组，实际是${describe(value)}`);
			return value.map((entry, index) => {
				const at = `models[${index}]`;
				if (!isPlainObject(entry)) throw new PortableParseError(`字段 "${at}" 必须是对象，实际是${describe(entry)}`);
				rejectUnknownKeys(entry, MODEL_KEYS, `字段 "${at}" 中`, "model、provider、name、ability、scenario、timing");
				const model = {
					model: requireString(entry.model, `${at}.model`),
					ability: requireString(entry.ability, `${at}.ability`),
					scenario: requireString(entry.scenario, `${at}.scenario`),
					timing: requireString(entry.timing, `${at}.timing`)
				};
				const provider = entry.provider === void 0 ? "" : requireString(entry.provider, `${at}.provider`);
				const name = entry.name === void 0 ? "" : requireString(entry.name, `${at}.name`);
				if (provider.trim() !== "") model.provider = provider;
				if (name.trim() !== "") model.name = name;
				return model;
			});
		}
		/** 拒绝未声明的字段，避免拼写错误被当作缺省值放过。 */
		function rejectUnknownKeys(record, allowed, where, expected) {
			const unknown = Object.keys(record).find((key) => !allowed.has(key));
			if (unknown !== void 0) throw new PortableParseError(`${where}包含未知字段 "${unknown}"，可用字段：${expected}`);
		}
		/** 校验必填字符串字段。 */
		function requireString(value, path) {
			if (typeof value !== "string") throw new PortableParseError(`字段 "${path}" 必须是字符串，实际是${describe(value)}`);
			return value;
		}
		/** 校验布尔字段。 */
		function requireBoolean(value, path) {
			if (typeof value !== "boolean") throw new PortableParseError(`字段 "${path}" 必须是布尔值，实际是${describe(value)}`);
			return value;
		}
		/** 校验数字字段。 */
		function requireNumber(value, path) {
			if (typeof value !== "number" || !Number.isFinite(value)) throw new PortableParseError(`字段 "${path}" 必须是数字，实际是${describe(value)}`);
			return value;
		}
		/** 判定是否为 JSON 对象（排除 null、数组与其他对象）。 */
		function isPlainObject(value) {
			return typeof value === "object" && value !== null && !Array.isArray(value);
		}
		/** 把任意值描述成中文类型名，用于拼错误信息。 */
		function describe(value) {
			if (value === void 0) return "缺失";
			if (value === null) return "null";
			if (Array.isArray(value)) return "数组";
			if (typeof value === "object") return "对象";
			if (typeof value === "string") return "字符串";
			if (typeof value === "number") return "数字";
			if (typeof value === "boolean") return "布尔值";
			return typeof value;
		}
		/** 提取 JSON 语法错误的原始说明。 */
		function describeError$1(error) {
			return error instanceof Error ? error.message : String(error);
		}
		// src/client/index.tsx
		const CONFIG_ID = "dsh-subagent-intro";
		const SAVE_DELAY = 400;
		const FILE_PREFIX = "subagent-intro";
		const EMPTY_MODEL = {
			model: "",
			provider: "",
			name: "",
			ability: "",
			scenario: "",
			timing: ""
		};
		const name = "@dsh-plugin/dsh-subagent-intro";
		const inject = ["slots"];
		/** 将编辑区挂到配置卡片，并从宿主模型目录提供可选条目。 */
		function apply(ctx) {
			const slots = ctx.get("slots");
			const clientCtx = {
				...slots ? { slots } : {},
				get: (key) => ctx.get(key),
				inject: (names, cb) => ctx.inject(names, (scope) => cb({
					get: (key) => scope.get(key),
					effect: (fn) => scope.effect(() => fn() ?? (() => {}))
				})),
				effect: (fn) => ctx.effect(() => fn() ?? (() => {}))
			};
			const loadModels = createConfigModelSource(clientCtx);
			const loadCatalog = async () => {
				return (await loadModels(new AbortController().signal)).groups.flatMap((group) => group.models.map((model) => ({
					provider: group.id,
					providerName: group.name,
					id: model.id,
					name: model.name
				})));
			};
			mountPluginConfig(clientCtx, {
				id: CONFIG_ID,
				packageName: name,
				panels: [{
					id: "editor",
					component: ({ view, client }) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SubagentIntroSettings, {
						snapshot: view,
						client,
						loadCatalog
					})
				}]
			});
		}
		function toDraft(config) {
			return {
				toolNames: [...config.toolNames],
				intro: config.intro,
				announce: config.announce,
				models: config.models.map((model) => ({
					...model,
					provider: model.provider ?? "",
					name: model.name ?? ""
				}))
			};
		}
		/**
		* 导入预览文案：在写入前说明这次替换的规模，避免一次误粘贴直接清空条目。
		*
		* @param config - 已解析的导入内容。
		* @returns 一行用分号分隔的摘要。
		*/
		function describeImport(config) {
			const ids = config.models.map((model) => model.model.trim()).filter((id) => id !== "");
			return [
				config.models.length === 0 ? "无模型条目" : `${config.models.length} 条模型条目（${ids.length === 0 ? "模型 id 均为空" : ids.join("、")}）`,
				config.intro.trim() === "" ? "总述为空" : `总述 ${config.intro.length} 字`,
				config.toolNames.length === 0 ? "工具名列表为空，本段将不再注入" : `工具名 ${config.toolNames.join("、")}`,
				`适用声明头${config.announce ? "开启" : "关闭"}`
			].join("；");
		}
		/** 下载文件名中的时间戳：本地时间，精确到秒。 */
		function timeStamp(date) {
			const pad = (value) => String(value).padStart(2, "0");
			return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
		}
		/** 触发一次浏览器下载，等浏览器取走 blob 后释放对象 URL。 */
		function downloadFile(name, text) {
			const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
			const anchor = document.createElement("a");
			anchor.href = url;
			anchor.download = name;
			anchor.style.display = "none";
			document.body.append(anchor);
			anchor.click();
			anchor.remove();
			window.setTimeout(() => {
				URL.revokeObjectURL(url);
			}, 0);
		}
		/** 写入剪贴板；页面未提供剪贴板接口时抛出带原因的错误。 */
		async function writeClipboard(text) {
			const clipboard = navigator.clipboard;
			if (clipboard === void 0 || typeof clipboard.writeText !== "function") throw new Error("当前页面没有可用的剪贴板写入接口");
			await clipboard.writeText(text);
		}
		/** 读取剪贴板文本；接口缺失同样抛出带原因的错误。 */
		async function readClipboard() {
			const clipboard = navigator.clipboard;
			if (clipboard === void 0 || typeof clipboard.readText !== "function") throw new Error("当前页面没有可用的剪贴板读取接口");
			return await clipboard.readText();
		}
		/** 取出异常的可读说明。 */
		function describeError(error) {
			return error instanceof Error ? error.message : String(error);
		}
		/**
		* 页面根容器样式。
		*
		* 宽度交给宿主容器决定，自设 maxWidth
		* 会在宽屏下留下一大片空白，也会让长文本字段过早截断。
		*/
		const pageStyle = {
			display: "flex",
			flexDirection: "column",
			gap: 16,
			width: "100%",
			minWidth: 0,
			color: "var(--dsw-alias-label-primary)"
		};
		const introStyle = {
			margin: 0,
			fontSize: 13,
			lineHeight: "20px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		/** 卡片容器。 */
		const cardStyle = {
			display: "flex",
			flexDirection: "column",
			gap: 10,
			padding: 12,
			border: "0.5px solid var(--dsw-alias-border-l2)",
			borderRadius: "var(--dsw-radius-lg)",
			background: "var(--dsw-alias-bg-layer-1)"
		};
		/** 字段栅格：窄屏自动折行，宽屏铺满可用宽度。 */
		const gridStyle = {
			display: "grid",
			gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
			gap: 10
		};
		/** 长文本字段独占整行：能力、场景、适用时机的文字通常远超一行。 */
		const fullRowStyle = { gridColumn: "1 / -1" };
		const labelStyle = {
			display: "flex",
			flexDirection: "column",
			gap: 4,
			fontSize: 12,
			lineHeight: "18px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		const inputStyle = {
			width: "100%",
			boxSizing: "border-box",
			height: 32,
			padding: "0 10px",
			font: "inherit",
			fontSize: 13,
			color: "var(--dsw-alias-label-primary)",
			background: "var(--dsw-alias-bg-base)",
			border: "0.5px solid var(--dsw-alias-border-l3)",
			borderRadius: "var(--dsw-radius-md)"
		};
		const textareaStyle = {
			...inputStyle,
			height: "auto",
			minHeight: 96,
			padding: "8px 10px",
			lineHeight: "20px",
			resize: "vertical"
		};
		/** 多行输入框：高度由内容决定，可手工拖高。 */
		const multilineStyle = {
			...inputStyle,
			height: "auto",
			minHeight: 56,
			padding: "6px 10px",
			lineHeight: "20px",
			resize: "vertical"
		};
		const buttonStyle = {
			height: 30,
			padding: "0 12px",
			font: "inherit",
			fontSize: 13,
			color: "var(--dsw-alias-label-primary)",
			background: "var(--dsw-alias-bg-module-platform)",
			border: "0.5px solid var(--dsw-alias-border-l3)",
			borderRadius: "var(--dsw-radius-md)",
			cursor: "pointer"
		};
		const rowStyle = {
			display: "flex",
			alignItems: "center",
			gap: 8,
			flexWrap: "wrap"
		};
		const cardHeadStyle = {
			...rowStyle,
			justifyContent: "space-between"
		};
		const cardTitleStyle = {
			margin: 0,
			fontSize: 13,
			fontWeight: 500,
			lineHeight: "20px"
		};
		const listStyle = {
			display: "flex",
			flexDirection: "column",
			gap: 10,
			margin: 0,
			padding: 0,
			listStyle: "none"
		};
		const statusStyle = {
			margin: 0,
			fontSize: 12,
			lineHeight: "18px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		/** 选择器字段容器：作为弹出层的定位基准。 */
		const pickerFieldStyle = {
			position: "relative",
			display: "flex",
			flexDirection: "column",
			gap: 4,
			minWidth: 0
		};
		/** 字段标签文字，与 TextField 的标签外观保持一致。 */
		const labelTextStyle = {
			fontSize: 12,
			lineHeight: "18px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		/** 输入框与按钮同一行；按钮不得被压缩，否则文字会竖排换行。 */
		const pickerRowStyle = {
			display: "flex",
			alignItems: "center",
			gap: 6,
			minWidth: 0
		};
		/** 选择器内的输入框：可收缩以让出按钮宽度，避免横向溢出或把按钮挤扁。 */
		const pickerInputStyle = {
			...inputStyle,
			flex: "1 1 auto",
			minWidth: 0
		};
		const pickerButtonStyle = {
			...buttonStyle,
			flexShrink: 0,
			minWidth: 56,
			whiteSpace: "nowrap"
		};
		/** 候选弹出层：脱离文档流，覆盖在下方内容之上。 */
		const pickerPopoverStyle = {
			position: "absolute",
			top: "calc(100% + 4px)",
			left: 0,
			right: 0,
			zIndex: 30,
			display: "flex",
			flexDirection: "column",
			gap: 2,
			padding: 4,
			maxHeight: 260,
			overflowY: "auto",
			border: "0.5px solid var(--dsw-alias-border-l2)",
			borderRadius: "var(--dsw-radius-md)",
			background: "var(--dsw-alias-bg-layer-1)",
			boxShadow: "var(--dsw-shadow-lv3)"
		};
		/** 单条候选：名称一行、provider/id 一行，超长各自截断。 */
		const pickerItemStyle = {
			display: "flex",
			flexDirection: "column",
			gap: 2,
			width: "100%",
			padding: "6px 8px",
			font: "inherit",
			textAlign: "left",
			color: "var(--dsw-alias-label-primary)",
			background: "transparent",
			border: "none",
			borderRadius: "var(--dsw-radius-sm)",
			cursor: "pointer"
		};
		const pickerItemActiveStyle = { background: "var(--dsw-alias-interactive-bg-hover)" };
		const pickerItemNameStyle = {
			fontSize: 13,
			lineHeight: "18px",
			overflow: "hidden",
			textOverflow: "ellipsis",
			whiteSpace: "nowrap"
		};
		const pickerItemMetaStyle = {
			fontSize: 12,
			lineHeight: "16px",
			color: "var(--dsw-alias-label-tertiary)",
			overflow: "hidden",
			textOverflow: "ellipsis",
			whiteSpace: "nowrap"
		};
		const pickerHintStyle = {
			fontSize: 12,
			lineHeight: "18px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		/** 单行文本输入，标签包裹以免依赖 id 生成。 */
		/**
		* 模型 id 选择器：可下拉挑选宿主已注册的模型，也可直接手工输入。
		*
		* 目录里没有的模型（例如只在子代理侧配置的路由）仍允许填写，因此控件是
		* 输入框 + 候选列表，而不是必须从列表中选择的 select。
		*/
		function ModelPicker(props) {
			const [open, setOpen] = (0, react.useState)(false);
			const [active, setActive] = (0, react.useState)(-1);
			const container = (0, react.useRef)(null);
			const options = (props.catalog ?? []).filter((model) => {
				const keyword = props.value.trim().toLowerCase();
				if (keyword === "") return true;
				return model.id.toLowerCase().includes(keyword) || model.name.toLowerCase().includes(keyword) || model.provider.toLowerCase().includes(keyword);
			}).slice(0, 40);
			const choose = (model) => {
				props.onPick(model);
				setOpen(false);
				setActive(-1);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				ref: container,
				style: pickerFieldStyle,
				onBlur: (event) => {
					const next = event.relatedTarget;
					if (next instanceof Node && container.current?.contains(next) === true) return;
					setOpen(false);
					setActive(-1);
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: labelTextStyle,
						children: "模型 id（model）"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						style: pickerRowStyle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "text",
							style: pickerInputStyle,
							value: props.value,
							disabled: props.disabled,
							placeholder: "例如 deepseek-flash",
							"aria-expanded": open,
							"aria-autocomplete": "list",
							onChange: (event) => {
								props.onChange(event.currentTarget.value);
								setOpen(true);
								setActive(-1);
							},
							onFocus: () => {
								setOpen(true);
							},
							onKeyDown: (event) => {
								if (event.key === "Escape") {
									setOpen(false);
									return;
								}
								if (event.key === "ArrowDown" || event.key === "ArrowUp") {
									if (options.length === 0) return;
									event.preventDefault();
									setOpen(true);
									const delta = event.key === "ArrowDown" ? 1 : -1;
									setActive((current) => {
										const next = current + delta;
										if (next < 0) return options.length - 1;
										if (next >= options.length) return 0;
										return next;
									});
									return;
								}
								if (event.key === "Enter") {
									const picked = options[active];
									if (!open || picked === void 0) return;
									event.preventDefault();
									choose(picked);
								}
							}
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							style: pickerButtonStyle,
							disabled: props.disabled || props.catalog === null && props.catalogError === null,
							title: props.catalogError !== null ? `模型目录不可用：${props.catalogError}` : props.catalog === null ? "模型目录尚未就绪" : "从已注册模型中选择",
							"aria-haspopup": "listbox",
							"aria-expanded": open,
							onClick: () => {
								setOpen((value) => !value);
								setActive(-1);
							},
							children: "选择"
						})]
					}),
					open && options.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: pickerPopoverStyle,
						role: "listbox",
						children: options.map((model, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "option",
							"aria-selected": index === active,
							style: {
								...pickerItemStyle,
								...index === active ? pickerItemActiveStyle : {}
							},
							onMouseEnter: () => {
								setActive(index);
							},
							onClick: () => {
								choose(model);
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: pickerItemNameStyle,
								children: model.name
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								style: pickerItemMetaStyle,
								children: [
									model.provider,
									"/",
									model.id
								]
							})]
						}, `${model.provider}/${model.id}`))
					}),
					open && props.catalog !== null && options.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: pickerHintStyle,
						children: "没有匹配的已注册模型，可直接输入模型 id。"
					}),
					props.catalogError !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						style: pickerHintStyle,
						children: [
							"模型目录不可用（",
							props.catalogError,
							"），可直接输入模型 id。"
						]
					})
				]
			});
		}
		function TextField(props) {
			const style = {
				...props.multiline === true ? multilineStyle : inputStyle,
				...props.fullRow === true ? fullRowStyle : {}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
				style: labelStyle,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: props.label }), props.multiline === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
					style,
					value: props.value,
					disabled: props.disabled,
					placeholder: props.placeholder,
					onChange: (event) => {
						props.onChange(event.currentTarget.value);
					}
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					type: "text",
					style,
					value: props.value,
					disabled: props.disabled,
					placeholder: props.placeholder,
					onChange: (event) => {
						props.onChange(event.currentTarget.value);
					}
				})]
			});
		}
		function SubagentIntroSettings({ snapshot, client, loadCatalog }) {
			const [catalog, setCatalog] = (0, react.useState)(null);
			const [catalogError, setCatalogError] = (0, react.useState)(null);
			(0, react.useEffect)(() => {
				let cancelled = false;
				loadCatalog().then((models) => {
					if (!cancelled) setCatalog(models);
				}, (error) => {
					if (cancelled) return;
					setCatalogError(error instanceof Error ? error.message : String(error));
					console.error("[@dsh-plugin/dsh-subagent-intro] 读取模型目录失败", error);
				});
				return () => {
					cancelled = true;
				};
			}, [loadCatalog]);
			const [lastSaved, setLastSaved] = (0, react.useState)(snapshot);
			const [override, setOverride] = (0, react.useState)(null);
			const [save, setSave] = (0, react.useState)({ kind: "idle" });
			const [note, setNote] = (0, react.useState)(null);
			const [staged, setStaged] = (0, react.useState)(null);
			const [applying, setApplying] = (0, react.useState)(false);
			const fileInput = (0, react.useRef)(null);
			const timer = (0, react.useRef)(null);
			const pending = (0, react.useRef)(null);
			const writes = (0, react.useRef)(Promise.resolve(true));
			const mounted = (0, react.useRef)(true);
			const current = lastSaved.revision > snapshot.revision ? lastSaved : snapshot;
			const external = current.value;
			const view = override ?? toDraft(external);
			const disabled = applying;
			const cancelTimer = (0, react.useCallback)(() => {
				if (timer.current !== null) {
					window.clearTimeout(timer.current);
					timer.current = null;
				}
			}, []);
			const commit = (0, react.useCallback)(() => {
				cancelTimer();
				const batch = pending.current;
				if (batch === null) return Promise.resolve(false);
				const draft = batch.draft;
				const write = writes.current.then(async () => {
					if (pending.current !== batch) return false;
					if (mounted.current) setSave({ kind: "saving" });
					try {
						const saved = await client.update(CONFIG_ID, {
							...draft,
							models: draft.models.map((model) => ({
								...model,
								name: model.name.trim() === "" ? "" : model.name,
								provider: model.provider.trim() === "" ? "" : model.provider
							}))
						}, batch.revision);
						batch.revision = saved.revision;
						if (mounted.current) setLastSaved(saved);
						if (batch.draft === draft) {
							pending.current = null;
							if (mounted.current) {
								setOverride(null);
								setSave({ kind: "saved" });
							}
						}
						return true;
					} catch (error) {
						const reason = describeError(error);
						console.error("[@dsh-plugin/dsh-subagent-intro] 配置写入失败", error);
						if (mounted.current) try {
							const latest = await client.read(CONFIG_ID);
							if (mounted.current) setLastSaved(latest);
						} catch (readError) {
							console.error("[@dsh-plugin/dsh-subagent-intro] 重新读取配置失败", readError);
						}
						cancelTimer();
						pending.current = null;
						if (mounted.current) {
							setOverride(null);
							setSave({
								kind: "failed",
								reason
							});
						}
						return false;
					}
				});
				writes.current = write;
				return write;
			}, [cancelTimer, client]);
			(0, react.useEffect)(() => {
				mounted.current = true;
				return () => {
					mounted.current = false;
					if (timer.current !== null) commit();
				};
			}, [commit]);
			const edit = (change) => {
				const batch = pending.current ?? {
					revision: current.revision,
					draft: view
				};
				batch.draft = change(batch.draft);
				pending.current = batch;
				setOverride(batch.draft);
			};
			const update = (change, immediate = false) => {
				edit(change);
				if (immediate) commit();
				else {
					cancelTimer();
					timer.current = window.setTimeout(() => {
						commit();
					}, SAVE_DELAY);
				}
			};
			const updateIntro = (intro) => {
				update((draft) => ({
					...draft,
					intro
				}));
			};
			const updateModel = (index, field, text) => {
				update((draft) => ({
					...draft,
					models: draft.models.map((model, at) => at === index ? {
						...model,
						[field]: text
					} : model)
				}));
			};
			const pickModel = (index, picked) => {
				update((draft) => ({
					...draft,
					models: draft.models.map((model, at) => at === index ? {
						...model,
						model: picked.id,
						provider: picked.provider,
						name: model.name.trim() === "" ? picked.name : model.name
					} : model)
				}), true);
			};
			const addModel = () => {
				update((draft) => ({
					...draft,
					models: [...draft.models, { ...EMPTY_MODEL }]
				}), true);
			};
			const removeModel = (index) => {
				update((draft) => ({
					...draft,
					models: draft.models.filter((_model, at) => at !== index)
				}), true);
			};
			const moveModel = (index, delta) => {
				const target = index + delta;
				if (target < 0 || target >= view.models.length) return;
				update((draft) => {
					const models = [...draft.models];
					const [moved] = models.splice(index, 1);
					models.splice(target, 0, moved);
					return {
						...draft,
						models
					};
				}, true);
			};
			const updateToolName = (index, text) => {
				update((draft) => ({
					...draft,
					toolNames: draft.toolNames.map((toolName, at) => at === index ? text : toolName)
				}));
			};
			const addToolName = () => {
				update((draft) => ({
					...draft,
					toolNames: [...draft.toolNames, ""]
				}), true);
			};
			const removeToolName = (index) => {
				update((draft) => ({
					...draft,
					toolNames: draft.toolNames.filter((_toolName, at) => at !== index)
				}), true);
			};
			const toggleAnnounce = (announce) => {
				update((draft) => ({
					...draft,
					announce
				}), true);
			};
			const exportText = () => serializePortable(view, (/* @__PURE__ */ new Date()).toISOString());
			const copyConfig = async () => {
				try {
					await writeClipboard(exportText());
					if (mounted.current) setNote({
						tone: "success",
						text: "配置已复制到剪贴板。"
					});
				} catch (error) {
					console.error("[@dsh-plugin/dsh-subagent-intro] 写入剪贴板失败", error);
					if (!mounted.current) return;
					setNote({
						tone: "error",
						text: `复制失败：${describeError(error)}。可以改用「下载 JSON 文件」。`
					});
				}
			};
			const saveConfig = () => {
				const fileName = `${FILE_PREFIX}-${timeStamp(/* @__PURE__ */ new Date())}.json`;
				try {
					downloadFile(fileName, exportText());
					setNote({
						tone: "success",
						text: `已下载 ${fileName}。`
					});
				} catch (error) {
					console.error("[@dsh-plugin/dsh-subagent-intro] 生成下载失败", error);
					setNote({
						tone: "error",
						text: `下载失败：${describeError(error)}`
					});
				}
			};
			/** 解析一段导入文本；解析失败时清掉上一份待确认项，避免误应用旧内容。 */
			const stageImport = (text, source) => {
				const result = parsePortable(text);
				if (!result.ok) {
					console.warn(`[@dsh-plugin/dsh-subagent-intro] 无法解析${source}中的配置：${result.error}`);
					setStaged(null);
					setNote({
						tone: "error",
						text: `无法解析来源（${source}）中的配置：${result.error}`
					});
					return;
				}
				setStaged({
					config: result.config,
					source
				});
				setNote(null);
			};
			const importFromClipboard = async () => {
				try {
					const text = await readClipboard();
					if (!mounted.current) return;
					if (text.trim() === "") {
						setNote({
							tone: "error",
							text: "剪贴板里没有文本内容。"
						});
						return;
					}
					stageImport(text, "剪贴板");
				} catch (error) {
					console.error("[@dsh-plugin/dsh-subagent-intro] 读取剪贴板失败", error);
					if (!mounted.current) return;
					setNote({
						tone: "error",
						text: `读取剪贴板失败：${describeError(error)}。可以改用「选择 JSON 文件」。`
					});
				}
			};
			const importFromFile = async (event) => {
				const input = event.currentTarget;
				const file = input.files?.[0];
				if (file === void 0) {
					console.warn("[@dsh-plugin/dsh-subagent-intro] 文件选择事件没有携带文件");
					return;
				}
				let text;
				try {
					text = await file.text();
				} catch (error) {
					console.error("[@dsh-plugin/dsh-subagent-intro] 读取导入文件失败", error);
					if (mounted.current) setNote({
						tone: "error",
						text: `读取文件失败：${describeError(error)}`
					});
					return;
				} finally {
					input.value = "";
				}
				if (!mounted.current) return;
				stageImport(text, `文件「${file.name}」`);
			};
			const applyImport = async () => {
				if (staged === null || applying) return;
				edit(() => toDraft(staged.config));
				setApplying(true);
				const accepted = await commit();
				if (mounted.current) setApplying(false);
				if (!mounted.current) return;
				if (accepted) {
					setStaged(null);
					setNote({
						tone: "success",
						text: "已应用导入的配置。"
					});
				} else setNote({
					tone: "error",
					text: "导入未写入：宿主拒绝了这次写入或写入失败，原因见页面上方的保存状态。"
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: pageStyle,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: introStyle,
						children: "修改会自动保存到当前 profile。下一轮请求使用更新后的子代理介绍。"
					}) }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SaveStatus, { state: save }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						style: {
							...labelStyle,
							gap: 6
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "总述（intro）" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
							style: textareaStyle,
							value: view.intro,
							disabled,
							placeholder: "留空表示不输出总述。",
							onChange: (event) => {
								updateIntro(event.currentTarget.value);
							}
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						style: cardStyle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							style: cardHeadStyle,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h3", {
								style: cardTitleStyle,
								children: [
									"模型介绍条目（",
									view.models.length,
									"）"
								]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								style: buttonStyle,
								disabled,
								onClick: addModel,
								children: "新增条目"
							})]
						}), view.models.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							style: statusStyle,
							children: "还没有条目。子代理介绍至少需要一条模型条目才会注入。"
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
							style: listStyle,
							children: view.models.map((model, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
								style: cardStyle,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: cardHeadStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h4", {
										style: cardTitleStyle,
										children: ["条目 ", index + 1]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										style: rowStyle,
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												style: buttonStyle,
												disabled: disabled || index === 0,
												onClick: () => {
													moveModel(index, -1);
												},
												children: "上移"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												style: buttonStyle,
												disabled: disabled || index === view.models.length - 1,
												onClick: () => {
													moveModel(index, 1);
												},
												children: "下移"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												style: buttonStyle,
												disabled,
												onClick: () => {
													removeModel(index);
												},
												children: "删除"
											})
										]
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: gridStyle,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelPicker, {
											value: model.model,
											disabled,
											catalog,
											catalogError,
											onChange: (text) => {
												updateModel(index, "model", text);
											},
											onPick: (picked) => {
												pickModel(index, picked);
											}
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextField, {
											label: "provider（可选）",
											value: model.provider,
											disabled,
											placeholder: "例如 mclans-deepseek",
											onChange: (text) => {
												updateModel(index, "provider", text);
											}
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextField, {
											label: "展示名（name，可选）",
											value: model.name,
											disabled,
											placeholder: "留空则使用模型 id",
											onChange: (text) => {
												updateModel(index, "name", text);
											}
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextField, {
											label: "能力（ability）",
											value: model.ability,
											disabled,
											multiline: true,
											fullRow: true,
											placeholder: "例如：强推理与复杂编码，擅长长链路重构",
											onChange: (text) => {
												updateModel(index, "ability", text);
											}
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextField, {
											label: "场景（scenario）",
											value: model.scenario,
											disabled,
											multiline: true,
											fullRow: true,
											placeholder: "例如：高难度代码改造、架构评审",
											onChange: (text) => {
												updateModel(index, "scenario", text);
											}
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TextField, {
											label: "适用时机（timing）",
											value: model.timing,
											disabled,
											multiline: true,
											fullRow: true,
											placeholder: "例如：错误代价高时优先指定",
											onChange: (text) => {
												updateModel(index, "timing", text);
											}
										})
									]
								})]
							}, index))
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						style: cardStyle,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: cardHeadStyle,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									style: cardTitleStyle,
									children: "子代理创建工具名（toolNames）"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									style: buttonStyle,
									disabled,
									onClick: addToolName,
									children: "新增工具名"
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								style: statusStyle,
								children: "当前作用域内全部工具都不可见时本段不注入；清空列表等同于不再注入。"
							}),
							view.toolNames.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								style: statusStyle,
								children: "列表为空。"
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
								style: listStyle,
								children: view.toolNames.map((toolName, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
									style: rowStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										type: "text",
										style: {
											...inputStyle,
											flex: 1
										},
										value: toolName,
										disabled,
										placeholder: "例如 subagent",
										onChange: (event) => {
											updateToolName(index, event.currentTarget.value);
										}
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										style: buttonStyle,
										disabled,
										onClick: () => {
											removeToolName(index);
										},
										children: "删除"
									})]
								}, index))
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						style: cardStyle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
							style: cardTitleStyle,
							children: "适用声明头（announce）"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							style: {
								...rowStyle,
								fontSize: 13,
								color: "var(--dsw-alias-label-primary)"
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: view.announce,
								disabled,
								onChange: (event) => {
									toggleAnnounce(event.currentTarget.checked);
								}
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "在段落开头输出「仅适用于当前会话配置」的声明" })]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						style: cardStyle,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								style: cardTitleStyle,
								children: "导入 / 导出"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								style: statusStyle,
								children: "导出把当前表单写成一份 JSON 文档，可用于备份或迁移到另一份 profile。导入会整体替换总述、模型条目、工具名与适用声明头，粘贴或选择文件后先预览，确认后才写入。"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: rowStyle,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										style: buttonStyle,
										onClick: () => {
											copyConfig();
										},
										children: "复制到剪贴板"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										style: buttonStyle,
										onClick: saveConfig,
										children: "下载 JSON 文件"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										style: buttonStyle,
										disabled: disabled || applying,
										onClick: () => {
											importFromClipboard();
										},
										children: "从剪贴板导入"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										style: buttonStyle,
										disabled: disabled || applying,
										onClick: () => {
											fileInput.current?.click();
										},
										children: "选择 JSON 文件…"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										ref: fileInput,
										type: "file",
										accept: "application/json,.json",
										style: { display: "none" },
										onChange: (event) => {
											importFromFile(event);
										}
									})
								]
							}),
							staged !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: cardStyle,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
									style: {
										...statusStyle,
										color: "var(--dsw-alias-label-secondary)"
									},
									children: [
										"待导入（来源：",
										staged.source,
										"）：",
										describeImport(staged.config)
									]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: rowStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										style: buttonStyle,
										disabled: disabled || applying,
										onClick: () => {
											applyImport();
										},
										children: applying ? "应用中…" : "应用导入"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										style: buttonStyle,
										disabled: applying,
										onClick: () => {
											setStaged(null);
											setNote(null);
										},
										children: "放弃"
									})]
								})]
							}),
							note !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								role: note.tone === "error" ? "alert" : "status",
								style: {
									...statusStyle,
									color: note.tone === "error" ? "var(--dsw-alias-state-error-primary)" : "var(--dsw-alias-state-success-primary)"
								},
								children: note.text
							})
						]
					})
				]
			});
		}
		/** 保存状态条：失败时把原因直接显示在页面上，不只写控制台。 */
		function SaveStatus(props) {
			const { state } = props;
			if (state.kind === "idle") return null;
			if (state.kind === "saving") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				style: statusStyle,
				role: "status",
				children: "保存中…"
			});
			if (state.kind === "saved") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				style: {
					...statusStyle,
					color: "var(--dsw-alias-state-success-primary)"
				},
				role: "status",
				children: "已保存"
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
				style: {
					...statusStyle,
					color: "var(--dsw-alias-state-error-primary)"
				},
				role: "alert",
				children: ["保存失败：", state.reason]
			});
		}
		exports.apply = apply;
		exports.inject = inject;
		exports.name = name;
		return module.exports;
	}
});
