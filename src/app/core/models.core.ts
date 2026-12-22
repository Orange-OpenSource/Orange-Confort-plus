interface ModeOfUseModel {
	version: string,
	selectedMode: string;
	modes: any[];
}

interface SettingModel {
	values: string;
	valueSelected: number;
	isTool?: boolean;
	order?: number;
}

interface SettingsDictionnary {
	name: string;
	element: string;
}

interface SavedSettingsState {
	name: string;
	instanceService: any;
	value: any;
}

/* Color profiles whose colors can be customized by the user */
type ColorProfileKey = 'darkBgColor' | 'lightBgColor';
