let colorReadServiceIsInstantiated: boolean;

/** Blocs de texte éligibles au clic (hors tokenisation préalable). */
const COLOR_READ_BLOCK_SELECTOR =
	'p, li, blockquote, td, th, h1, h2, h3, h4, h5, h6, dd, dt';

const COLOR_READ_SECTION_ATTR = 'data-cplus-cr-section';
const COLOR_READ_ORIGINAL_ATTR = 'data-cplus-cr-original';
const COLOR_READ_ARMED_ATTR = 'data-cplus-cr-armed';
/** Section colorée faisant partie d'un élément coloré par nœuds texte. */
const COLOR_READ_PART_ATTR = 'data-cplus-cr-part';
/** Lien/bouton coloré par nœuds texte : seul à porter le contour de survol, à la place de ses sections. */
const COLOR_READ_SPLIT_ATTR = 'data-cplus-cr-split';
const COLOR_READ_STYLE_ARMED = 'color-read-armed';

const COLOR_READ_ARMED_CSS = `
html[${COLOR_READ_ARMED_ATTR}] :is(${COLOR_READ_BLOCK_SELECTOR}) {
	cursor: pointer;
}
html[${COLOR_READ_ARMED_ATTR}] [${COLOR_READ_SECTION_ATTR}]:not([${COLOR_READ_PART_ATTR}]):hover,
html[${COLOR_READ_ARMED_ATTR}] [${COLOR_READ_SPLIT_ATTR}]:hover {
	outline: 2px dashed currentColor;
	outline-offset: 2px;
}
`;

/** Numéro du style LireCouleur appliqué à un élément, défini dans la feuille `color-read`. */
const COLOR_READ_STYLE_ID_ATTR = 'data-cplus-cr-style';
const COLOR_READ_STYLE = 'color-read';

/**
 * Base de la feuille `color-read` : ce que la coloration ne définit pas est hérité du texte environnant.
 * Même spécificité que « Couleurs Texte-fond » (`:where` ne compte pas) : l'ordre des feuilles les départage.
 */
const COLOR_READ_BASE_CSS = `
[${COLOR_READ_SECTION_ATTR}],
[${COLOR_READ_SECTION_ATTR}] :where(span) {
	color: inherit !important;
	letter-spacing: inherit !important;
	line-height: inherit !important;
	word-spacing: inherit !important;
}
`;

const ColorMode = Object.freeze({
	OFF: 'none',
	SPLIT_SYLLABLES: 'splitSyllables',
	COLOR_SYLLABLES: 'colorSyllables',
	COLOR_DARK_BG: 'darkBgColor',
	COLOR_LIGHT_BG: 'lightBgColor',
} as const);
type ColorModeValue = (typeof ColorMode)[keyof typeof ColorMode];

const ClickScope = Object.freeze({
	WORD: 'word',
	SENTENCE: 'sentence',
	PARAGRAPH: 'paragraph',
	ALL: 'all',
} as const);
type ClickScopeValue = (typeof ClickScope)[keyof typeof ClickScope];

/** Profils de coloration dont les couleurs sont personnalisables par l'utilisateur. */
type ColorProfileKey =
	| typeof ColorMode.COLOR_DARK_BG
	| typeof ColorMode.COLOR_LIGHT_BG;

/**
 * Phonème colorable ; `defaultColors` indique, par profil, sa couleur par défaut.
 * Une couleur vide le liste d'office parmi les autres phonèmes, sans le colorer.
 */
interface PhonemeDefinition extends ProcessFormatRule {
	defaultColors?: Partial<Record<ColorProfileKey, string>>;
}

/** Couleur choisie pour une règle, indexée par sa clé (`phonemes` joints). */
type ColorRuleOverrides = Record<string, string>;
type ColorProfileOverrides = Partial<Record<ColorProfileKey, ColorRuleOverrides>>;
/** Personnalisations indexées par mode d'usage. */
type ColorModeOverrides = Record<string, ColorProfileOverrides>;

const COLOR_READ_COLORS_STORAGE_KEY = 'color-read-profile-colors';

interface SetColorOptions {
	syllableSeparator?: string;
	colors?: string[];
	rootSelector?: string;
}

const COLOR_READ_ACTIONS: Record<string, ColorModeValue> = {
	splitSyllables: ColorMode.SPLIT_SYLLABLES,
	colorSyllables: ColorMode.COLOR_SYLLABLES,
	darkBgColor: ColorMode.COLOR_DARK_BG,
	lightBgColor: ColorMode.COLOR_LIGHT_BG,
};

const SCOPES = new Set<string>(Object.values(ClickScope));

const COLOR_READ_IGNORE_INTERACTIVE_SELECTOR =
	'input, textarea, select, option, [contenteditable="true"]';

/**
 * Éléments actionnables colorés en entier quelle que soit la portée :
 * le premier clic colore leur texte, le second déclenche leur comportement.
 * Un lien sans `href` (ancre nommée) est traité comme du texte.
 */
