import process from 'node:process';
import { readFileSync, writeFileSync } from 'node:fs';

const newVersion = process.env.npm_new_version;
const [semver, prerelease] = newVersion.split('-');

// Le champ "version" des manifests n'accepte que des nombres séparés par des points :
// 6.0.0-alpha.3 devient 6.0.0.3, le libellé complet restant dans "version_name".
const manifestVersion = prerelease
	? `${semver}.${prerelease.match(/\d+$/)?.[0] ?? 0}`
	: semver;

const manifestRules = [
	[/("version":\s*")[^"]*(")/, manifestVersion],
	[/("version_name":\s*")[^"]*(")/, newVersion],
];

// Titre de la version courante : le « ( » exclut celui de la version antérieure.
const siteRules = [
	[/(<h3[^>]*>[^<(]*<code>)[^<]*(<\/code>)/, newVersion],
];

const files = {
	'src/app/core/constantes.core.ts': [[/(const VERSION = ')[^']*(')/, newVersion]],
	'src/extension/manifest.chrome.json': manifestRules,
	'src/extension/manifest.firefox.json': manifestRules,
	'src/site/index.html': siteRules,
	'src/site/index_en.html': siteRules,
	'src/site/index_pl.html': siteRules,
};

Object.entries(files).forEach(([file, rules]) => {
	const content = rules.reduce((result, [pattern, value]) => {
		if (!pattern.test(result)) {
			throw new Error(`${file} : motif de version introuvable (${pattern})`);
		}

		return result.replace(pattern, (match, before, after) => `${before}${value}${after}`);
	}, readFileSync(file, 'utf8'));

	writeFileSync(file, content, 'utf8');
});
