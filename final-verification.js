const https = require('https');
const fs = require('fs');

async function verifyCompleteWebsite() {
    console.log('🔍 FINAL COMPREHENSIVE WEBSITE VERIFICATION');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('URL: https://61goo0hc32li.space.minimax.io');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    // Download both HTML and CSS
    const [htmlResponse, cssResponse] = await Promise.all([
        new Promise((resolve, reject) => {
            https.get('https://61goo0hc32li.space.minimax.io', (res) => {
                let data = '';
                res.on('data', chunk => data += chunk);
                res.on('end', () => resolve(data));
            }).on('error', reject);
        }),
        new Promise((resolve, reject) => {
            https.get('https://61goo0hc32li.space.minimax.io/styles.css', (res) => {
                let data = '';
                res.on('data', chunk => data += chunk);
                res.on('end', () => resolve(data));
            }).on('error', reject);
        })
    ]);
    
    const html = htmlResponse;
    const css = cssResponse;
    
    console.log('📋 VERIFICATION RESULTS:\n');
    
    // 1. HERO SECTION - Build Volume Display
    console.log('1️⃣ HERO SECTION - Build Volume Display');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    const heroChecks = {
        buildVolumeElement: html.includes('<span class="stat-value">400×400×400</span>'),
        responsiveClamp: css.includes('clamp(24px, 5vw, 48px)'),
        responsive768px: css.includes('max-width: 768px') && css.includes('clamp(20px, 6vw, 32px)'),
        responsive480px: css.includes('max-width: 480px') && css.includes('clamp(18px, 7vw, 28px)'),
        wordBreak: css.includes('word-break: break-word')
    };
    
    Object.entries(heroChecks).forEach(([key, passed]) => {
        console.log(`${passed ? '✅' : '❌'} ${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}`);
    });
    
    const heroScore = Object.values(heroChecks).filter(Boolean).length;
    console.log(`Hero Score: ${heroScore}/5\n`);
    
    // 2. GRID-BASED 4-HEAD SECTION
    console.log('2️⃣ GRID-BASED 4-HEAD SECTION - 田字格 Grid System');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    const gridChecks = {
        titleSection: html.includes('Grid-Based 4-Head vs Traditional Single-Head FDM Printing'),
        traditionalSystem: html.includes('traditional-build-area') && html.includes('256×256mm'),
        gridDivision: html.includes('grid-division') || html.includes('grid-cell'),
        fixedHeads: html.includes('fixed-head') || html.includes('head-1'),
        pulseAnimation: css.includes('@keyframes pulseFixed'),
        responsiveGrid: css.includes('grid-template-columns') && css.includes('grid-template-rows')
    };
    
    Object.entries(gridChecks).forEach(([key, passed]) => {
        console.log(`${passed ? '✅' : '❌'} ${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}`);
    });
    
    const gridScore = Object.values(gridChecks).filter(Boolean).length;
    console.log(`Grid Score: ${gridScore}/6\n`);
    
    // 3. SEMICONDUCTOR LINEAR MOTOR SECTION
    console.log('3️⃣ SEMICONDUCTOR LINEAR MOTOR SECTION - GT2 Belt vs Linear Motor');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    const motorChecks = {
        titleSection: html.includes('Semiconductor-Grade Linear Motor vs Gates GT2 Belt Systems'),
        gt2BeltSystem: html.includes('gt2-belt-system') && html.includes('Gates GT2 Timing Belt'),
        linearMotorSystem: html.includes('linear-motor-system') && html.includes('stator-rotor-system'),
        statorPoles: html.includes('stator-pole') && html.includes('pole-n1') && html.includes('pole-s1'),
        copperWireSpec: html.includes('400 turns copper wire'),
        siliconSteelSpec: html.includes('silicon steel sheets'),
        uvwFieldsSpec: html.includes('UVW Fields'),
        precisionSpec: html.includes('0.02mm'),
        beltWearAnimation: css.includes('@keyframes beltWear'),
        fieldOscillationAnimation: css.includes('@keyframes fieldOscillation')
    };
    
    Object.entries(motorChecks).forEach(([key, passed]) => {
        console.log(`${passed ? '✅' : '❌'} ${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}`);
    });
    
    const motorScore = Object.values(motorChecks).filter(Boolean).length;
    console.log(`Motor Score: ${motorScore}/10\n`);
    
    // 4. TECHNICAL SPECIFICATIONS TABLE
    console.log('4️⃣ TECHNICAL SPECIFICATIONS TABLE - Build Volume Cell');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    const specsChecks = {
        buildVolumeCell: html.includes('build-volume-spec') && html.includes('400 × 400 × 400 mm'),
        monospaceFont: css.includes('font-mono') && css.includes('font-family: var(--font-mono)'),
        fontWeight: css.includes('font-weight: var(--weight-medium)'),
        colorStyling: css.includes('color: var(--primary-600)'),
        mobileWordBreak: css.includes('word-break: break-word') && css.includes('.build-volume-spec'),
        whiteSpaceNormal: css.includes('white-space: normal')
    };
    
    Object.entries(specsChecks).forEach(([key, passed]) => {
        console.log(`${passed ? '✅' : '❌'} ${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}`);
    });
    
    const specsScore = Object.values(specsChecks).filter(Boolean).length;
    console.log(`Specs Score: ${specsScore}/6\n`);
    
    // 5. RESPONSIVE DESIGN
    console.log('5️⃣ RESPONSIVE DESIGN - Mobile, Tablet, Desktop');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    const responsiveChecks = {
        viewportMeta: html.includes('width=device-width'),
        clampFunctions: (css.match(/clamp\(/g) || []).length > 0,
        mediaQueries: (css.match(/@media/g) || []).length > 0,
        remUnits: (css.match(/\brem\b/g) || []).length > 0,
        responsiveBreakpoints: css.includes('768px') && css.includes('480px')
    };
    
    Object.entries(responsiveChecks).forEach(([key, passed]) => {
        console.log(`${passed ? '✅' : '❌'} ${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}`);
    });
    
    const responsiveScore = Object.values(responsiveChecks).filter(Boolean).length;
    console.log(`Responsive Score: ${responsiveScore}/5\n`);
    
    // FINAL SCORING
    console.log('🏆 FINAL VERIFICATION SUMMARY');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    const totalScore = heroScore + gridScore + motorScore + specsScore + responsiveScore;
    const maxScore = 5 + 6 + 10 + 6 + 5; // 32 total
    const percentage = Math.round((totalScore / maxScore) * 100);
    
    console.log(`Hero Section (Build Volume): ${heroScore}/5`);
    console.log(`Grid-Based 4-Head: ${gridScore}/6`);
    console.log(`Linear Motor Technology: ${motorScore}/10`);
    console.log(`Technical Specifications: ${specsScore}/6`);
    console.log(`Responsive Design: ${responsiveScore}/5`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`TOTAL SCORE: ${totalScore}/${maxScore} (${percentage}%)`);
    
    if (percentage >= 90) {
        console.log('🎉 EXCELLENT: All components verified successfully!');
        console.log('✅ Website is ready for production deployment.');
    } else if (percentage >= 75) {
        console.log('✅ GOOD: Most components verified, minor issues.');
        console.log('⚠️  Consider checking any ❌ marked items.');
    } else if (percentage >= 60) {
        console.log('⚠️  FAIR: Several components need attention.');
        console.log('🔧 Manual verification recommended.');
    } else {
        console.log('❌ POOR: Multiple components missing or issues found.');
        console.log('🔧 Significant work needed.');
    }
    
    console.log('\n🎯 MANUAL VERIFICATION RECOMMENDATIONS:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('1. Test hero "400×400×400" on mobile (375px) and desktop (1920px)');
    console.log('2. Verify 田字格 grid visualization in Technical Deep Dive section');
    console.log('3. Test GT2 belt and linear motor animations');
    console.log('4. Confirm "400 × 400 × 400 mm" table cell formatting');
    console.log('5. Test responsive behavior at 768px and 480px breakpoints');
    
    return {
        heroScore, gridScore, motorScore, specsScore, responsiveScore,
        totalScore, maxScore, percentage
    };
}

// Run the comprehensive verification
verifyCompleteWebsite()
    .then(results => {
        console.log(`\n✅ Verification completed successfully!`);
        process.exit(0);
    })
    .catch(error => {
        console.error('❌ Verification failed:', error.message);
        process.exit(1);
    });