const COLOR_READ_ACTIONABLE_SELECTOR =
	'a[href], button, label, summary, [onclick], ' +
	'[role="button"], [role="link"], [role="tab"], [role="menuitem"], ' +
	'[role="menuitemcheckbox"], [role="menuitemradio"], [role="checkbox"], ' +
	'[role="radio"], [role="switch"], [role="option"]';

/** Nœuds texte jamais colorés : contenu non affiché, de formulaire ou déjà coloré. */
const COLOR_READ_SKIP_TEXT_SELECTOR =
	`svg, script, style, noscript, textarea, select, option, [contenteditable="true"], [${COLOR_READ_SECTION_ATTR}]`;

/**
 * Remplace `instanceof Element` / `instanceof HTMLElement`, qui renvoient false
 * dans le content script de l'extension Firefox.
 */
const isColorReadElement = (node: unknown): node is HTMLElement =>
	(node as Node | null)?.nodeType === Node.ELEMENT_NODE;

class ColorReadService {
	private mode: ColorModeValue = ColorMode.OFF;
	private scope: ClickScopeValue = ClickScope.WORD;
	private options: SetColorOptions = {};
	private abortCtrl: AbortController | null = null;

	private activeSections = new Set<HTMLElement>();
	private splitElements = new Set<HTMLElement>();
	/** Styles générés par LireCouleur, chacun associé à son numéro dans la feuille `color-read`. */
	private styleIds = new Map<string, number>();

	private colorOverrides: ColorModeOverrides = {};
	private colorOverridesLoaded = false;
	private currentModeName = '';

	private onClickBound = (ev: Event): void => {
		if (ev instanceof MouseEvent) {
			this.onClick(ev);
		}
	};

	private onContextMenuBound = (ev: Event): void => {
		if (!(ev instanceof MouseEvent)) {
			return;
		}
		const rawTarget = ev.target;
		if (!isColorReadElement(rawTarget)) {
			return;
		}
		if (this.shouldIgnoreColorReadTarget(rawTarget)) {
			return;
		}
		this.dismissActiveAlteration(ev, 'preventDefault');
	};

	private onKeyDownBound = (ev: Event): void => {
		if (!(ev instanceof KeyboardEvent) || ev.key !== 'Escape') {
			return;
		}
		// Le bouton de navigation « Échap » de Confort+ émet l'événement sur `document`, qui n'est pas un élément.
		const rawTarget = ev.target;
		if (isColorReadElement(rawTarget) && this.shouldIgnoreColorReadTarget(rawTarget)) {
			return;
		}
		this.dismissActiveAlteration(ev, 'full');
	};

	constructor() {
		if (colorReadServiceIsInstantiated) {
			throw new Error('ColorReadService is already instantiated.');
		}

		colorReadServiceIsInstantiated = true;
	}

	setColorRead = (value: string): void => {
		this.loadColorOverrides(true).then(this.refreshActiveColors);

		if (value === DEFAULT_VALUE) {
			this.restoreAll();
			this.disarm();
			this.mode = ColorMode.OFF;
			this.scope = ClickScope.WORD;
			return;
		}

		const parsed = this.parseSettingValue(value);
		if (!parsed.supported) {
			this.restoreAll();
			this.disarm();
			this.mode = ColorMode.OFF;
			this.scope = ClickScope.WORD;
			return;
		}

		const same =
			this.mode === parsed.mode &&
			this.scope === parsed.scope &&
			this.abortCtrl !== null;
		if (same) {
			this.applyStyleLast();
			return;
		}

		this.restoreAll();
		this.disarm();
		this.mode = parsed.mode;
		this.scope = parsed.scope;
		this.arm();
	};

	/**
	 * Charge les couleurs personnalisées du mode d'usage courant depuis le stockage local.
	 * Les accès ultérieurs (`getColorProfile`) se font ensuite de façon synchrone.
	 */
	loadColorOverrides = (force = false): Promise<void> => {
		if (this.colorOverridesLoaded && !force) {
			return Promise.resolve();
		}

		return Promise.all([
			localStorageServiceInstance.getItem<string>('selectedModeName'),
			localStorageServiceInstance.getItem<ModeOfUseModel>(JSON_NAME),
			localStorageServiceInstance.getItem<ColorModeOverrides>(
				COLOR_READ_COLORS_STORAGE_KEY,
			),
		])
			.then(([modeName, json, stored]) => {
				this.currentModeName = modeName || json?.selectedMode || '';
				this.colorOverrides = stored ?? {};
				this.colorOverridesLoaded = true;
			})
			.catch(() => {
				this.currentModeName = '';
				this.colorOverrides = {};
				this.colorOverridesLoaded = true;
			});
	};

	/** Identifiant stable d'une règle de coloration, indépendant de son rang d'affichage. */
	getRuleKey = (rule: ProcessFormatRule): string => {
		if (Array.isArray(rule?.phonemes) && rule.phonemes.length > 0) {
			return rule.phonemes.join('|');
		}
		return rule?.phonetics ?? '';
	};

