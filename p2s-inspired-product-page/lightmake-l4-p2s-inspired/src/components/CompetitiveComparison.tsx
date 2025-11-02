import React, { useState, useEffect } from 'react';
import { Check, X, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface ComparisonRow {
  metric: string;
  values: string[];
  advantage: number | null;
  importance: 'high' | 'medium' | 'low';
}

interface ComparisonCategory {
  category: string;
  rows: ComparisonRow[];
}

interface Competitor {
  name: string;
  isOurProduct: boolean;
  logo: string | null;
}

interface ComparisonData {
  competitors: Competitor[];
  comparison_categories: ComparisonCategory[];
}

const CompetitiveComparison: React.FC = () => {
  const [comparisonData, setComparisonData] = useState<ComparisonData | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/data/comparison.json')
      .then(response => response.json())
      .then(data => {
        setComparisonData(data);
        // Expand all categories by default
        const allCategories = new Set<string>(data.comparison_categories.map((cat: ComparisonCategory) => cat.category));
        setExpandedCategories(allCategories);
        setIsLoading(false);
      })
      .catch(error => {
        console.error('Error loading comparison data:', error);
        setIsLoading(false);
      });
  }, []);

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }
      return newSet;
    });
  };

  if (isLoading) {
    return (
      <section className="py-24 bg-pure-black">
        <div className="container mx-auto px-6">
          <div className="animate-pulse">
            <div className="h-12 bg-dark-surface rounded w-1/3 mb-4"></div>
            <div className="h-96 bg-dark-surface rounded"></div>
          </div>
        </div>
      </section>
    );
  }

  if (!comparisonData) {
    return null;
  }

  return (
    <section className="py-24 bg-pure-black relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-near-black via-pure-black to-near-black opacity-50"></div>
      
      <div className="container mx-auto px-6 max-w-[1400px] relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4 px-4 py-2 bg-bg-elevated rounded-full border border-phase2-comparison-winner/30">
            <AlertCircle className="w-4 h-4 text-phase2-comparison-winner" />
            <span className="text-sm font-medium text-phase2-comparison-winner uppercase tracking-wider">
              Competitive Analysis
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-text-primary to-phase2-comparison-winner bg-clip-text text-transparent">
            How L4 Stacks Up
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Direct comparison with leading 3D printing systems shows L4's clear advantages in multi-head technology, 
            precision, materials capability, and total cost of ownership
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-dark-surface rounded-2xl border border-border-subtle overflow-hidden shadow-card-elevation">
          {/* Table Header - Sticky */}
          <div className="sticky top-0 z-20 bg-dark-surface border-b-2 border-phase2-comparison-winner/30">
            <div className="grid grid-cols-5 gap-4 p-6">
              <div className="col-span-1">
                <h3 className="text-lg font-bold text-white">Features</h3>
              </div>
              {comparisonData.competitors.map((competitor, index) => (
                <div key={index} className={`col-span-1 text-center ${competitor.isOurProduct ? 'ring-2 ring-phase2-comparison-winner rounded-lg p-4 bg-phase2-comparison-winner/5' : ''}`}>
                  <h3 className={`text-sm font-bold ${competitor.isOurProduct ? 'text-phase2-comparison-winner' : 'text-white'}`}>
                    {competitor.name}
                  </h3>
                  {competitor.isOurProduct && (
                    <div className="mt-1 text-xs text-phase2-comparison-winner uppercase tracking-wide">Our Product</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Comparison Categories */}
          <div className="divide-y divide-border-subtle">
            {comparisonData.comparison_categories.map((category, catIndex) => {
              const isExpanded = expandedCategories.has(category.category);
              
              return (
                <div key={catIndex}>
                  {/* Category Header */}
                  <button
                    onClick={() => toggleCategory(category.category)}
                    className="w-full p-6 flex items-center justify-between hover:bg-hover-surface transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-lg font-bold text-white">{category.category}</div>
                      <div className="text-xs text-text-secondary">
                        {category.rows.length} metrics
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-text-secondary group-hover:text-white transition-colors" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-text-secondary group-hover:text-white transition-colors" />
                    )}
                  </button>

                  {/* Category Rows */}
                  {isExpanded && (
                    <div className="bg-near-black">
                      {category.rows.map((row, rowIndex) => (
                        <div 
                          key={rowIndex} 
                          className={`grid grid-cols-5 gap-4 p-4 border-t border-border-subtle hover:bg-hover-surface/50 transition-colors ${
                            row.advantage === 0 ? 'bg-phase2-comparison-winner/5' : ''
                          }`}
                        >
                          {/* Metric Name */}
                          <div className="col-span-1 flex items-center">
                            <span className="text-sm text-text-primary">{row.metric}</span>
                            {row.importance === 'high' && (
                              <div className="ml-2 px-2 py-0.5 bg-primary-500/20 rounded text-xs text-primary-500 font-medium">HIGH</div>
                            )}
                          </div>

                          {/* Values for each competitor */}
                          {row.values.map((value, valueIndex) => {
                            const isOurProduct = comparisonData.competitors[valueIndex].isOurProduct;
                            const hasAdvantage = row.advantage === valueIndex;
                            
                            return (
                              <div 
                                key={valueIndex} 
                                className={`col-span-1 flex items-center justify-center text-center p-3 rounded-lg ${
                                  isOurProduct && hasAdvantage 
                                    ? 'bg-phase2-comparison-winner/10 border border-phase2-comparison-winner/30' 
                                    : isOurProduct 
                                    ? 'bg-primary-500/5' 
                                    : ''
                                }`}
                              >
                                <div>
                                  <div className={`text-sm font-semibold ${
                                    isOurProduct && hasAdvantage 
                                      ? 'text-phase2-comparison-winner' 
                                      : isOurProduct 
                                      ? 'text-white' 
                                      : 'text-text-secondary'
                                  }`}>
                                    {value}
                                  </div>
                                  {isOurProduct && hasAdvantage && (
                                    <div className="mt-1 flex items-center justify-center gap-1">
                                      <Check className="w-3 h-3 text-phase2-comparison-winner" />
                                      <span className="text-xs text-phase2-comparison-winner font-medium">Best</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Summary */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-dark-surface p-6 rounded-xl border border-phase2-comparison-winner/30">
            <div className="text-4xl font-bold text-phase2-comparison-winner mb-2">5x</div>
            <div className="text-sm text-white font-semibold mb-1">Faster Throughput</div>
            <div className="text-xs text-text-secondary">vs single-head systems with 4-head simultaneous printing</div>
          </div>
          
          <div className="bg-dark-surface p-6 rounded-xl border border-phase2-comparison-winner/30">
            <div className="text-4xl font-bold text-phase2-comparison-winner mb-2">60%</div>
            <div className="text-sm text-white font-semibold mb-1">Lower Cost per Part</div>
            <div className="text-xs text-text-secondary">in batch production compared to competitors</div>
          </div>
          
          <div className="bg-dark-surface p-6 rounded-xl border border-phase2-comparison-winner/30">
            <div className="text-4xl font-bold text-phase2-comparison-winner mb-2">40+</div>
            <div className="text-sm text-white font-semibold mb-1">Engineering Materials</div>
            <div className="text-xs text-text-secondary">including PEEK, PEKK, and carbon fiber composites</div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-text-secondary mb-6">
            See how L4 can transform your production efficiency
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-phase2-comparison-winner hover:bg-phase2-comparison-winner/90 text-white rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-comparison-row group">
            Calculate Your ROI
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CompetitiveComparison;
