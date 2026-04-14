const fs = require('fs');
const path = require('path');
const replacements = {
    'Gé': 'Gé',
    'Gè': 'Gè',
    'Cré': 'Cré',
    'Crée': 'Créé',
    'Création': 'Création',
    'déconnecter': 'déconnecter',
    'déjà ': 'déjà ',
    'é': 'é',
    'è': 'è',
    'ê': 'ê',
    'â': 'â',
    'ô': 'ô',
    'à': 'à',
    'ç': 'ç',
    'ù': 'ù',
    'î': 'î',
    'ï': 'ï',
    'ë': 'ë',
    'ö': 'ö',
    'ü': 'ü',
    'É': 'É',
    '’': '’',
    '“': '“',
    '–': '–',
    '—': '—',
    '•': '•',
    '…': '…',
    '': '',
};
const extensions = new Set(['.jsx','.js','.json','.css','.ts','.tsx','.php','.sql']);
let changed = 0;
function walkDir(dir) {
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, item.name);
        if (item.isDirectory()) {
            walkDir(full);
        } else if (item.isFile() && extensions.has(path.extname(item.name))) {
            let txt = fs.readFileSync(full, 'utf8');
            let n = txt;
            Object.entries(replacements).forEach(([oldv, newv]) => {
                n = n.split(oldv).join(newv);
            });
            if (n !== txt) {
                fs.writeFileSync(full, n, 'utf8');
                changed++;
            }
        }
    }
}
walkDir(path.resolve(__dirname));
console.log('Updated', changed, 'files');
