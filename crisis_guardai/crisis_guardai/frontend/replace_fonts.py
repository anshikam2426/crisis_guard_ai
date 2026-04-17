import os
import glob

replacements = {
    "'Syne, sans-serif'": "'var(--font-display)'",
    "'JetBrains Mono, monospace'": "'var(--font-mono)'",
    "'Inter, sans-serif'": "'var(--font-body)'",
    "'monospace'": "'var(--font-mono)'"
}

files = glob.glob('src/**/*.jsx', recursive=True) + glob.glob('src/**/*.js', recursive=True)

for file in files:
    with open(file, 'r') as f:
        content = f.read()
    
    new_content = content
    for old, new in replacements.items():
        new_content = new_content.replace(old, new)
        
    if new_content != content:
        with open(file, 'w') as f:
            f.write(new_content)
        print(f"Updated {file}")
