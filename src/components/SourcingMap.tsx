import React, { useState, useEffect } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  MapPin,
  Wheat,
  Sparkles,
  Award,
  Layers,
  ChevronRight,
  ExternalLink,
  Info,
  Compass,
} from 'lucide-react';

export interface IngredientSource {
  id: string;
  name: string;
  farmOrEstate: string;
  region: string;
  country: string;
  category: 'dairy' | 'grains' | 'chocolate' | 'salt' | 'fruits';
  coordinates: { lat: number; lng: number };
  heroIngredient: string;
  specs: string;
  partnerSince: number;
  terroirStory: string;
  farmerQuote: string;
  linkedProducts: string[];
  harvestSeason: string;
  iconType: string;
}

export const INGREDIENT_SOURCES: IngredientSource[] = [
  {
    id: 'isigny-butter',
    name: 'AOP Churned Cultured Butter (84% Butterfat)',
    farmOrEstate: "Coopérative Isigny Sainte-Mère",
    region: 'Isigny-sur-Mer, Normandy',
    country: 'France',
    category: 'dairy',
    coordinates: { lat: 49.3194, lng: -1.1028 },
    heroIngredient: 'Beurre de Baratte AOP d’Isigny',
    specs: '84% butterfat, slow 18-hour culturing, sweet golden hazelnut aroma',
    partnerSince: 2017,
    terroirStory:
      'Pastured along the salt-spray marshlands of the Cotentin peninsula. The grass is uniquely rich in iodine and beta-carotene, giving our viennoiserie its deep golden crumb and unmatched 81-layer honeycomb lamination.',
    farmerQuote:
      '“Slow-churning cream after overnight natural ripening preserves the milk fat globules intact. You can taste the sea mist in every bite.”',
    linkedProducts: ['Signature Butter Croissant', 'Pain au Chocolat', 'Kouign-Amann', 'Brioche Feuilletée'],
    harvestSeason: 'Peak Spring & Autumn Flush',
    iconType: 'butter',
  },
  {
    id: 'colagne-flour',
    name: 'Cold Stoneground Heritage T55 & Rye Flour',
    farmOrEstate: 'Moulin de Colagne (Water-Powered Mill)',
    region: 'Chirac, Auvergne-Rhône-Alpes',
    country: 'France',
    category: 'grains',
    coordinates: { lat: 44.5125, lng: 3.2481 },
    heroIngredient: 'Farine de Meule de Pierre Tradition',
    specs: 'Type 55 & T130 Heritage Rye, cold-milled between natural flint stones',
    partnerSince: 2018,
    terroirStory:
      'Powered uninterrupted by the Colagne river since the 13th century. Cold stone rotation keeps flour temperatures below 30°C, preserving living cereal enzymes, natural lipids, and the wheat germ that fuels our wild starter.',
    farmerQuote:
      '“A steel roller destroys the soul of the grain; stone wheels gently caress the wheat so the sourdough breathes with wild vitality.”',
    linkedProducts: ['48-Hour Heritage Sourdough Boule', 'Pain de Campagne', 'French Baguette Tradition'],
    harvestSeason: 'Late Summer Harvest',
    iconType: 'wheat',
  },
  {
    id: 'guerande-salt',
    name: 'Hand-Harvested Sel Gris & Fleur de Sel',
    farmOrEstate: 'Les Marais Salants de Guérande',
    region: 'Guérande Peninsula, Brittany',
    country: 'France',
    category: 'salt',
    coordinates: { lat: 47.3283, lng: -2.4286 },
    heroIngredient: 'Fleur de Sel & Sel Gris Marin',
    specs: 'Unwashed, sun-dried, naturally rich in magnesium, potassium, and calcium',
    partnerSince: 2016,
    terroirStory:
      'Skimmed by hand from the water surface using long wooden lousses by artisan paludiers. The unrefined grey clay beds infuse subtle oceanic minerality that rounds off sourdough bitterness and caramel sweetness.',
    farmerQuote:
      '“Only three elements shape our salt: ocean tides, Atlantic sunshine, and the summer breeze across the salt marshes.”',
    linkedProducts: ['Salted Caramel Cruffins', 'Fleur de Sel Sable Cookies', 'Heritage Sourdough Crust'],
    harvestSeason: 'July & August High Sun',
    iconType: 'salt',
  },
  {
    id: 'valrhona-cocoa',
    name: 'Grand Cru Caraïbe 66% Single-Origin Cocoa',
    farmOrEstate: 'Chocolaterie Valrhona Estate',
    region: 'Tain-l’Hermitage, Rhône Valley',
    country: 'France',
    category: 'chocolate',
    coordinates: { lat: 45.0708, lng: 4.8433 },
    heroIngredient: 'Chocolat Noir Caraïbe 66%',
    specs: 'Direct-trade Trinitario beans, slow conched with roasted dried fruit notes',
    partnerSince: 2019,
    terroirStory:
      'Crafted in the steep terraced hills along the Rhône river. Caraïbe blends beans from small coastal Caribbean cooperatives, offering a mellow balance of round roasted nuts and subtle woody cacao bitterness that melts harmoniously inside laminated dough.',
    farmerQuote:
      '“We roast at low heat to preserve delicate citrus blossom aromas and deep, resonant cocoa butter richness.”',
    linkedProducts: ['Pain au Chocolat Grand Cru', 'Valrhona Fondant Tart', 'Triple Chocolate Brioche'],
    harvestSeason: 'Year-Round Sustainable Batches',
    iconType: 'chocolate',
  },
  {
    id: 'bronte-pistachio',
    name: 'PDO Bronte Green Pistachios (Pistacchio Verde)',
    farmOrEstate: 'Tenuta dell’Etna Pistachio Groves',
    region: 'Bronte, Mount Etna, Sicily',
    country: 'Italy',
    category: 'chocolate',
    coordinates: { lat: 37.7894, lng: 14.8322 },
    heroIngredient: 'Pistacchio Verde di Bronte DOP',
    specs: 'Volcanic basalt soil grown, biennial hand-harvest, emerald green kernel',
    partnerSince: 2021,
    terroirStory:
      'Roots cling tenaciously to the jagged lava flows of Mount Etna. With no synthetic fertilizers or automated machinery, each tree is hand-harvested every two years, concentrating ethereal resins and deep nutty sweetness.',
    farmerQuote:
      '“The volcano gives our pistachios an electric green color and aromatic intensity found nowhere else on earth.”',
    linkedProducts: ['Bronte Pistachio Escargot', 'Pistachio Raspberry Choux', 'Bespoke Celebration Cakes'],
    harvestSeason: 'Biennial September Harvest',
    iconType: 'pistachio',
  },
  {
    id: 'alsace-strawberries',
    name: 'Mara des Bois Wild Mountain Strawberries',
    farmOrEstate: 'Vergers Biodynamiques d’Alsace',
    region: 'Ribeauvillé, Grand Est / Alsace',
    country: 'France',
    category: 'fruits',
    coordinates: { lat: 48.1945, lng: 7.3195 },
    heroIngredient: 'Fraises Mara des Bois de Plein Champ',
    specs: 'Organic open-field cultivation, intense alpine woodland perfume',
    partnerSince: 2020,
    terroirStory:
      'Grown at the sunny foothills of the Vosges mountains. Picked at first dawn and delivered chilled within 24 hours to our pastry atelier, these heirloom berries combine the sweetness of cultivated strawberries with wild alpine musk.',
    farmerQuote:
      '“We let the fruit ripen fully under the Vosges sunshine—never picked early for shipping durability. Real flavor requires patience.”',
    linkedProducts: ['Mara des Bois Frangipane Tart', 'Wild Berry Brioche Bun', 'Summer Layer Cakes'],
    harvestSeason: 'May through September',
    iconType: 'fruit',
  },
  {
    id: 'provence-honey',
    name: 'Raw Lavender Blossom Mountain Honey',
    farmOrEstate: 'Rucher Sauvage du Verdon',
    region: 'Valensole Plateau, Provence',
    country: 'France',
    category: 'fruits',
    coordinates: { lat: 43.8378, lng: 5.9842 },
    heroIngredient: 'Miel de Lavande Maritime Cru',
    specs: 'Unpasteurized, cold-spun, delicate floral acidity and pearlescent creaminess',
    partnerSince: 2018,
    terroirStory:
      'Hives nestled on high limestone plateaus amidst purple lavender seas. Unheated and unblended to protect volatile floral terpenes, this honey gently sweetens our brioche doughs and glaze reductions.',
    farmerQuote:
      '“The bees forage only during the three weeks of peak lavender bloom. It captures the warm Provencal summer in a jar.”',
    linkedProducts: ['Lavender Honey Glazed Croissant', 'Pain d’Épices', 'Honey Almond Bostock'],
    harvestSeason: 'July Harvest',
    iconType: 'honey',
  },
];

