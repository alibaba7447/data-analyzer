import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, Download, AlertCircle, CheckCircle2 } from "lucide-react";
import { APP_TITLE } from "@/const";
import { useRef, useState, useEffect } from "react";

type ChartType = "bar" | "pie" | "line" | "radar" | "doughnut";

export default function Home() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fileName, setFileName] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasChart, setHasChart] = useState(false);
  const [chartData, setChartData] = useState<any>(null);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [rawData, setRawData] = useState<any[]>([]);

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const parseCSV = (text: string) => {
    const lines = text.trim().split("\n");
    if (lines.length < 2) throw new Error("Le fichier CSV doit contenir au moins 2 lignes");

    const headers = lines[0].split(",").map((h) => h.trim());
    const data: any[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(",").map((v) => v.trim());
      const row: any = {};
      headers.forEach((header, index) => {
        row[header] = isNaN(Number(values[index])) ? values[index] : Number(values[index]);
      });
      data.push(row);
    }

    return { headers, data };
  };

  const analyzeData = (data: any[], type: ChartType) => {
    if (data.length === 0) throw new Error("Aucune donnée à analyser");

    // Trouver la première colonne numérique
    const numericColumns = Object.keys(data[0]).filter((key) => typeof data[0][key] === "number");

    if (numericColumns.length === 0) throw new Error("Aucune colonne numérique trouvée");

    const column = numericColumns[0];
    const values = data.map((row) => row[column]);

    // Adapter le nombre d'éléments selon le type de graphique
    const maxItems = type === "pie" || type === "doughnut" ? 8 : 10;
    const labels = data.map((_, i) => `Item ${i + 1}`).slice(0, maxItems);
    const chartValues = values.slice(0, maxItems);

    const colors = [
      "rgba(255, 99, 132, 0.7)",
      "rgba(54, 162, 235, 0.7)",
      "rgba(255, 206, 86, 0.7)",
      "rgba(75, 192, 192, 0.7)",
      "rgba(153, 102, 255, 0.7)",
      "rgba(255, 159, 64, 0.7)",
      "rgba(199, 199, 199, 0.7)",
      "rgba(83, 102, 255, 0.7)",
    ];

    const borderColors = [
      "rgba(255, 99, 132, 1)",
      "rgba(54, 162, 235, 1)",
      "rgba(255, 206, 86, 1)",
      "rgba(75, 192, 192, 1)",
      "rgba(153, 102, 255, 1)",
      "rgba(255, 159, 64, 1)",
      "rgba(199, 199, 199, 1)",
      "rgba(83, 102, 255, 1)",
    ];

    return {
      labels,
      datasets: [
        {
          label: column,
          data: chartValues,
          backgroundColor: colors.slice(0, maxItems),
          borderColor: borderColors.slice(0, maxItems),
          borderWidth: 2,
          tension: type === "line" ? 0.4 : undefined,
        },
      ],
    };
  };

  const handleChartTypeChange = (newType: ChartType) => {
    if (rawData.length === 0) return;
    setChartType(newType);
    const newChartData = analyzeData(rawData, newType);
    setChartData(newChartData);
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      const text = await file.text();
      setFileName(file.name);

      let parsedData;
      if (file.name.endsWith(".csv")) {
        const parsed = parseCSV(text);
        parsedData = parsed.data;
      } else if (file.name.endsWith(".json")) {
        parsedData = JSON.parse(text);
        if (!Array.isArray(parsedData)) {
          throw new Error("Le fichier JSON doit contenir un tableau");
        }
      } else {
        throw new Error("Format de fichier non supporté. Utilisez CSV ou JSON.");
      }

      setRawData(parsedData);
      const chart = analyzeData(parsedData, "bar");
      setChartData(chart);
      setChartType("bar");
      setHasChart(true);
      setSuccess(`Fichier "${file.name}" analysé avec succès !`);
    } catch (err: any) {
      setError(err.message || "Erreur lors de la lecture du fichier");
      setHasChart(false);
    } finally {
      setIsLoading(false);
    }
  };

  const downloadChart = () => {
    if (!canvasRef.current) return;

    const link = document.createElement("a");
    link.href = canvasRef.current.toDataURL("image/png");
    link.download = `chart-${Date.now()}.png`;
    link.click();
  };

  useEffect(() => {
    if (!hasChart || !chartData || !canvasRef.current) return;

    // Charger Chart.js dynamiquement
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/chart.js";
    script.onload = () => {
      const ctx = canvasRef.current?.getContext("2d");
      if (ctx) {
        // Détruire le graphique précédent s'il existe
        if ((window as any).currentChart) {
          (window as any).currentChart.destroy();
        }

        const chartOptions: any = {
          responsive: true,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              display: true,
              position: chartType === "pie" || chartType === "doughnut" ? "bottom" : "top",
            },
            title: {
              display: true,
              text: "Analyse des données",
            },
          },
        };

        // Ajouter les échelles seulement pour les graphiques qui en ont besoin
        if (chartType !== "pie" && chartType !== "doughnut" && chartType !== "radar") {
          chartOptions.scales = {
            y: {
              beginAtZero: true,
            },
          };
        }

        (window as any).currentChart = new (window as any).Chart(ctx, {
          type: chartType,
          data: chartData,
          options: chartOptions,
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, [hasChart, chartData, chartType]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{APP_TITLE}</h1>
          <p className="text-lg text-gray-600">Analysez vos données et générez des visualisations en quelques clics</p>
        </div>

        {/* Main Card */}
        <Card className="p-8 shadow-lg">
          {/* Upload Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Étape 1 : Charger vos données</h2>
            <div
              onClick={handleFileClick}
              className="border-2 border-dashed border-blue-400 rounded-lg p-8 text-center cursor-pointer hover:bg-blue-50 transition-colors"
            >
              <Upload className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <p className="text-gray-700 font-medium mb-2">Cliquez pour sélectionner un fichier</p>
              <p className="text-sm text-gray-500">Formats supportés : CSV, JSON</p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.json"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
            {fileName && <p className="text-sm text-gray-600 mt-4">Fichier sélectionné : <strong>{fileName}</strong></p>}
          </div>

          {/* Alerts */}
          {error && (
            <Alert className="mb-6 border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="mb-6 border-green-200 bg-green-50">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">{success}</AlertDescription>
            </Alert>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              <p className="text-gray-600 mt-4">Analyse en cours...</p>
            </div>
          )}

          {/* Chart Section */}
          {hasChart && !isLoading && (
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Étape 2 : Visualisation</h2>
              
              {/* Chart Type Selection */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm font-semibold text-gray-700 mb-3">Type de graphique :</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { type: "bar" as ChartType, label: "Barres" },
                    { type: "line" as ChartType, label: "Courbes" },
                    { type: "pie" as ChartType, label: "Camembert" },
                    { type: "doughnut" as ChartType, label: "Donut" },
                    { type: "radar" as ChartType, label: "Radar" },
                  ].map((option) => (
                    <Button
                      key={option.type}
                      onClick={() => handleChartTypeChange(option.type)}
                      className={`${
                        chartType === option.type
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
                      } font-medium py-2 px-4 rounded-lg transition-colors`}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 mb-6 border border-gray-200">
                <canvas ref={canvasRef}></canvas>
              </div>

              {/* Download Button */}
              <div className="flex gap-4">
                <Button
                  onClick={downloadChart}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Télécharger le graphique
                </Button>
                <Button
                  onClick={handleFileClick}
                  variant="outline"
                  className="flex-1 font-semibold py-3 rounded-lg"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  Charger un autre fichier
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Info Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">1</div>
            <h3 className="font-semibold text-gray-800 mb-2">Charger</h3>
            <p className="text-sm text-gray-600">Sélectionnez un fichier CSV ou JSON</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">2</div>
            <h3 className="font-semibold text-gray-800 mb-2">Analyser</h3>
            <p className="text-sm text-gray-600">Les données sont traitées automatiquement</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
            <h3 className="font-semibold text-gray-800 mb-2">Télécharger</h3>
            <p className="text-sm text-gray-600">Récupérez votre graphique en PNG</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