	/** Exemple affiché pour une règle ; `exampleKey` désigne un libellé traduit. */
	getRuleExample = (rule: ProcessFormatRule): string => {
		if (rule?.exampleKey) {
			return i18nServiceInstance.getMessage(rule.exampleKey);
		}
		return Array.isArray(rule?.example) ? rule.example.join(', ') : (rule?.example ?? '');
	};

	/** Palette de couleurs proposées pour un profil. */
	getColorPalette = (profileKey: ColorProfileKey): string[] => {
		return profileKey === ColorMode.COLOR_DARK_BG
			? DARK_BG_COLOR_PALETTE.colors
			: LIGHT_BG_COLOR_PALETTE.colors;
	};

	/** Règle de coloration issue d'un phonème, sans ses couleurs par défaut. */
	private toRule = (phoneme: PhonemeDefinition, color: string): ProcessFormatRule => {
		const { defaultColors, ...rule } = structuredClone(phoneme);
		return { ...rule, color } as ProcessFormatRule;
	};

	private getProfileOverrides = (profileKey: ColorProfileKey): ColorRuleOverrides => {
		return this.colorOverrides[this.currentModeName]?.[profileKey] ?? {};
	};

	/** Indique si la règle fait partie des phonèmes colorés par défaut du profil. */
	isDefaultRule = (profileKey: ColorProfileKey, ruleKey: string): boolean => {
		return PHONEMES.some(
			(phoneme: PhonemeDefinition) =>
				!!phoneme.defaultColors?.[profileKey] && this.getRuleKey(phoneme) === ruleKey,
		);
	};

	/** Phonèmes colorés par défaut du profil, avec les couleurs personnalisées éventuelles. */
	getDefaultRules = (profileKey: ColorProfileKey): ProcessFormatRule[] => {
		const overrides = this.getProfileOverrides(profileKey);
		return PHONEMES
			.filter((phoneme: PhonemeDefinition) => !!phoneme.defaultColors?.[profileKey])
			.map((phoneme: PhonemeDefinition) => {
				const color = overrides[this.getRuleKey(phoneme)];
				return this.toRule(
					phoneme,
					typeof color === 'string' ? color : phoneme.defaultColors[profileKey],
				);
			});
	};

	/** Indique si le phonème est listé d'office dans le profil (coloré ou non par défaut). */
	private hasDefaultEntry = (phoneme: PhonemeDefinition, profileKey: ColorProfileKey): boolean => {
		return typeof phoneme.defaultColors?.[profileKey] === 'string';
	};

	private isListedRule = (profileKey: ColorProfileKey, ruleKey: string): boolean => {
		return PHONEMES.some(
			(phoneme: PhonemeDefinition) =>
				this.hasDefaultEntry(phoneme, profileKey) && this.getRuleKey(phoneme) === ruleKey,
		);
	};

	/** Phonèmes listés d'office sans couleur par défaut, avec les couleurs personnalisées éventuelles. */
	getOtherDefaultRules = (profileKey: ColorProfileKey): ProcessFormatRule[] => {
		const overrides = this.getProfileOverrides(profileKey);
		return PHONEMES
			.filter((phoneme: PhonemeDefinition) =>
				this.hasDefaultEntry(phoneme, profileKey) && !phoneme.defaultColors[profileKey],
			)
			.map((phoneme: PhonemeDefinition) => {
				const color = overrides[this.getRuleKey(phoneme)];
				return this.toRule(phoneme, typeof color === 'string' ? color : '');
			});
	};

	/**
	 * Phonèmes ajoutés par l'utilisateur : couleurs personnalisées ne correspondant
	 * à aucun phonème listé d'office dans le profil, dans l'ordre d'ajout.
	 */
	getAddedRules = (profileKey: ColorProfileKey): ProcessFormatRule[] => {
		const rules: ProcessFormatRule[] = [];
		for (const [ruleKey, color] of Object.entries(this.getProfileOverrides(profileKey))) {
			if (typeof color !== 'string' || this.isListedRule(profileKey, ruleKey)) {
				continue;
			}
			const phoneme = PHONEMES.find(
				(item: PhonemeDefinition) => this.getRuleKey(item) === ruleKey,
			);
			if (phoneme) {
				rules.push(this.toRule(phoneme, color));
			}
		}
		return rules;
	};

	/** Profil du mode demandé : phonèmes colorés par défaut, autres phonèmes listés, puis phonèmes ajoutés. */
	getColorProfile = (profileKey: ColorProfileKey): Record<string, unknown> => {
		const profile = structuredClone(
			profileKey === ColorMode.COLOR_DARK_BG
				? DARK_BG_COLOR_PROFILE
				: LIGHT_BG_COLOR_PROFILE,
		) as { process?: { function?: string; format?: ProcessFormatRule[] }[] };
		const phonemesStep = profile.process?.find(
			(step) => step.function === 'phonemes',
		);
		if (phonemesStep) {
			phonemesStep.format = [
				...this.getDefaultRules(profileKey),
				...this.getOtherDefaultRules(profileKey),
				...this.getAddedRules(profileKey),
			];
		}
		return profile as unknown as Record<string, unknown>;
	};

