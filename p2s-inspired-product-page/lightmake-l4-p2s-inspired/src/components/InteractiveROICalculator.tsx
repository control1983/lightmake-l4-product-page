import React, { useState, useEffect } from 'react';
import { Calculator, DollarSign, TrendingUp, Clock, Users, Zap, Download, ArrowRight } from 'lucide-react';

interface CalculatorInputs {
  printVolume: number;
  currentPrinterCost: number;
  laborCostPerHour: number;
  materialCostPerKg: number;
  annualMaintenance: number;
  averagePartTime: number;
  partsPerMonth: number;
}

interface ROIResults {
  l4TotalCost: number;
  competitorTotalCost: number;
  savings: number;
  roiPercentage: number;
  paybackMonths: number;
  timeEfficiency: number;
  materialEfficiency: number;
}

const InteractiveROICalculator: React.FC = () => {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    printVolume: 500, // parts per month
    currentPrinterCost: 15000, // USD
    laborCostPerHour: 25, // USD
    materialCostPerKg: 85, // USD
    annualMaintenance: 2500, // USD
    averagePartTime: 4, // hours
    partsPerMonth: 500
  });

  const [results, setResults] = useState<ROIResults | null>(null);
  const [activeTab, setActiveTab] = useState<'calculator' | 'comparison' | 'analysis'>('calculator');

  // L4 Specifications
  const l4Specs = {
    cost: 45000, // USD
    printHeads: 4,
    efficiency: 4, // 4x faster due to 4 heads
    materialWaste: 0.15, // 15% waste reduction
    maintenance: 0.7, // 30% less maintenance
    uptime: 0.95 // 95% uptime vs 85% competitor
  };

  // Calculate ROI
  useEffect(() => {
    const calculateROI = () => {
      const { printVolume, currentPrinterCost, laborCostPerHour, materialCostPerKg, annualMaintenance, averagePartTime } = inputs;
      
      // Annual calculations
      const annualParts = printVolume * 12;
      const annualMaterialCost = (annualParts * 0.1 * materialCostPerKg); // Assume 0.1kg per part average
      
      // Competitor (single head) costs
      const competitorPrintTime = annualParts * averagePartTime;
      const competitorLaborCost = competitorPrintTime * laborCostPerHour;
      const competitorMaterialCost = annualMaterialCost;
      const competitorMaintenanceCost = annualMaintenance;
      const competitorTotalAnnual = competitorLaborCost + competitorMaterialCost + competitorMaintenanceCost;
      const competitorTotalCost = currentPrinterCost + (competitorTotalAnnual * 3); // 3-year TCO
      
      // L4 (4-head) costs
      const l4PrintTime = competitorPrintTime / l4Specs.efficiency; // 4x faster
      const l4LaborCost = l4PrintTime * laborCostPerHour;
      const l4MaterialCost = annualMaterialCost * (1 - l4Specs.materialWaste); // 15% less waste
      const l4MaintenanceCost = annualMaintenance * l4Specs.maintenance; // 30% less maintenance
      const l4TotalAnnual = l4LaborCost + l4MaterialCost + l4MaintenanceCost;
      const l4TotalCost = l4Specs.cost + (l4TotalAnnual * 3); // 3-year TCO
      
      // Results
      const savings = competitorTotalCost - l4TotalCost;
      const roiPercentage = (savings / l4Specs.cost) * 100;
      const paybackMonths = l4Specs.cost / ((competitorTotalAnnual - l4TotalAnnual) / 12);
      const timeEfficiency = ((competitorPrintTime - l4PrintTime) / competitorPrintTime) * 100;
      const materialEfficiency = l4Specs.materialWaste * 100;

      setResults({
        l4TotalCost,
        competitorTotalCost,
        savings,
        roiPercentage,
        paybackMonths,
        timeEfficiency,
        materialEfficiency
      });
    };

    calculateROI();
  }, [inputs]);

  const handleInputChange = (field: keyof CalculatorInputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);
  };

  const formatPercentage = (percentage: number) => {
    return `${percentage.toFixed(1)}%`;
  };

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-bg-elevated rounded-full border-2 border-phase2-calculator-primary w-fit shadow-glow-calculator">
            <Calculator className="w-5 h-5 text-phase2-calculator-primary" />
            <span className="text-phase2-calculator-primary font-medium">ROI Calculator</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Calculate Your Investment Return
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover the quantifiable business value of upgrading to the L4's 4-head simultaneous printing technology. 
            Real TCO analysis with your specific requirements.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-bg-elevated rounded-lg p-1 border border-gray-800">
            {[
              { key: 'calculator', label: 'Calculator', icon: Calculator },
              { key: 'comparison', label: 'Comparison', icon: TrendingUp },
              { key: 'analysis', label: 'Analysis', icon: DollarSign }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`px-6 py-3 rounded-md font-medium transition-all duration-200 flex items-center gap-2 ${
                  activeTab === key
                    ? 'bg-phase2-calculator-primary text-white shadow-md'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Calculator Tab */}
        {activeTab === 'calculator' && (
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Input Panel */}
            <div className="bg-bg-elevated border border-gray-800 rounded-xl p-8 shadow-calculator-panel">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Zap className="w-6 h-6 text-phase2-calculator-primary" />
                Your Requirements
              </h3>
              
              <div className="space-y-6">
                {[
                  { label: 'Monthly Print Volume', field: 'partsPerMonth', value: inputs.partsPerMonth, unit: 'parts', min: 50, max: 10000, step: 50 },
                  { label: 'Current Printer Investment', field: 'currentPrinterCost', value: inputs.currentPrinterCost, unit: 'USD', min: 5000, max: 100000, step: 1000 },
                  { label: 'Labor Cost per Hour', field: 'laborCostPerHour', value: inputs.laborCostPerHour, unit: 'USD', min: 15, max: 100, step: 5 },
                  { label: 'Material Cost per Kg', field: 'materialCostPerKg', value: inputs.materialCostPerKg, unit: 'USD', min: 20, max: 200, step: 5 },
                  { label: 'Annual Maintenance Cost', field: 'annualMaintenance', value: inputs.annualMaintenance, unit: 'USD', min: 500, max: 10000, step: 250 },
                  { label: 'Average Part Print Time', field: 'averagePartTime', value: inputs.averagePartTime, unit: 'hours', min: 0.5, max: 24, step: 0.5 }
                ].map(({ label, field, value, unit, min, max, step }) => (
                  <div key={field}>
                    <label className="block text-white font-medium mb-2">{label}</label>
                    <div className="relative">
                      <input
                        type="number"
                        min={min}
                        max={max}
                        step={step}
                        value={value}
                        onChange={(e) => handleInputChange(field as keyof CalculatorInputs, parseFloat(e.target.value) || 0)}
                        className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:border-phase2-calculator-primary focus:outline-none focus:ring-2 focus:ring-phase2-calculator-primary/20"
                      />
                      <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">
                        {unit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Results Panel */}
            <div className="bg-bg-elevated border border-gray-800 rounded-xl p-8 shadow-calculator-panel">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-green-400" />
                3-Year ROI Analysis
              </h3>
              
              {results && (
                <div className="space-y-6">
                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-500/30 rounded-lg p-4">
                      <div className="text-green-400 text-sm font-medium mb-1">Total Savings</div>
                      <div className="text-2xl font-bold text-white">{formatCurrency(results.savings)}</div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/30 rounded-lg p-4">
                      <div className="text-blue-400 text-sm font-medium mb-1">ROI Percentage</div>
                      <div className="text-2xl font-bold text-white">{formatPercentage(results.roiPercentage)}</div>
                    </div>
                  </div>

                  {/* Payback Period */}
                  <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/30 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-purple-400" />
                      <div className="text-purple-400 text-sm font-medium">Payback Period</div>
                    </div>
                    <div className="text-xl font-bold text-white">{results.paybackMonths.toFixed(1)} months</div>
                  </div>

                  {/* Efficiency Gains */}
                  <div className="space-y-3">
                    <h4 className="text-white font-semibold">Efficiency Improvements</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Time Efficiency</span>
                        <span className="text-orange-400 font-medium">+{formatPercentage(results.timeEfficiency)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Material Savings</span>
                        <span className="text-green-400 font-medium">+{formatPercentage(results.materialEfficiency)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Maintenance Reduction</span>
                        <span className="text-blue-400 font-medium">+30%</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button className="flex-1 bg-phase2-calculator-primary hover:bg-blue-600 text-white px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      Download Report
                    </button>
                    <button className="px-4 py-3 border border-phase2-calculator-primary text-phase2-calculator-primary hover:bg-phase2-calculator-primary hover:text-white rounded-lg font-medium transition-colors flex items-center gap-2">
                      Share Analysis
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Comparison Tab */}
        {activeTab === 'comparison' && results && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-bg-elevated border border-gray-800 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-8 text-center">L4 vs. Single-Head Competitors</h3>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Competitor */}
                <div className="text-center">
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6 mb-4">
                    <h4 className="text-xl font-bold text-red-400 mb-2">Current Solution</h4>
                    <div className="text-3xl font-bold text-white">{formatCurrency(results.competitorTotalCost)}</div>
                    <div className="text-red-300 text-sm">3-Year Total Cost</div>
                  </div>
                  <ul className="text-gray-400 text-sm space-y-2">
                    <li>• Single-head sequential printing</li>
                    <li>• Higher labor requirements</li>
                    <li>• Standard material efficiency</li>
                    <li>• Typical maintenance schedule</li>
                  </ul>
                </div>

                {/* L4 */}
                <div className="text-center">
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6 mb-4">
                    <h4 className="text-xl font-bold text-green-400 mb-2">Lightmake L4</h4>
                    <div className="text-3xl font-bold text-white">{formatCurrency(results.l4TotalCost)}</div>
                    <div className="text-green-300 text-sm">3-Year Total Cost</div>
                  </div>
                  <ul className="text-gray-400 text-sm space-y-2">
                    <li>• 4-head simultaneous printing</li>
                    <li>• 75% reduction in labor time</li>
                    <li>• 15% material waste reduction</li>
                    <li>• 30% lower maintenance costs</li>
                  </ul>
                </div>
              </div>

              {/* Savings Highlight */}
              <div className="mt-8 text-center">
                <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30 rounded-xl p-6">
                  <div className="text-green-400 text-lg font-medium mb-2">Your Total Savings</div>
                  <div className="text-4xl font-bold text-white mb-2">{formatCurrency(results.savings)}</div>
                  <div className="text-gray-300">Over 3 years with {formatPercentage(results.roiPercentage)} ROI</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analysis Tab */}
        {activeTab === 'analysis' && results && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-bg-elevated border border-gray-800 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-8">Business Impact Analysis</h3>
              
              <div className="space-y-8">
                {/* Production Capacity */}
                <div>
                  <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-phase2-calculator-primary" />
                    Production Capacity Impact
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-gray-800/50 rounded-lg p-4">
                      <div className="text-gray-400 text-sm mb-1">Monthly Output</div>
                      <div className="text-2xl font-bold text-white">{inputs.partsPerMonth * 4}</div>
                      <div className="text-green-400 text-sm">+300% capacity</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-4">
                      <div className="text-gray-400 text-sm mb-1">Time Saved</div>
                      <div className="text-2xl font-bold text-white">{results.timeEfficiency.toFixed(0)}%</div>
                      <div className="text-blue-400 text-sm">Per production run</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-4">
                      <div className="text-gray-400 text-sm mb-1">Labor Efficiency</div>
                      <div className="text-2xl font-bold text-white">4:1</div>
                      <div className="text-purple-400 text-sm">Output ratio</div>
                    </div>
                  </div>
                </div>

                {/* Competitive Advantages */}
                <div>
                  <h4 className="text-xl font-semibold text-white mb-4">Competitive Advantages</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { title: 'Faster Time-to-Market', description: 'Reduce prototype and production timelines by 75%', icon: '🚀' },
                      { title: 'Scalable Production', description: 'Handle large orders without additional equipment', icon: '📈' },
                      { title: 'Cost Leadership', description: 'Lower per-part costs enable competitive pricing', icon: '💰' },
                      { title: 'Quality Consistency', description: 'Simultaneous printing ensures batch uniformity', icon: '✅' }
                    ].map((advantage, index) => (
                      <div key={index} className="bg-gray-800/50 rounded-lg p-4">
                        <div className="text-2xl mb-2">{advantage.icon}</div>
                        <div className="text-white font-semibold mb-1">{advantage.title}</div>
                        <div className="text-gray-400 text-sm">{advantage.description}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Risk Mitigation */}
                <div>
                  <h4 className="text-xl font-semibold text-white mb-4">Risk Mitigation</h4>
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-6">
                    <div className="flex items-start gap-4">
                      <div className="text-yellow-400 text-2xl">⚡</div>
                      <div>
                        <div className="text-white font-semibold mb-2">Redundancy & Reliability</div>
                        <div className="text-gray-300 text-sm">
                          With 4 independent print heads, equipment failure risk is distributed. If one head requires maintenance, 
                          production continues at 75% capacity instead of complete shutdown.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-phase2-calculator-primary/10 to-purple-500/10 border border-phase2-calculator-primary/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Transform Your Production?
            </h3>
            <p className="text-gray-300 mb-6">
              Schedule a consultation to discuss your specific requirements and see the L4 in action.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-phase2-calculator-primary hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Schedule Demo
              </button>
              <button className="border border-phase2-calculator-primary text-phase2-calculator-primary hover:bg-phase2-calculator-primary hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Download Full Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveROICalculator;