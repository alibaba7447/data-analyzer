# Data Analyzer 📊

Une application web simple et puissante pour analyser vos données et générer des visualisations interactives en quelques clics.

**Créateur :** Bachir Bouhend

---

## 🇫🇷 Français

### À propos

Data Analyzer est une application web moderne qui vous permet de :
- **Charger vos données** : Importez des fichiers CSV ou JSON
- **Analyser automatiquement** : Les données sont traitées et analysées en temps réel
- **Visualiser** : Générez 5 types de graphiques différents (barres, courbes, camembert, donut, radar)
- **Télécharger** : Récupérez vos graphiques en images PNG

### Fonctionnalités

✨ **5 Types de Graphiques**
- Graphique en barres
- Graphique en courbes
- Graphique en camembert
- Graphique donut
- Graphique radar

🎯 **Interface Intuitive**
- Zone de chargement simple et claire
- Sélection facile du type de graphique
- Messages d'erreur explicites
- Design responsive et moderne

📥 **Formats Supportés**
- CSV (Comma-Separated Values)
- JSON (JavaScript Object Notation)

💾 **Téléchargement**
- Export des graphiques en PNG haute qualité

### Installation

1. Clonez le repository :
```bash
git clone https://github.com/alibaba7447/data-analyzer.git
cd data-analyzer
```

2. Installez les dépendances :
```bash
pnpm install
```

3. Lancez le serveur de développement :
```bash
pnpm dev
```

4. Ouvrez votre navigateur et allez à `http://localhost:3000`

### Utilisation

1. **Cliquez sur la zone de chargement** pour sélectionner un fichier CSV ou JSON
2. **Attendez l'analyse** - les données sont traitées automatiquement
3. **Choisissez un type de graphique** parmi les 5 options disponibles
4. **Téléchargez votre graphique** en cliquant sur le bouton vert

### Structure du Projet

```
data-analyzer/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.tsx          # Page principale avec logique d'analyse
│   │   ├── components/           # Composants réutilisables
│   │   └── index.css             # Styles globaux
│   └── public/                   # Ressources statiques
├── package.json
└── README.md
```

### Technologies Utilisées

- **React 19** : Framework JavaScript
- **TypeScript** : Typage statique
- **Tailwind CSS 4** : Framework CSS utilitaire
- **Chart.js** : Bibliothèque de visualisation
- **Vite** : Bundler et serveur de développement

### Formats de Fichiers

#### CSV
```csv
Mois,Ventes,Clients
Janvier,1500,45
Février,2100,52
Mars,1800,48
```

#### JSON
```json
[
  { "Mois": "Janvier", "Ventes": 1500, "Clients": 45 },
  { "Mois": "Février", "Ventes": 2100, "Clients": 52 },
  { "Mois": "Mars", "Ventes": 1800, "Clients": 48 }
]
```

### Améliorations Futures

- 📊 Aperçu des données brutes
- 📄 Export en PDF
- 📈 Statistiques avancées (moyenne, médiane, min, max)
- 🎨 Personnalisation des couleurs
- 📱 Support du glisser-déposer amélioré

### Licence

Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.

### Support

Pour toute question ou problème, veuillez ouvrir une issue sur GitHub.

---

## 🇬🇧 English

### About

Data Analyzer is a modern web application that allows you to:
- **Load your data** : Import CSV or JSON files
- **Analyze automatically** : Data is processed and analyzed in real-time
- **Visualize** : Generate 5 different types of charts (bar, line, pie, doughnut, radar)
- **Download** : Get your charts as PNG images

### Features

✨ **5 Chart Types**
- Bar chart
- Line chart
- Pie chart
- Doughnut chart
- Radar chart

🎯 **Intuitive Interface**
- Simple and clear upload area
- Easy chart type selection
- Explicit error messages
- Responsive and modern design

📥 **Supported Formats**
- CSV (Comma-Separated Values)
- JSON (JavaScript Object Notation)

💾 **Download**
- Export charts as high-quality PNG images

### Installation

1. Clone the repository:
```bash
git clone https://github.com/alibaba7447/data-analyzer.git
cd data-analyzer
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

4. Open your browser and go to `http://localhost:3000`

### Usage

1. **Click on the upload area** to select a CSV or JSON file
2. **Wait for analysis** - data is processed automatically
3. **Choose a chart type** from the 5 available options
4. **Download your chart** by clicking the green button

### Project Structure

```
data-analyzer/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.tsx          # Main page with analysis logic
│   │   ├── components/           # Reusable components
│   │   └── index.css             # Global styles
│   └── public/                   # Static assets
├── package.json
└── README.md
```

### Technologies Used

- **React 19** : JavaScript framework
- **TypeScript** : Static typing
- **Tailwind CSS 4** : Utility-first CSS framework
- **Chart.js** : Visualization library
- **Vite** : Build tool and dev server

### File Formats

#### CSV
```csv
Month,Sales,Clients
January,1500,45
February,2100,52
March,1800,48
```

#### JSON
```json
[
  { "Month": "January", "Sales": 1500, "Clients": 45 },
  { "Month": "February", "Sales": 2100, "Clients": 52 },
  { "Month": "March", "Sales": 1800, "Clients": 48 }
]
```

### Future Improvements

- 📊 Raw data preview
- 📄 PDF export
- 📈 Advanced statistics (average, median, min, max)
- 🎨 Color customization
- 📱 Enhanced drag-and-drop support

### License

This project is licensed under the MIT License. See the LICENSE file for details.

### Support

For any questions or issues, please open an issue on GitHub.

---

### Creator

**Bachir Bouhend**

---

**Made with ❤️ for data visualization**
