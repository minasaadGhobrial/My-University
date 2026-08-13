import os
import re

# List of faculty pages to update
faculty_pages = [
    'faculty-of-medicine.html',
    'faculty-of-dentistry.html',
    'faculty-of-engineering.html',
    'faculty-of-media.html',
    'faculty-of-petroleum-engineering.html',
    'faculty-of-computer-science-information-and-ai.html',
    'faculty-of-nursing.html',
    'faculty-of-physical-education.html',
    'faculty-of-arts.html',
    'technological-universities.html',
    'faculty-of-al-alsun.html',
    'faculty-of-agriculture.html',
    'faculty-of-science.html',
    'faculty-of-specific-education.html',
    'faculty-of-early-childhood-education.html',
    'faculty-of-law.html',
    'faculty-of-pharmacy.html',
    'faculty-of-physical-therapy.html',
    'faculty-of-veterinary-medicine.html',
    'faculty-of-tourism-and-hotels.html',
    'faculty-of-education.html',
    'faculty-of-fine-arts.html',
    'faculty-of-economics-and-political-science.html',
    'faculty-of-artificial-intelligence.html',
    'faculty-of-business.html'
]

# Theme toggle HTML to add
theme_toggle_html = '''            <div class="theme-toggle">
                <button id="themeToggle" class="theme-btn" aria-label="تبديل الوضع Toggle Theme">
                    <i class="fas fa-moon"></i>
                </button>
            </div>'''

for page in faculty_pages:
    file_path = page
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()

        # Pattern to match the navigation section
        pattern = r'(    <!-- Navigation Bar -->\s*<nav class="navigation">\s*<div class="container">\s*<ul class="nav-menu">.*?</ul>\s*)(\s*</div>\s*</nav>)'

        # Replace with navigation + theme toggle
        replacement = r'\1' + theme_toggle_html + r'\2'

        new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)

        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)

        print(f"Updated {page}")
    else:
        print(f"File not found: {page}")

print("Theme toggle added to all faculty pages!")