	/** Phonèmes pouvant encore être ajoutés : ni listés d'office, ni déjà ajoutés. */
	getAvailablePhonemes = (profileKey: ColorProfileKey): ProcessFormatRule[] => {
		const addedKeys = new Set<string>(
			this.getAddedRules(profileKey).map((rule) => this.getRuleKey(rule)),
		);
		return PHONEMES
			.filter((phoneme: PhonemeDefinition) => {
				return !this.hasDefaultEntry(phoneme, profileKey) && !addedKeys.has(this.getRuleKey(phoneme));
			})
			.map((phoneme: PhonemeDefinition) => this.toRule(phoneme, ''));
	};

	/**
	 * Associe une couleur à une règle pour le mode d'usage courant, puis recolore
	 * immédiatement le texte déjà altéré dans la page. Une couleur vide retire la coloration de la règle.
	 */
	setRuleColor = (
		profileKey: ColorProfileKey,
		ruleKey: string,
		color: string,
	): Promise<void> => {
		if (!ruleKey) {
			return Promise.resolve();
		}

		return this.loadColorOverrides().then(() => {
			const modeOverrides = this.colorOverrides[this.currentModeName] ?? {};
			this.colorOverrides = {
				...this.colorOverrides,
				[this.currentModeName]: {
					...modeOverrides,
					[profileKey]: {
						...(modeOverrides[profileKey] ?? {}),
						[ruleKey]: color,
					},
				},
			};
			localStorageServiceInstance.setItem(
				COLOR_READ_COLORS_STORAGE_KEY,
				this.colorOverrides,
			);
			this.refreshActiveColors();
		});
	};

	/** Rétablit les profils de coloration d'origine pour le mode d'usage courant. */
	resetColorOverrides = (): Promise<void> => {
		return this.loadColorOverrides(true).then(() => {
			const { [this.currentModeName]: removed, ...others } = this.colorOverrides;
			this.colorOverrides = others;
			localStorageServiceInstance.setItem(
				COLOR_READ_COLORS_STORAGE_KEY,
				this.colorOverrides,
			);
			this.refreshActiveColors();
		});
	};

	/**
	 * Replace la feuille de la coloration après celles des autres réglages, pour qu'elle s'applique
	 * en dernier. Sans effet si la coloration est désactivée.
	 */
	applyStyleLast = (): void => {
		if (!this.abortCtrl) {
			return;
		}
		stylesServiceInstance.removeStyle(COLOR_READ_STYLE);
		this.updateStyle();
	};

	/** Régénère la coloration des zones actives avec le profil courant. */
	refreshActiveColors = (): void => {
		if (
			this.mode !== ColorMode.COLOR_DARK_BG &&
			this.mode !== ColorMode.COLOR_LIGHT_BG
		) {
			return;
		}
		if (!this.hasActiveAlteration() || !this.lcAvailable()) {
			return;
		}

		const user = this.resolveProfile().asUserProfile();

		for (const span of Array.from(this.activeSections)) {
			const original = span.getAttribute(COLOR_READ_ORIGINAL_ATTR);
			if (original === null) {
				continue;
			}
			this.renderSection(span, original, user);
		}
	};

	private parseSettingValue(value: string): {
		supported: boolean;
		mode: ColorModeValue;
		scope: ClickScopeValue;
	} {
		const parts = value.split('_');
		const action = parts[0];
		const scopeStr = parts.length > 1 ? parts.slice(1).join('_') : ClickScope.WORD;

		const mode = COLOR_READ_ACTIONS[action];
		if (!mode || !SCOPES.has(scopeStr)) {
			return {
				supported: false,
				mode: ColorMode.OFF,
				scope: ClickScope.WORD,
			};
		}

		return {
			supported: true,
			mode,
			scope: scopeStr as ClickScopeValue,
		};
	}

	private arm(): void {
		if (this.abortCtrl) {
			return;
		}
		this.abortCtrl = new AbortController();
		document.documentElement.setAttribute(COLOR_READ_ARMED_ATTR, '');
		stylesServiceInstance.setStyle(COLOR_READ_STYLE_ARMED, COLOR_READ_ARMED_CSS);
		this.applyStyleLast();
		const signal = this.abortCtrl.signal;
		document.addEventListener('click', this.onClickBound, {
			capture: true,
			signal,
		});
		document.addEventListener('contextmenu', this.onContextMenuBound, {
			capture: true,
			signal,
		});
		document.addEventListener('keydown', this.onKeyDownBound, {
			capture: true,
			signal,
		});
	}

	private disarm(): void {
		if (this.abortCtrl) {
			this.abortCtrl.abort();
			this.abortCtrl = null;
		}
		document.documentElement.removeAttribute(COLOR_READ_ARMED_ATTR);
		stylesServiceInstance.removeStyle(COLOR_READ_STYLE_ARMED);
		stylesServiceInstance.removeStyle(COLOR_READ_STYLE);
		this.styleIds.clear();
	}

	private lcAvailable(): boolean {
		return (
			typeof JsonProfile !== 'undefined' &&
			typeof JsonProfile.from === 'function'
		);
	}

