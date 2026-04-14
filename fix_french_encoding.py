from pathlib import Path
replacements = {
    'GÃ©': 'Gé',
    'GÃ¨': 'Gè',
    'CrÃ©': 'Cré',
    'CrÃ©e': 'Créé',
    'CrÃ©ation': 'Création',
    'dÃ©connecter': 'déconnecter',
    'dÃ©jÃ ': 'déjà ',
    'Ã©': 'é',
    'Ã¨': 'è',
    'Ãª': 'ê',
    'Ã¢': 'â',
    'Ã´': 'ô',
    'Ã ': 'à',
    'Ã§': 'ç',
    'Ã¹': 'ù',
    'Ã®': 'î',
    'Ã¯': 'ï',
    'Ã«': 'ë',
    'Ã¶': 'ö',
    'Ã¼': 'ü',
    'Ã‰': 'É',
    'â€™': '’',
    'â€œ': '“',
    'â€': '”',
    'â€“': '–',
    'â€”': '—',
    'â€¢': '•',
    'â€¦': '…',
    'ï»¿': '',
}
paths = [
    'frontend/src/**/*.jsx',
    'frontend/src/**/*.js',
    'frontend/src/**/*.json',
    'frontend/src/**/*.css',
    'frontend/src/**/*.ts',
    'frontend/src/**/*.tsx',
    'backend/**/*.php',
    'backend/**/*.sql',
]
files = []
for p in paths:
    files.extend(Path('.').glob(p))
changed = 0
for file in files:
    try:
        text = file.read_text(encoding='utf-8')
    except UnicodeDecodeError:
        continue
    new_text = text
    for old, new in replacements.items():
        new_text = new_text.replace(old, new)
    if new_text != text:
        file.write_text(new_text, encoding='utf-8')
        changed += 1
print(f'Updated {changed} files')