// Helper component to smoothly center & zoom map when selected farm changes
function MapCameraController({ selectedFarm }: { selectedFarm: IngredientSource | null }) {
  const map = useMap();

  useEffect(() => {
    if (map && selectedFarm) {
      map.panTo(selectedFarm.coordinates);
      map.setZoom(8);
    }
  }, [map, selectedFarm]);

  return null;
}

export const SourcingMap: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedFarm, setSelectedFarm] = useState<IngredientSource | null>(INGREDIENT_SOURCES[0]);
  const [apiKey, setApiKey] = useState<string>(
    import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  );

  // Fetch API key dynamically from server config if Vite env is not preloaded
  useEffect(() => {
    if (!apiKey) {
      fetch('/api/maps-config')
        .then((res) => res.json())
        .then((data) => {
          if (data.apiKey) {
            setApiKey(data.apiKey);
          }
        })
        .catch(() => {});
    }
  }, [apiKey]);

  const filteredSources = INGREDIENT_SOURCES.filter((s) => {
    if (selectedCategory === 'all') return true;
    return s.category === selectedCategory;
  });

  const categories = [
    { id: 'all', label: 'All Terroirs' },
    { id: 'dairy', label: 'AOP Butter & Cream' },
    { id: 'grains', label: 'Stoneground Grains' },
    { id: 'chocolate', label: 'Cacao & Pistachios' },
    { id: 'salt', label: 'Ocean Salts' },
    { id: 'fruits', label: 'Heirloom Fruits & Honey' },
  ];

  return (
    <section id="sourcing-map" className="py-24 bg-[#F5EFE6] text-[#2B170E] border-t border-[#D4A373]/30 relative overflow-hidden">
      {/* Decorative Warm Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4A373]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#C59B27]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2B170E]/5 border border-[#D4A373]/40 rounded-full text-xs font-semibold uppercase tracking-widest text-[#935E28] mb-3">
            <Compass className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>Traceability & Artisan Terroir</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1B0D07] tracking-tight">
            Where Our Ingredients Begin
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#2B170E]/75 leading-relaxed font-light">
            Every loaf of sourdough and laminated pastry honors the farmers, millers, and paludiers who steward centuries-old agricultural traditions across France and the Mediterranean.
          </p>

          {/* Terroir Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  const firstMatch = INGREDIENT_SOURCES.find(
                    (s) => cat.id === 'all' || s.category === cat.id
                  );
                  if (firstMatch) setSelectedFarm(firstMatch);
                }}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#1B0D07] text-[#FAF6F0] shadow-sm'
                    : 'bg-white/80 hover:bg-white text-[#2B170E]/80 border border-[#D4A373]/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Map Container Column */}
          <div className="lg:col-span-8 bg-white p-2.5 sm:p-3 rounded-sm border border-[#D4A373]/40 shadow-xl">
            {/* Map Header with coordinates status */}
            <div className="px-3 py-2 bg-[#FAF6F0] border border-[#D4A373]/25 rounded-xs flex flex-wrap items-center justify-between gap-2 mb-2.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <span className="font-medium text-[#1B0D07]">
                  {selectedFarm ? `${selectedFarm.farmOrEstate}` : 'Active Terroir Map'}
                </span>
                <span className="text-[#2B170E]/60 text-[11px] hidden sm:inline">
                  ({selectedFarm?.region})
                </span>
              </div>
              <div className="text-[11px] font-mono text-[#935E28]">
                {selectedFarm
                  ? `${selectedFarm.coordinates.lat.toFixed(4)}°N, ${selectedFarm.coordinates.lng.toFixed(4)}°E`
                  : 'Europe & Mediterranean'}
              </div>
            </div>

            {/* Google Map Canvas (Explicit Height to satisfy CF2) */}
            <div className="w-full h-[460px] sm:h-[540px] rounded-xs overflow-hidden relative border border-[#D4A373]/20 bg-[#FAF6F0]">
              <APIProvider apiKey={apiKey} libraries={['marker']}>
                <Map
                  mapId="DEMO_MAP_ID"
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  defaultCenter={{ lat: 46.5, lng: 3.0 }}
                  defaultZoom={5}
                  gestureHandling="greedy"
                  disableDefaultUI={false}
                  className="w-full h-full"
                >
                  <MapCameraController selectedFarm={selectedFarm} />

                  {/* Render Advanced Markers for all filtered farms */}
                  {filteredSources.map((source) => {
                    const isSelected = selectedFarm?.id === source.id;
                    return (
                      <AdvancedMarker
                        key={source.id}
                        position={source.coordinates}
                        title={source.heroIngredient}
                        onClick={() => setSelectedFarm(source)}
                      >
                        <Pin
                          background={isSelected ? '#1B0D07' : '#C59B27'}
                          borderColor={isSelected ? '#F3D082' : '#8A6818'}
                          glyphColor={isSelected ? '#F3D082' : '#FAF6F0'}
                          scale={isSelected ? 1.35 : 1.1}
                        />
                      </AdvancedMarker>
                    );
                  })}

                  {/* Anchored InfoWindow for Selected Farm */}
                  {selectedFarm && (
                    <InfoWindow
                      position={selectedFarm.coordinates}
                      maxWidth={320}
                      onCloseClick={() => setSelectedFarm(null)}
                      headerContent={
                        <div className="font-serif font-bold text-sm text-[#1B0D07] pr-2">
                          {selectedFarm.farmOrEstate}
                        </div>
                      }
                    >
                      <div className="p-1 space-y-2 text-xs text-[#2B170E]">
                        <div className="flex items-center gap-1.5 text-[11px] text-[#935E28] font-medium">
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          <span>{selectedFarm.region}, {selectedFarm.country}</span>
                        </div>

                        <div className="bg-[#FAF6F0] p-2 rounded-xs border border-[#D4A373]/30">
                          <p className="font-semibold text-[#1B0D07] text-[12px]">
                            {selectedFarm.heroIngredient}
                          </p>
                          <p className="text-[10px] text-[#2B170E]/70 mt-0.5">
                            {selectedFarm.specs}
                          </p>
                        </div>

                        <p className="text-[11px] leading-relaxed text-[#2B170E]/85">
                          {selectedFarm.terroirStory}
                        </p>

                        <div className="pt-1.5 border-t border-[#D4A373]/20">
                          <span className="text-[10px] uppercase font-semibold text-[#935E28] block mb-1">
                            Featured in:
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {selectedFarm.linkedProducts.slice(0, 3).map((prod, i) => (
                              <span
                                key={i}
                                className="px-1.5 py-0.5 bg-[#FAF6F0] text-[#1B0D07] rounded-xs text-[10px] font-medium border border-[#D4A373]/30"
                              >
                                {prod}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </InfoWindow>
                  )}
                </Map>
              </APIProvider>
            </div>

            {/* Terroir Legend */}
            <div className="mt-2.5 px-3 py-2 bg-[#FAF6F0] rounded-xs border border-[#D4A373]/25 flex flex-wrap items-center justify-between gap-3 text-xs text-[#2B170E]/75">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#1B0D07] border border-[#F3D082]" />
                  <span>Selected Terroir</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#C59B27] border border-[#8A6818]" />
                  <span>Partner Origin</span>
                </div>
              </div>
              <div className="text-[11px] text-[#2B170E]/60">
                Click any pin or farm card to examine provenance & harvest notes
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Farm Drawer & Ingredient Cards */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white p-5 rounded-sm border border-[#D4A373]/40 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#D4A373]/20 mb-3">
                <div>
                  <h3 className="font-serif text-lg font-medium text-[#1B0D07]">
                    Farm Directory
                  </h3>
                  <p className="text-[11px] text-[#935E28]">
                    {filteredSources.length} Partner Terroirs Active
                  </p>
                </div>
                <Award className="w-5 h-5 text-[#C59B27]" />
              </div>

              {/* Scrollable Farm List */}
              <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                {filteredSources.map((farm) => {
                  const isSelected = selectedFarm?.id === farm.id;
                  return (
                    <button
                      key={farm.id}
                      type="button"
                      onClick={() => setSelectedFarm(farm)}
                      className={`w-full text-left p-3 rounded-xs border transition-all cursor-pointer flex flex-col gap-1.5 ${
                        isSelected
                          ? 'bg-[#1B0D07] text-[#FAF6F0] border-[#1B0D07] shadow-md'
                          : 'bg-[#FAF6F0] text-[#2B170E] border-[#D4A373]/30 hover:border-[#C59B27] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-semibold uppercase tracking-wider ${
                          isSelected ? 'text-[#F3D082]' : 'text-[#935E28]'
                        }`}>
                          {farm.region}
                        </span>
                        <span className={`text-[10px] font-mono ${
                          isSelected ? 'text-[#FAF6F0]/60' : 'text-[#2B170E]/50'
                        }`}>
                          Est. {farm.partnerSince}
                        </span>
                      </div>

                      <h4 className={`font-serif text-sm font-medium leading-snug ${
                        isSelected ? 'text-[#FAF6F0]' : 'text-[#1B0D07]'
                      }`}>
                        {farm.heroIngredient}
                      </h4>

                      <p className={`text-[11px] line-clamp-1 ${
                        isSelected ? 'text-[#FAF6F0]/80' : 'text-[#2B170E]/70'
                      }`}>
                        {farm.farmOrEstate}
                      </p>

                      <div className="flex items-center justify-between pt-1 border-t border-current/10 text-[10px]">
                        <span className={isSelected ? 'text-[#F3D082]' : 'text-[#935E28]'}>
                          {farm.harvestSeason}
                        </span>
                        <span className="flex items-center gap-0.5">
                          View Details <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Farmer's Terroir Quote Callout */}
            {selectedFarm && (
              <div className="bg-[#1B0D07] text-[#FAF6F0] p-5 rounded-sm border border-[#D4A373]/40 shadow-xl">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F3D082] mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>The Grower's Words</span>
                </div>
                <p className="font-serif italic text-xs sm:text-sm text-[#FAF6F0]/90 leading-relaxed">
                  {selectedFarm.farmerQuote}
                </p>
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#FAF6F0]/60">
                  <span>{selectedFarm.farmOrEstate}</span>
                  <span className="text-[#F3D082] font-medium">{selectedFarm.region}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Four Artisan Pillars of Terroir Sourcing */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/80 p-5 rounded-sm border border-[#D4A373]/30 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-[#FAF6F0] border border-[#D4A373]/40 flex items-center justify-center text-[#935E28] mb-3">
              <Wheat className="w-4 h-4" />
            </div>
            <h4 className="font-serif text-base font-medium text-[#1B0D07] mb-1">
              Stoneground Cold Milling
            </h4>
            <p className="text-xs text-[#2B170E]/70 leading-relaxed">
              Living cereal grains ground below 30°C to preserve active wheat germ oils and wild yeasts.
            </p>
          </div>

          <div className="bg-white/80 p-5 rounded-sm border border-[#D4A373]/30 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-[#FAF6F0] border border-[#D4A373]/40 flex items-center justify-center text-[#935E28] mb-3">
              <Award className="w-4 h-4" />
            </div>
            <h4 className="font-serif text-base font-medium text-[#1B0D07] mb-1">
              Protected AOP Origins
            </h4>
            <p className="text-xs text-[#2B170E]/70 leading-relaxed">
              100% pasture-fed Normandy butter with 84% butterfat for our 81 whisper-thin lamination layers.
            </p>
          </div>

          <div className="bg-white/80 p-5 rounded-sm border border-[#D4A373]/30 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-[#FAF6F0] border border-[#D4A373]/40 flex items-center justify-center text-[#935E28] mb-3">
              <Sparkles className="w-4 h-4" />
            </div>
            <h4 className="font-serif text-base font-medium text-[#1B0D07] mb-1">
              Zero Artificial Additives
            </h4>
            <p className="text-xs text-[#2B170E]/70 leading-relaxed">
              No bleached flours, dough conditioners, or industrial extracts. Pure, unadulterated flavor.
            </p>
          </div>

          <div className="bg-white/80 p-5 rounded-sm border border-[#D4A373]/30 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-[#FAF6F0] border border-[#D4A373]/40 flex items-center justify-center text-[#935E28] mb-3">
              <Compass className="w-4 h-4" />
            </div>
            <h4 className="font-serif text-base font-medium text-[#1B0D07] mb-1">
              Direct Farmer Trade
            </h4>
            <p className="text-xs text-[#2B170E]/70 leading-relaxed">
              Long-term multi-year contracts ensuring ethical, fair compensation for heritage crop stewards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
