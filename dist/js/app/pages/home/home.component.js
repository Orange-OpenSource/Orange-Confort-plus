"use strict";
const homeLayout = document.createElement('template');
homeLayout.innerHTML = `
<section class="bg-dark p-3 d-flex align-items-center justify-content-between">
	<h2 class="fs-6 m-0"><button id="change-mode-btn" type="button" class="btn btn-secondary bg-dark gap-2 p-0 border-0" data-i18n-title="otherUsagesModes">
		<span class="visually-hidden" data-i18n="otherUsagesModes"></span>
		<div class="sc-home__icon-mode bg-body rounded-circle text-body">
			<app-icon data-size="2.5em"></app-icon>
		</div>
		<div class="d-flex flex-column align-items-start">
			<span class="text-white" data-i18n="profile"></span>
			<span id="mode-name" class="fs-4 fw-bold text-primary"></span>
		</div>
	</button></h2>
	<div class="d-grid gap-3 d-md-block">
		<button id="pause-btn" type="button" class="btn btn-icon btn-inverse btn-secondary" data-i18n-title="pause">
			<span id="pause-label" class="visually-hidden" data-i18n="pause"></span>
			<app-icon id="pause-icon" data-name="Pause"></app-icon>
		</button>
	</div>
</section>

<section class="gap-3 p-3">
	<div id="pause-info" class="d-none text-center">
		<div class="d-flex align-items-center justify-content-center gap-2 mb-3">
			<p class="m-0" data-i18n="pauseInfo"></p>
			<app-icon data-name="Pause" class="text-body"></app-icon>
		</div>
		<div class="d-flex flex-column align-items-center gap-2">
			<button id="reactivate-btn" type="button" class="rounded-circle btn btn-icon btn-inverse btn-secondary sc-reactivate-btn p-2" data-i18n-title="reactivateConfortPlus">
				<app-icon data-name="Play" class="ms-1"></app-icon>
			</button>
			<span class="text-body" data-i18n="reactivateBtn"></span>
		</div>
	</div>
	<div id="mode-settings" class="sc-home__settings gap-3">
		<app-mode></app-mode>
		<button id="settings-btn" type="button" class="btn btn-secondary" data-i18n-title="openSettingsMode">
			<app-icon class="me-1" data-name="Settings"></app-icon>
			<span data-i18n="othersSettings"></span>
		</button>
	</div>
</section>
`;
class HomeComponent extends HTMLElement {
    static observedAttributes = ['data-modes', 'data-custom'];
    changeModeBtn = null;
    modeSettings = null;
    settingsBtn = null;
    pauseBtn = null;
    reactivateBtn = null;
    pauseLabel = null;
    pauseInfo = null;
    modeName = null;
    modeIcon = null;
    currentMode = null;
    currentModeSettings;
    pauseState = false;
    handler;
    constructor() {
        super();
        this.appendChild(homeLayout.content.cloneNode(true));
        this.handler = this.createHandler();
    }
    connectedCallback() {
        this.changeModeBtn = this.querySelector('#change-mode-btn');
        this.settingsBtn = this.querySelector('#settings-btn');
        this.pauseBtn = this.querySelector('#pause-btn');
        this.reactivateBtn = this.querySelector('#reactivate-btn');
        this.modeSettings = this.querySelector('#mode-settings');
        this.pauseLabel = this.querySelector('#pause-label');
        this.pauseInfo = this.querySelector('#pause-info');
        this.modeName = this.querySelector('#mode-name');
        this.modeIcon = this.querySelector('app-icon');
        this.currentMode = this.querySelector('app-mode');
        this.changeModeBtn?.addEventListener('click', this.handler);
        this.settingsBtn?.addEventListener('click', this.handler);
        this.pauseBtn?.addEventListener('click', this.handler);
        this.reactivateBtn?.addEventListener('click', this.handler);
    }
    disconnectedCallback() {
        this.cleanupModeData();
        this.changeModeBtn?.removeEventListener('click', this.handler);
        this.settingsBtn?.removeEventListener('click', this.handler);
        this.pauseBtn?.removeEventListener('click', this.handler);
        this.reactivateBtn?.removeEventListener('click', this.handler);
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if ('data-modes' === name) {
            const modes = safeJsonParse(newValue);
            if (!modes) {
                return;
            }
            let selectedMode = modeOfUseServiceInstance.getSelectedMode(modes);
            const parsedMode = safeJsonParse(selectedMode);
            if (!parsedMode) {
                return;
            }
            let selectedModeName = Object.entries(parsedMode)[0][0];
            this.modeName.innerText = i18nServiceInstance.getMessage(`${selectedModeName}Name`);
            this.modeIcon?.setAttribute('data-name', selectedModeName);
            this.currentModeSettings = JSON.stringify(Object.entries(parsedMode)[0][1]);
            this.currentMode.setAttribute('data-settings', this.currentModeSettings);
            // When restoring from extension
            localStorageServiceInstance.getItem('is-paused').then((isPaused) => {
                if (isPaused) {
                    this.setPauseState();
                }
            });
        }
    }
    createHandler = () => {
        return (event) => {
            if (event.type === 'click') {
                switch (event.currentTarget) {
                    case this.changeModeBtn:
                        this.changeModeButtonEvent();
                        break;
                    case this.settingsBtn:
                        this.settingsButtonEvent();
                        break;
                    case this.pauseBtn:
                    case this.reactivateBtn:
                        this.setPauseState();
                        break;
                }
            }
        };
    };
    changeModeButtonEvent = () => {
        this.cleanupModeData();
        let clickEvent = new CustomEvent('changeRoute', {
            bubbles: true,
            detail: {
                route: PAGE_MODES
            }
        });
        this.changeModeBtn?.dispatchEvent(clickEvent);
    };
    settingsButtonEvent = () => {
        let clickEvent = new CustomEvent('changeRoute', {
            bubbles: true,
            detail: {
                route: PAGE_SETTINGS
            }
        });
        this.settingsBtn?.dispatchEvent(clickEvent);
    };
    setPauseState = () => {
        this.pauseState = !this.pauseState;
        this.querySelector('#pause-icon').setAttribute('data-name', this.pauseState ? 'Play' : 'Pause');
        localStorageServiceInstance.setItem('is-paused', this.pauseState);
        if (this.pauseState) {
            pauseServiceInstance.pauseSettings(this.currentModeSettings);
            this.settingsBtn.disabled = true;
            this.changeModeBtn.disabled = true;
            this.pauseBtn.setAttribute('title', i18nServiceInstance.getMessage('play'));
            this.pauseLabel.innerText = i18nServiceInstance.getMessage('play');
            this.pauseInfo.classList.remove('d-none');
            this.modeSettings.classList.add('d-none');
            this.currentMode.setAttribute('data-pause', 'true');
        }
        else {
            pauseServiceInstance.playSettings();
            this.settingsBtn.disabled = false;
            this.changeModeBtn.disabled = false;
            this.pauseBtn.setAttribute('title', i18nServiceInstance.getMessage('pause'));
            this.pauseLabel.innerText = i18nServiceInstance.getMessage('pause');
            this.pauseInfo.classList.add('d-none');
            this.modeSettings.classList.remove('d-none');
            this.currentMode.setAttribute('data-pause', 'false');
        }
    };
    cleanupModeData = () => {
        this.modeName.innerText = '';
        this.modeIcon?.removeAttribute('data-name');
        this.currentMode.removeAttribute('data-settings');
        this.currentModeSettings = null;
    };
}
customElements.define('app-home', HomeComponent);
