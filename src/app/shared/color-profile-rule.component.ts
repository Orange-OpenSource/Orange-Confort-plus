const colorProfileRuleLayout = document.createElement('template');
colorProfileRuleLayout.innerHTML = `
<button
	type="button"
	class="${PREFIX}color-read-profile-rule-card btn btn-outline-secondary card border-black flex-row align-items-center justify-content-between w-100 text-start py-0 pe-0 ps-2"
	aria-haspopup="dialog"
	aria-expanded="false"
>
	<span class="d-flex flex-column w-75 fs-7">
		<span class="${PREFIX}color-read-profile-rule-action visually-hidden"></span>
		<span class="${PREFIX}color-read-profile-rule-phonetics"></span>
		<span class="${PREFIX}color-read-profile-rule-example"></span>
		<span class="${PREFIX}color-read-profile-rule-state visually-hidden"></span>
	</span>
	<span
		class="${PREFIX}color-read-profile-rule-swatch d-block flex-shrink-0"
		aria-hidden="true"
	></span>
</button>
`;

class ColorProfileRuleComponent extends HTMLElement {
	static observedAttributes = ['data-rule', 'data-background'];

	rule: ProcessFormatRule;
	handler: any;

	private cardBtn: HTMLButtonElement | null = null;
	private swatch: HTMLElement | null = null;

	constructor() {
		super();

		this.appendChild(colorProfileRuleLayout.content.cloneNode(true));

		this.cardBtn = this.querySelector(`.${PREFIX}color-read-profile-rule-card`);
		this.swatch = this.querySelector(`.${PREFIX}color-read-profile-rule-swatch`);

		this.handler = this.createHandler();
	}

	connectedCallback(): void {
		this.cardBtn?.addEventListener('click', this.handler);
	}

	disconnectedCallback(): void {
		this.cardBtn?.removeEventListener('click', this.handler);
	}

	attributeChangedCallback(name: string, oldValue: string, newValue: string
	): void {
		if (name === 'data-rule' && newValue) {
			// safeJsonParse (cp-mobile) plutôt que JSON.parse : un attribut corrompu ne casse plus la palette.
			// Revenir à JSON.parse(newValue) au besoin.
			this.rule = safeJsonParse(newValue) as ProcessFormatRule;
		}
		this.renderRule();
	}

	/** Applique une nouvelle couleur à la règle affichée, sans recréer l'élément ; vide = règle sans couleur. */
	setColor = (color: string): void => {
		if (!this.rule) {
			return;
		}
		this.rule.color = color || '';
		this.setAttribute('data-rule', JSON.stringify(this.rule));
	};

	/** Reflète l'état d'ouverture du sélecteur de couleur associé à cette tuile. */
	setPickerExpanded = (expanded: boolean): void => {
		this.cardBtn?.setAttribute('aria-expanded', String(expanded));
	};

	focusCard = (): void => {
		this.cardBtn?.focus();
	};

	private renderRule = (): void => {
		/* Fond sombre : variante inversée du bouton Boosted */
		this.cardBtn?.classList.toggle('btn-inverse', this.dataset.background === 'black');

		const phoneticEl = this.querySelector<HTMLElement>(`.${PREFIX}color-read-profile-rule-phonetics`);
		const exampleEl = this.querySelector<HTMLElement>(`.${PREFIX}color-read-profile-rule-example`);

		/* Nom accessible = contenu du bouton : action, phonème, exemple et état */
		this.querySelector(`.${PREFIX}color-read-profile-rule-action`).textContent =
			i18nServiceInstance.getMessage('colorProfileRule_edit');
		phoneticEl.textContent = this.rule.phonetics || '∅';
		exampleEl.textContent = colorReadServiceInstance.getRuleExample(this.rule);
		this.querySelector(`.${PREFIX}color-read-profile-rule-state`).textContent =
			i18nServiceInstance.getMessage(this.rule.color ? 'colorProfileRule_colored' : 'colorProfileRule_noColor');

		phoneticEl.style.color = this.rule.color;
		exampleEl.style.color = this.rule.color;

		if (this.swatch) {
			this.swatch.style.backgroundColor = this.rule.color;
			this.swatch.classList.toggle(`${PREFIX}color-read-profile-rule-swatch-empty`, !this.rule.color);
		}
	};

	private createHandler = () => {
		return (event: any) => {
			switch (event.type) {
				case 'click':
					event.preventDefault();
					this.dispatchEvent(new CustomEvent('colorRuleClick', {
						bubbles: true,
						composed: true,
						detail: {
							rule: this.rule,
							ruleKey: colorReadServiceInstance.getRuleKey(this.rule)
						}
					}));
					break;
			}
		}
	}

}

customElements.define('app-color-profile-rule', ColorProfileRuleComponent);
