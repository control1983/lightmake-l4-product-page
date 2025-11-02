import React, { useState, useEffect } from 'react';
import { Search, Filter, CheckCircle, Thermometer, Zap, Target, Award } from 'lucide-react';

interface MaterialSpecifications {
  nozzle_temp?: string;
  bed_temp?: string;
  tensile_strength?: string;
  flexural_modulus?: string;
  heat_deflection?: string;
  chemical_resistance?: string;
  density?: string;
  metal_content?: string;
  finish?: string;
}

interface Material {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  specifications: MaterialSpecifications;
  applications: string[];
  certifications: string[];
  availability: string;
  difficulty: string;
}

interface MaterialsData {
  categories: string[];
  materials: Material[];
}

const MaterialsDatabase: React.FC = () => {
  const [materialsData, setMaterialsData] = useState<MaterialsData | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Materials');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filteredMaterials, setFilteredMaterials] = useState<Material[]>([]);

  useEffect(() => {
    const loadMaterials = async () => {
      try {
        const response = await fetch('/data/materials.json');
        const data = await response.json();
        setMaterialsData(data);
        setFilteredMaterials(data.materials);
      } catch (error) {
        console.error('Failed to load materials data:', error);
      }
    };

    loadMaterials();
  }, []);

  useEffect(() => {
    if (!materialsData) return;

    let filtered = materialsData.materials;

    // Filter by category
    if (selectedCategory !== 'All Materials') {
      filtered = filtered.filter(material => 
        material.category === selectedCategory || material.subcategory === selectedCategory
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(material =>
        material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        material.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        material.applications.some(app => app.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredMaterials(filtered);
  }, [materialsData, selectedCategory, searchTerm]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Intermediate': return '#f59e0b';
      case 'Advanced': return '#ec4899';
      case 'Expert': return '#dc2626';
      default: return '#10b981';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Engineering Thermoplastics': return '#8b5cf6';
      case 'Carbon Fiber Composites': return '#f97316';
      case 'Metal-Filled': return '#64748b';
      case 'High-Temperature': return '#dc2626';
      case 'Biocompatible': return '#ec4899';
      case 'Specialized': return '#06b6d4';
      default: return '#6366f1';
    }
  };

  if (!materialsData) {
    return (
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-gray-400">Loading materials database...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-bg-elevated rounded-full border-2 border-phase2-database-filter w-fit shadow-glow-advantage">
            <Target className="w-5 h-5 text-phase2-database-filter" />
            <span className="text-phase2-database-filter font-medium">Materials Compatibility Database</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            40+ Engineering-Grade Materials
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Advanced material compatibility with precise specifications for aerospace, medical, and industrial applications. 
            From PEEK to carbon fiber composites.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search materials, applications, properties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-bg-elevated border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-12 pr-8 py-3 bg-bg-elevated border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 min-w-[200px]"
            >
              {materialsData.categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-gray-400">
            Showing {filteredMaterials.length} materials
            {selectedCategory !== 'All Materials' && ` in ${selectedCategory}`}
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </div>

        {/* Materials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMaterials.map((material) => (
            <div
              key={material.id}
              className="bg-bg-elevated border border-gray-800 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-glow-advantage group"
            >
              {/* Material Header */}
              <div className="mb-4">
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="px-3 py-1 rounded-full text-sm font-medium border-2"
                    style={{
                      backgroundColor: `${getCategoryColor(material.category)}20`,
                      borderColor: getCategoryColor(material.category),
                      color: getCategoryColor(material.category)
                    }}
                  >
                    {material.category}
                  </div>
                  <div
                    className="px-2 py-1 rounded text-xs font-medium"
                    style={{
                      backgroundColor: `${getDifficultyColor(material.difficulty)}20`,
                      color: getDifficultyColor(material.difficulty)
                    }}
                  >
                    {material.difficulty}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {material.name}
                </h3>
                <p className="text-gray-400 text-sm">{material.description}</p>
              </div>

              {/* Key Specifications */}
              <div className="mb-4">
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-primary" />
                  Key Specs
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {material.specifications.nozzle_temp && (
                    <div>
                      <span className="text-gray-400">Nozzle:</span>
                      <span className="text-white ml-1">{material.specifications.nozzle_temp}</span>
                    </div>
                  )}
                  {material.specifications.tensile_strength && (
                    <div>
                      <span className="text-gray-400">Strength:</span>
                      <span className="text-white ml-1">{material.specifications.tensile_strength}</span>
                    </div>
                  )}
                  {material.specifications.heat_deflection && (
                    <div>
                      <span className="text-gray-400">Heat:</span>
                      <span className="text-white ml-1">{material.specifications.heat_deflection}</span>
                    </div>
                  )}
                  {material.specifications.chemical_resistance && (
                    <div>
                      <span className="text-gray-400">Chemical:</span>
                      <span className="text-white ml-1">{material.specifications.chemical_resistance}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Applications */}
              <div className="mb-4">
                <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-primary" />
                  Applications
                </h4>
                <div className="flex flex-wrap gap-1">
                  {material.applications.slice(0, 3).map((app, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-800 text-gray-300 rounded text-xs"
                    >
                      {app}
                    </span>
                  ))}
                  {material.applications.length > 3 && (
                    <span className="px-2 py-1 bg-gray-800 text-gray-400 rounded text-xs">
                      +{material.applications.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Certifications */}
              {material.certifications.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                    <Award className="w-4 h-4 text-primary" />
                    Certifications
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {material.certifications.map((cert, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-green-900/30 text-green-400 rounded text-xs border border-green-500/30"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Availability */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 text-sm font-medium">{material.availability}</span>
                </div>
                <button className="text-primary hover:text-primary-light text-sm font-medium hover:underline">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredMaterials.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-600" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No materials found</h3>
            <p className="text-gray-400">
              Try adjusting your search criteria or category filter
            </p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Need a Custom Material Profile?
            </h3>
            <p className="text-gray-300 mb-6">
              Our materials engineering team can optimize print profiles for your specific application requirements.
            </p>
            <button className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Contact Materials Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MaterialsDatabase;