	private rootSelector(): string {
		return this.options.rootSelector ?? COLOR_READ_BLOCK_SELECTOR;
	}

	private shouldIgnoreColorReadTarget(el: Element): boolean {
		if (el.closest(`${APP_NAME}, #${CONTAINER_BUTTONS_ID}`)) {
			return true;
		}
		return el.closest(COLOR_READ_IGNORE_INTERACTIVE_SELECTOR) !== null;
	}

	private hasActiveAlteration(): boolean {
		return this.activeSections.size > 0;
	}

	/**
	 * Rétablit le texte ; sans coloration en cours, l'événement suit son cours (menu contextuel compris).
	 *
	 * @param eventConsumption `full` = preventDefault + stopPropagation (clic / Échap) ;
	 *   `preventDefault` = clic droit : bloque le menu contextuel, mais laisse l'événement
	 *   atteindre les autres réglages (arrêt de la vocalisation).
	 */
	private dismissActiveAlteration(
		ev: Event,
		eventConsumption: 'full' | 'preventDefault' = 'full',
	): boolean {
		if (!this.hasActiveAlteration()) {
			return false;
		}
		this.restoreAll();
		ev.preventDefault();
		if (eventConsumption === 'full') {
			ev.stopPropagation();
		}
		return true;
	}

	/**
	 * Un clic sur un autre élément remplace la coloration en cours par celle de l'élément cliqué ;
	 * un clic sur l'élément déjà coloré, hors texte colorable ou en portée « tout » la retire.
	 */
	private onClick(ev: MouseEvent): void {
		const rawTarget = ev.target;
		if (!isColorReadElement(rawTarget)) {
			return;
		}
		if (this.shouldIgnoreColorReadTarget(rawTarget)) {
			return;
		}

		const actionable = rawTarget.closest(COLOR_READ_ACTIONABLE_SELECTOR);
		if (isColorReadElement(actionable)) {
			this.onActionableClick(ev, actionable);
			return;
		}

		if (this.scope === ClickScope.ALL) {
			if (this.dismissActiveAlteration(ev, 'full') || !this.lcAvailable()) {
				return;
			}
			ev.preventDefault();
			ev.stopPropagation();
			this.transformAllBlocks();
			return;
		}

		if (this.scope === ClickScope.PARAGRAPH) {
			const block = rawTarget.closest(COLOR_READ_BLOCK_SELECTOR);
			const isTarget = isColorReadElement(block) && !block.closest(APP_NAME);
			if (!isTarget || this.isBlockColored(block)) {
				this.dismissActiveAlteration(ev, 'full');
				return;
			}
			if (!this.lcAvailable()) {
				this.dismissActiveAlteration(ev, 'full');
				return;
			}
			ev.preventDefault();
			ev.stopPropagation();
			this.restoreAll();
			if (block.isConnected) {
				this.transformElement(block);
			}
			return;
		}

		if (
			this.scope === ClickScope.WORD ||
			this.scope === ClickScope.SENTENCE
		) {
			// Position relevée avant de rétablir le texte, dont la mise en page peut changer.
			const position = this.resolveTextPosition(ev);
			if (!position || position.isColored || !this.lcAvailable()) {
				this.dismissActiveAlteration(ev, 'full');
				return;
			}
			const hadAlteration = this.hasActiveAlteration();
			this.restoreAll();
			const range = this.resolveSegmentRange(position.block, position.offset);
			if (!range || range.collapsed || !range.toString().trim()) {
				if (hadAlteration) {
					ev.preventDefault();
					ev.stopPropagation();
				}
				return;
			}
			ev.preventDefault();
			ev.stopPropagation();
			this.transformRange(range);
		}
	}

