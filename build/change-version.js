import process from 'node:process';
import { readFileSync, writeFileSync } from 'node:fs';

const oldVersion = process.env.npm_old_version;
const newVersion = process.env.npm_new_version;
const checkOnly = process.argv.includes('--check');

// Le champ "version" des manifests n'accepte que des nombres séparés par des points :
// 6.0.0-alpha.3 devient 6.0.0.3, le libellé complet restant dans "version_name".
function toManifestVersion(version) {
	const [semver, prerelease] = version.split('-');

	return prerelease ? `${semver}.${prerelease.match(/\d+$/)?.[0] ?? 0}` : semver;
}

const label = version => version;

const manifestRules = [
	[/("version":\s*")([^"]*)(")/, toManifestVersion],
	[/("version_name":\s*")([^"]*)(")/, label],
];

// Titre de la version courante : le « ( » exclut celui de la version antérieure.
const siteRules = [
	[/(<h3[^>]*>[^<(]*<code>)([^<]*)(<\/code>)/, label],
];

const files = {
	'src/app/core/constantes.core.ts': [[/(const VERSION = ')([^']*)(')/, label]],
	'src/extension/manifest.chrome.json': manifestRules,
	'src/extension/manifest.firefox.json': manifestRules,
	'src/site/index.html': siteRules,
	'src/site/index_en.html': siteRules,
	'src/site/index_pl.html': siteRules,
};

const errors = [];

const updates = Object.entries(files).map(([file, rules]) => {
	const content = rules.reduce((result, [pattern, format]) => {
		const found = result.match(pattern)?.[2];
		const expected = format(oldVersion);

		if (found !== expected) {
			errors.push(`${file} : version attendue ${expected}, trouvée ${found ?? 'aucune'}`);
			return result;
		}

		return result.replace(pattern, (match, before, value, after) => `${before}${format(newVersion)}${after}`);
	}, readFileSync(file, 'utf8'));

	return [file, content];
});

// Aucun fichier n'est écrit tant que tous ne sont pas alignés sur la version précédente.
if (errors.length) {
	console.error(`Fichiers non alignés sur la version ${oldVersion} :\n${errors.join('\n')}`);
	process.exit(1);
}

if (!checkOnly) {
	updates.forEach(([file, content]) => writeFileSync(file, content, 'utf8'));
}
