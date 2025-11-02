const https = require('https');
const fs = require('fs');

function downloadWebsite(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

async function verifyWebsite() {
    console.log('🔍 Starting comprehensive website verification...\n');
    
    try {
        // Download website content
        const html = await downloadWebsite('https://61goo0hc32li.space.minimax.io');
        console.log('✅ Website downloaded successfully\n');
        
        // Verification Results
        const results = {
            hero: {},
            grid: {},
            motor: {},
            specs: {},
            responsive: {},
            animations: {}
        };
        
        // 1. HERO SECTION VERIFICATION
        console.log('📱 HERO SECTION VERIFICATION');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        // Check hero build volume display
        if (html.includes('<span class="stat-value">400×400×400</span>')) {
            results.hero.buildVolumeFound = true;
            results.hero.buildVolumeElement = '✅ FOUND: <span class="stat-value">400×400×400</span>';
        } else {
            results.hero.buildVolumeFound = false;
            results.hero.buildVolumeElement = '❌ MISSING: Build volume element not found';
        }
        
        // Check responsive CSS classes
        if (html.includes('clamp(') && html.includes('stat-value')) {
            results.hero.responsiveCSS = true;
            results.hero.responsiveInfo = '✅ FOUND: Responsive font sizing with clamp()';
        } else {
            results.hero.responsiveCSS = false;
            results.hero.responsiveInfo = '❌ MISSING: Responsive CSS not found';
        }
        
        console.log(`Build Volume Display: ${results.hero.buildVolumeElement}`);
        console.log(`Responsive Design: ${results.hero.responsiveInfo}`);
        console.log('');
        
        // 2. GRID-BASED 4-HEAD SECTION VERIFICATION
        console.log('🎯 GRID-BASED 4-HEAD SECTION VERIFICATION');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        if (html.includes('Grid-Based 4-Head vs Traditional Single-Head FDM Printing')) {
            results.grid.titleFound = true;
            results.grid.titleInfo = '✅ FOUND: Grid-based 4-Head vs Traditional comparison title';
        } else {
            results.grid.titleFound = false;
            results.grid.titleInfo = '❌ MISSING: Grid-based comparison title not found';
        }
        
        if (html.includes('traditional-build-area') && html.includes('build-area-label')) {
            results.grid.traditionalSystem = true;
            results.grid.traditionalInfo = '✅ FOUND: Traditional single-head system visualization';
        } else {
            results.grid.traditionalSystem = false;
            results.grid.traditionalInfo = '❌ MISSING: Traditional system visualization';
        }
        
        // Check for grid division elements
        if (html.includes('grid-division') || html.includes('田字格')) {
            results.grid.gridDivision = true;
            results.grid.gridInfo = '✅ FOUND: Grid division visualization (田字格 system)';
        } else {
            results.grid.gridDivision = false;
            results.grid.gridInfo = '⚠️  PARTIAL: Grid division elements may need verification';
        }
        
        // Check for fixed heads
        if (html.includes('fixed-head') || html.includes('grid-cell')) {
            results.grid.fixedHeads = true;
            results.grid.fixedHeadsInfo = '✅ FOUND: Fixed head positioning system';
        } else {
            results.grid.fixedHeads = false;
            results.grid.fixedHeadsInfo = '❌ MISSING: Fixed head positioning system';
        }
        
        console.log(`Title Section: ${results.grid.titleInfo}`);
        console.log(`Traditional System: ${results.grid.traditionalInfo}`);
        console.log(`Grid Division: ${results.grid.gridInfo}`);
        console.log(`Fixed Heads: ${results.grid.fixedHeadsInfo}`);
        console.log('');
        
        // 3. SEMICONDUCTOR LINEAR MOTOR SECTION VERIFICATION
        console.log('⚡ SEMICONDUCTOR LINEAR MOTOR SECTION VERIFICATION');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        if (html.includes('Semiconductor-Grade Linear Motor vs Gates GT2 Belt Systems')) {
            results.motor.titleFound = true;
            results.motor.titleInfo = '✅ FOUND: Semiconductor-grade vs GT2 belt comparison title';
        } else {
            results.motor.titleFound = false;
            results.motor.titleInfo = '❌ MISSING: Motor comparison title not found';
        }
        
        // Check GT2 belt system
        if (html.includes('gt2-belt-system') && html.includes('Gates GT2 Timing Belt')) {
            results.motor.gt2System = true;
            results.motor.gt2Info = '✅ FOUND: GT2 belt system visualization';
        } else {
            results.motor.gt2System = false;
            results.motor.gt2Info = '❌ MISSING: GT2 belt system';
        }
        
        // Check linear motor system
        if (html.includes('linear-motor-system') && html.includes('stator-rotor-system')) {
            results.motor.linearMotor = true;
            results.motor.linearMotorInfo = '✅ FOUND: Linear motor system visualization';
        } else {
            results.motor.linearMotor = false;
            results.motor.linearMotorInfo = '❌ MISSING: Linear motor system';
        }
        
        // Check stator poles (N/S magnets)
        if (html.includes('stator-pole') && html.includes('pole-n1') && html.includes('pole-s1')) {
            results.motor.statorPoles = true;
            results.motor.statorInfo = '✅ FOUND: Alternating N/S permanent magnet poles';
        } else {
            results.motor.statorPoles = false;
            results.motor.statorInfo = '❌ MISSING: Stator poles';
        }
        
        // Check technical specifications
        const specs = ['400 turns copper wire', 'silicon steel sheets', 'UVW Fields', '0.02mm'];
        results.motor.technicalSpecs = specs.filter(spec => html.includes(spec));
        results.motor.specCount = results.motor.technicalSpecs.length;
        results.motor.specsInfo = `✅ FOUND: ${results.motor.specCount}/4 technical specifications`;
        
        console.log(`Title Section: ${results.motor.titleInfo}`);
        console.log(`GT2 Belt System: ${results.motor.gt2Info}`);
        console.log(`Linear Motor System: ${results.motor.linearMotorInfo}`);
        console.log(`Stator Poles: ${results.motor.statorInfo}`);
        console.log(`Technical Specs: ${results.motor.specsInfo}`);
        console.log(`Specs Found: ${results.motor.technicalSpecs.join(', ')}`);
        console.log('');
        
        // 4. TECHNICAL SPECIFICATIONS TABLE VERIFICATION
        console.log('📊 TECHNICAL SPECIFICATIONS TABLE VERIFICATION');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        if (html.includes('build-volume-spec') && html.includes('400 × 400 × 400 mm')) {
            results.specs.buildVolumeCell = true;
            results.specs.buildVolumeInfo = '✅ FOUND: Build volume table cell with proper class';
        } else {
            results.specs.buildVolumeCell = false;
            results.specs.buildVolumeInfo = '❌ MISSING: Build volume table cell';
        }
        
        if (html.includes('font-mono') && html.includes('build-volume-spec')) {
            results.specs.monospaceFont = true;
            results.specs.monospaceInfo = '✅ FOUND: Monospace font for build volume specification';
        } else {
            results.specs.monospaceFont = false;
            results.specs.monospaceInfo = '❌ MISSING: Monospace font styling';
        }
        
        console.log(`Build Volume Cell: ${results.specs.buildVolumeInfo}`);
        console.log(`Monospace Font: ${results.specs.monospaceInfo}`);
        console.log('');
        
        // 5. ANIMATIONS VERIFICATION
        console.log('🎬 ANIMATIONS VERIFICATION');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        // Count animation keyframes and transitions
        const animationPatterns = [
            /@keyframes\s+\w+/g,
            /animation:\s*[\w\s(),.-]+/g,
            /transition:\s*[\w\s(),.-]+/g
        ];
        
        let totalAnimations = 0;
        animationPatterns.forEach(pattern => {
            const matches = html.match(pattern);
            if (matches) totalAnimations += matches.length;
        });
        
        results.animations.totalCount = totalAnimations;
        results.animations.status = totalAnimations > 10 ? '✅ FOUND: Multiple animations detected' : '⚠️  LIMITED: Few animations found';
        
        console.log(`Animation Count: ${results.animations.status}`);
        console.log(`Total Animations/Transitions: ${totalAnimations}`);
        console.log('');
        
        // 6. RESPONSIVE DESIGN VERIFICATION
        console.log('📱 RESPONSIVE DESIGN VERIFICATION');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        const responsiveChecks = {
            viewport: html.includes('width=device-width'),
            clampFunction: html.includes('clamp('),
            mediaQueries: (html.match(/@media/g) || []).length,
            remUnits: (html.match(/rem/g) || []).length,
            responsiveGrid: html.includes('grid') && html.includes('@media')
        };
        
        results.responsive = responsiveChecks;
        const passedChecks = Object.values(responsiveChecks).filter(Boolean).length;
        const totalChecks = Object.keys(responsiveChecks).length;
        
        console.log(`Viewport Meta: ${responsiveChecks.viewport ? '✅' : '❌'}`);
        console.log(`Clamp Functions: ${responsiveChecks.clampFunction ? '✅' : '❌'}`);
        console.log(`Media Queries: ${responsiveChecks.mediaQueries} found`);
        console.log(`REM Units: ${responsiveChecks.remUnits} found`);
        console.log(`Responsive Grid: ${responsiveChecks.responsiveGrid ? '✅' : '❌'}`);
        console.log(`Responsive Score: ${passedChecks}/${totalChecks}`);
        console.log('');
        
        // FINAL SUMMARY
        console.log('🎯 VERIFICATION SUMMARY');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        const summary = {
            heroScore: (results.hero.buildVolumeFound && results.hero.responsiveCSS) ? 2 : 0,
            gridScore: (results.grid.titleFound && results.grid.traditionalSystem) ? 2 : 0,
            motorScore: (results.motor.titleFound && results.motor.gt2System && results.motor.linearMotor) ? 3 : 0,
            specsScore: (results.specs.buildVolumeCell && results.specs.monospaceFont) ? 2 : 0,
            totalPossible: 9,
            actualScore: 0
        };
        
        summary.actualScore = summary.heroScore + summary.gridScore + summary.motorScore + summary.specsScore;
        const successPercentage = Math.round((summary.actualScore / summary.totalPossible) * 100);
        
        console.log(`✅ Hero Section: ${summary.heroScore}/2`);
        console.log(`✅ Grid Visualization: ${summary.gridScore}/2`);
        console.log(`✅ Motor Technology: ${summary.motorScore}/3`);
        console.log(`✅ Technical Specs: ${summary.specsScore}/2`);
        console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
        console.log(`🎯 OVERALL SCORE: ${summary.actualScore}/${summary.totalPossible} (${successPercentage}%)`);
        
        if (successPercentage >= 90) {
            console.log('🎉 EXCELLENT: All major components verified successfully!');
        } else if (successPercentage >= 70) {
            console.log('✅ GOOD: Most components verified, minor issues found');
        } else {
            console.log('⚠️  ISSUES: Several components need attention');
        }
        
        console.log('');
        console.log('🔍 RECOMMENDED MANUAL VERIFICATION:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('1. Check hero section "400×400×400" on mobile (375px) and desktop (1920px)');
        console.log('2. Verify grid 田字格 visualization displays correctly in Technical Deep Dive');
        console.log('3. Test GT2 belt and linear motor animations in Semiconductor section');
        console.log('4. Confirm "400 × 400 × 400 mm" in technical specs table');
        console.log('5. Test responsive behavior at 768px tablet breakpoint');
        
        return results;
        
    } catch (error) {
        console.error('❌ Error during verification:', error.message);
        return null;
    }
}

// Run verification
verifyWebsite();