	/** Le bloc est déjà coloré, hors liens et boutons. */
	private isBlockColored(block: HTMLElement): boolean {
		for (const span of Array.from(this.activeSections)) {
			if (block.contains(span) && !span.closest(COLOR_READ_ACTIONABLE_SELECTOR)) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Clic en deux temps sur un lien ou un bouton : déjà coloré, le clic suit son cours
	 * (comportement natif) ; sinon il est consommé pour colorer tout son texte.
	 */
	private onActionableClick(ev: MouseEvent, el: HTMLElement): void {
		if (this.isActionableColored(el)) {
			return;
		}

		ev.preventDefault();
		ev.stopPropagation();

		this.restoreAll();
		if (!el.isConnected || !this.lcAvailable()) {
			return;
		}
		if (this.scope === ClickScope.ALL) {
			this.transformAllBlocks();
			if (this.isActionableColored(el)) {
				return;
			}
		}
		this.transformTextNodes(el);
	}

	private isActionableColored(el: HTMLElement): boolean {
		for (const span of Array.from(this.activeSections)) {
			if (el.contains(span) || span.contains(el)) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Colore chaque nœud texte de l'élément sans altérer sa structure : les liens,
	 * boutons, icônes et écouteurs qu'il contient sont conservés et restent actionnables.
	 */
	private transformTextNodes(el: HTMLElement, user?: UserProfile): void {
		const textNodes: Text[] = [];
		const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
		let n: Text | null = walker.nextNode() as Text | null;
		while (n) {
			if (this.isColorableText(n)) {
				textNodes.push(n);
			}
			n = walker.nextNode() as Text | null;
		}
		const profileUser = user ?? this.resolveProfile().asUserProfile();
		for (const textNode of textNodes) {
			const range = document.createRange();
			range.selectNode(textNode);
			this.wrapTextRange(range, profileUser, true);
		}
		const actionables = Array.from(
			el.querySelectorAll<HTMLElement>(COLOR_READ_ACTIONABLE_SELECTOR),
		);
		if (el.matches(COLOR_READ_ACTIONABLE_SELECTOR)) {
			actionables.push(el);
		}
		for (const actionable of actionables) {
			actionable.setAttribute(COLOR_READ_SPLIT_ATTR, '');
			this.splitElements.add(actionable);
		}
	}

	private isColorableText(n: Text): boolean {
		return !!n.data.trim() && !n.parentElement?.closest(COLOR_READ_SKIP_TEXT_SELECTOR);
	}

	private getCaretRangeFromPoint(x: number, y: number): Range | null {
		const doc = document as Document & {
			caretRangeFromPoint?: (x: number, y: number) => Range | null;
		};
		if (typeof doc.caretRangeFromPoint === 'function') {
			return doc.caretRangeFromPoint(x, y);
		}
		const caretPos = (
			document as Document & {
				caretPositionFromPoint?: (
					x: number,
					y: number,
				) => { offsetNode: Node; offset: number } | null;
			}
		).caretPositionFromPoint?.(x, y);
		if (caretPos) {
			const r = document.createRange();
			r.setStart(caretPos.offsetNode, caretPos.offset);
			r.collapse(true);
			return r;
		}
		return null;
	}

	private findSegmentBounds(
		text: string,
		offset: number,
		granularity: 'word' | 'sentence',
	): { start: number; end: number } | null {
		try {
			const lang =
				document.documentElement.lang?.split(/[-_]/)?.[0] || 'fr';
			const segmenter = new Intl.Segmenter(lang, { granularity });
			for (const segment of segmenter.segment(text)) {
				const segEnd = segment.index + segment.segment.length;
				if (offset >= segment.index && offset < segEnd) {
					return { start: segment.index, end: segEnd };
				}
			}
		} catch {
			return null;
		}
		return null;
	}

	private rangeForSubstring(
		root: HTMLElement,
		start: number,
		end: number,
	): Range | null {
		if (start >= end) {
			return null;
		}
		const range = document.createRange();
		let counted = 0;
		let started = false;
		const walker = document.createTreeWalker(
			root,
			NodeFilter.SHOW_TEXT,
			null,
		);
		let n: Text | null = walker.nextNode() as Text | null;
		while (n) {
			const len = n.length;
			const nodeEnd = counted + len;
			if (!started && start < nodeEnd) {
				range.setStart(n, Math.max(0, start - counted));
				started = true;
			}
			if (started && end <= nodeEnd) {
				range.setEnd(n, Math.max(0, end - counted));
				return range;
			}
			counted = nodeEnd;
			n = walker.nextNode() as Text | null;
		}
		return started ? null : null;
	}

	/**
	 * Bloc et position cliqués, exprimée dans le texte d'origine : les sections colorées
	 * comptent pour la longueur de leur texte d'origine.
	 */
	private resolveTextPosition(
		ev: MouseEvent,
	): { block: HTMLElement; offset: number; isColored: boolean } | null {
		const caret = this.getCaretRangeFromPoint(ev.clientX, ev.clientY);
		if (!caret) {
			return null;
		}
		const node = caret.startContainer;
		const element =
			node.nodeType === Node.TEXT_NODE
				? (node.parentElement as HTMLElement | null)
				: (node as HTMLElement);
		const block = element?.closest(COLOR_READ_BLOCK_SELECTOR);
		if (!isColorReadElement(block) || block.closest(APP_NAME)) {
			return null;
		}
		const isColored = !!element.closest(`[${COLOR_READ_SECTION_ATTR}]`);
		const offset = this.getOriginalTextOffset(block, caret);
		return { block, offset, isColored };
	}

	private getOriginalTextOffset(root: HTMLElement, caret: Range): number {
		let counted = 0;
		let lastSection: Element | null = null;
		const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
		let n: Text | null = walker.nextNode() as Text | null;
		while (n) {
			const section = n.parentElement?.closest(`[${COLOR_READ_SECTION_ATTR}]`);
			if (section && root.contains(section)) {
				if (section !== lastSection) {
					if (caret.comparePoint(n, 0) > 0) {
						return counted;
					}
					counted += (section.getAttribute(COLOR_READ_ORIGINAL_ATTR) ?? '').length;
					lastSection = section;
				}
			} else {
				if (n === caret.startContainer) {
					return counted + caret.startOffset;
				}
				if (caret.comparePoint(n, 0) > 0) {
					return counted;
				}
				counted += n.length;
			}
			n = walker.nextNode() as Text | null;
		}
		return counted;
	}

	private resolveSegmentRange(block: HTMLElement, offset: number): Range | null {
		if (!block.isConnected) {
			return null;
		}
		const text = block.textContent ?? '';
		if (!text.length) {
			return null;
		}
		const safeOffset = Math.min(offset, Math.max(0, text.length - 1));
		const granularity =
			this.scope === ClickScope.WORD ? 'word' : 'sentence';
		const bounds = this.findSegmentBounds(text, safeOffset, granularity);
		if (!bounds) {
			return null;
		}
		return this.rangeForSubstring(block, bounds.start, bounds.end);
	}

	/** La plage ne couvre qu'un nœud texte : l'envelopper ne déplace aucun élément. */
	private wrapRange(range: Range, span: HTMLElement): boolean {
		try {
			range.surroundContents(span);
			return true;
		} catch {
			return false;
		}
	}

	/** Sous-plages limitées chacune à un nœud texte colorable, dans l'ordre du document. */
	private splitRangeByTextNodes(range: Range): Range[] {
		const ranges: Range[] = [];
		const walker = document.createTreeWalker(
			range.commonAncestorContainer,
			NodeFilter.SHOW_TEXT,
			null,
		);
		let n: Text | null = walker.nextNode() as Text | null;
		while (n) {
			if (range.intersectsNode(n) && this.isColorableText(n)) {
				const sub = document.createRange();
				sub.setStart(n, n === range.startContainer ? range.startOffset : 0);
				sub.setEnd(n, n === range.endContainer ? range.endOffset : n.length);
				if (!sub.collapsed && sub.toString().trim()) {
					ranges.push(sub);
				}
			}
			n = walker.nextNode() as Text | null;
		}
		return ranges;
	}

	private restoreDescendantSections(root: HTMLElement): void {
		const nodes = Array.from(
			root.querySelectorAll(`[${COLOR_READ_SECTION_ATTR}]`),
		);
		for (const el of nodes) {
			if (isColorReadElement(el)) {
				this.restoreSection(el);
			}
		}
	}

	/**
	 * Colore un mot ou une phrase. Une plage qui traverse des éléments (lien, mise en forme…)
	 * est colorée nœud texte par nœud texte, sans déplacer ni perdre ces éléments.
	 */
	private transformRange(range: Range): void {
		if (!this.lcAvailable()) {
			return;
		}
		const user = this.resolveProfile().asUserProfile();
		const isSingleText =
			range.startContainer === range.endContainer &&
			range.startContainer.nodeType === Node.TEXT_NODE;
		if (isSingleText) {
			if (this.isColorableText(range.startContainer as Text)) {
				this.wrapTextRange(range, user, false);
			}
			return;
		}
		for (const sub of this.splitRangeByTextNodes(range)) {
			this.wrapTextRange(sub, user, false);
		}
	}

	/** Enveloppe une plage limitée à un nœud texte dans une section colorée. */
	private wrapTextRange(range: Range, user: UserProfile, isPart: boolean): void {
		const text = range.toString();
		const span = document.createElement('span');
		span.setAttribute(COLOR_READ_SECTION_ATTR, this.scope);
		if (isPart) {
			span.setAttribute(COLOR_READ_PART_ATTR, '');
		}
		span.setAttribute(COLOR_READ_ORIGINAL_ATTR, text);
		if (!this.wrapRange(range, span)) {
			return;
		}
		const sty = user.style || '';
		if (sty) {
			span.setAttribute('style', sty);
		}
		this.renderSection(span, text, user);
		this.activeSections.add(span);
	}

	/** Génère le contenu coloré d'une section. */
	private renderSection(span: HTMLElement, text: string, user: UserProfile): void {
		span.innerHTML = user.toHTML(text, span);
		user.postProcessHTML(span);
		this.moveStylesToSheet(span);
	}

	/**
	 * Déplace les styles en ligne générés par LireCouleur vers la feuille `color-read` : l'ordre
	 * d'application des réglages ne joue qu'entre feuilles de style.
	 */
	private moveStylesToSheet(section: HTMLElement): void {
		const knownStyles = this.styleIds.size;
		const elements = [section, ...Array.from(section.querySelectorAll<HTMLElement>('[style]'))];
		for (const el of elements) {
			const declarations = Array.from(el.style)
				.map((property) => `${property}: ${el.style.getPropertyValue(property)} !important;`)
				.join(' ');
			el.removeAttribute('style');
			if (!declarations) {
				continue;
			}
			if (!this.styleIds.has(declarations)) {
				this.styleIds.set(declarations, this.styleIds.size);
			}
			el.setAttribute(COLOR_READ_STYLE_ID_ATTR, String(this.styleIds.get(declarations)));
		}
		if (this.styleIds.size > knownStyles) {
			this.updateStyle();
		}
	}

	private updateStyle(): void {
		const rules = Array.from(this.styleIds).map(
			([declarations, id]) => `[${COLOR_READ_STYLE_ID_ATTR}="${id}"] { ${declarations} }`,
		);
		stylesServiceInstance.setStyle(COLOR_READ_STYLE, COLOR_READ_BASE_CSS + rules.join('\n'));
	}

	private transformElement(el: HTMLElement): void {
		if (!this.lcAvailable()) {
			return;
		}
		this.restoreDescendantSections(el);
		this.transformTextNodes(el);
		// Contour de survol porté par le bloc, ses sections étant des parties.
		el.setAttribute(COLOR_READ_SPLIT_ATTR, '');
		this.splitElements.add(el);
	}

	private transformAllBlocks(): void {
		if (!this.lcAvailable()) {
			return;
		}
		const selector = this.rootSelector();
		const nodes = document.querySelectorAll(selector);
		const profile = this.resolveProfile();
		const user = profile.asUserProfile();
		for (const node of nodes) {
			if (!isColorReadElement(node) || node.closest(APP_NAME)) {
				continue;
			}
			// Bloc contenu dans un autre bloc éligible : déjà couvert par son ancêtre.
			if (node.parentElement?.closest(selector)) {
				continue;
			}
			this.restoreDescendantSections(node);
			this.transformTextNodes(node, user);
		}
	}

	private restoreSection(span: HTMLElement): void {
		const original = span.getAttribute(COLOR_READ_ORIGINAL_ATTR);
		if (original === null) {
			return;
		}
		span.replaceWith(document.createTextNode(original));
		this.activeSections.delete(span);
	}

	private restoreAll(): void {
		for (const span of Array.from(this.activeSections)) {
			this.restoreSection(span);
		}
		for (const el of Array.from(this.splitElements)) {
			el.removeAttribute(COLOR_READ_SPLIT_ATTR);
		}
		this.splitElements.clear();
	}

	private buildDarkBgProfile(): JsonProfile {
		return JsonProfile.from(this.withoutUncoloredRules(this.getColorProfile(ColorMode.COLOR_DARK_BG)));
	}

	private buildLightBgProfile(): JsonProfile {
		return JsonProfile.from(this.withoutUncoloredRules(this.getColorProfile(ColorMode.COLOR_LIGHT_BG)));
	}

	/** Les règles dont l'utilisateur a retiré la couleur ne doivent pas colorer le texte. */
	private withoutUncoloredRules(profile: Record<string, unknown>): Record<string, unknown> {
		const steps = (profile as { process?: { format?: ProcessFormatRule[] }[] }).process ?? [];
		for (const step of steps) {
			if (Array.isArray(step.format)) {
				step.format = step.format.filter((rule) => !!rule.color);
			}
		}
		return profile;
	}

	private resolveProfile(): JsonProfile {
		const separator = this.options.syllableSeparator ?? '\u00b7';
		if (this.mode === ColorMode.SPLIT_SYLLABLES) {
			return this.buildSeparatedSyllablesProfile(separator);
		}
		if (this.mode === ColorMode.COLOR_DARK_BG) {
			return this.buildDarkBgProfile();
		}
		if (this.mode === ColorMode.COLOR_LIGHT_BG) {
			return this.buildLightBgProfile();
		}
		return this.buildAlternatingColoredSyllablesProfile(
			this.options.colors ?? ['#ea0000', '#0000e1'],
		);
	}

	/** Séparateur syllabique uniquement (point médian), sans coloration. */
	private buildSeparatedSyllablesProfile(separator: string): JsonProfile {
		return JsonProfile.from({
			name: 'C+ syllabes séparées',
			description: '',
			params: {
				SYLLABES_ECRITES: true,
				novice_reader: false,
				SYLLABES_LC: true,
			},
			// Interligne et espacement seulement : la couleur, la taille et la largeur restent celles de la page.
			format: {
				line_spacing: 200,
				scale_width: 150,
			},
			process: [{ separator, function: 'syllabes' }],
		} as Record<string, unknown>);
	}

	/** Alternance bicolore par syllabe, sans séparateur ; muets en gris. */
	private buildAlternatingColoredSyllablesProfile(colors: string[]): JsonProfile {
		const palette =
			colors.length >= 2 ? colors : ['#ea0000', '#0000e1'];
		const formatSyllables = palette.map((color) => ({
			color,
			background: '#ffffff',
		}));
		return JsonProfile.from({
			name: 'C+ syllabes colorées',
			description: '',
			params: {
				SYLLABES_ECRITES: true,
				novice_reader: true,
				SYLLABES_LC: true,
			},
			// Interligne et espacement seulement : la couleur, la taille et la largeur restent celles de la page.
			format: {
				line_spacing: 150,
				scale_width: 150,
			},
			process: [
				{ function: 'alternsyllabes', format: formatSyllables },
				{
					function: 'phonemes',
					format: [
						{
							selection: ['#', 'verb_3p', '#_amb'],
							color: '#aaaaaa',
							background: '#ffffff',
							phonemes: ['#', 'verb_3p', '#_amb'],
						},
					],
				},
			],
		} as Record<string, unknown>);
	}
}
