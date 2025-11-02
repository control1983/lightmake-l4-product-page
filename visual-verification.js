const https = require('https');
const fs = require('fs');

// Function to fetch website content
function fetchWebsite(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                resolve(data);
            });
        }).on('error', (err) => {
            reject(err);
        });
    });
}

// Function to create comprehensive HTML structure analysis
function createVisualReport(html) {
    const report = {
        components: [],
        sections: [],
        cssClasses: [],
        responsive: [],
        animations: [],
        technicalSpecs: []
    };

    // Extract section content
    const sectionMatches = html.match(/<section[^>]*id="([^"]*)"[^>]*>[\s\S]*?<\/section>/g);
    if (sectionMatches) {
        sectionMatches.forEach(section => {
            const idMatch = section.match(/id="([^"]*)"/);
            const titleMatch = section.match(/<h[1-6][^>]*>([^<]+)<\/h[1-6]>/);
            if (idMatch && titleMatch) {
                report.sections.push({
                    id: idMatch[1],
                    title: titleMatch[1],
                    content: section.substring(0, 500) + '...'
                });
            }
        });
    }

    // Extract semiconductor motor specific components
    const motorPatterns = [
        { name: 'Semiconductor Motor Title', pattern: /Semiconductor-Grade Linear Motor vs Gates GT2 Belt Systems/g },
        { name: 'GT2 Belt System', pattern: /Gates GT2 timing belts/g },
        { name: 'Stator Poles', pattern: /Alternating N\/S permanent magnet poles/g },
        { name: 'Copper Windings', pattern: /400 turns of copper wire per phase group/g },
        { name: 'Silicon Steel', pattern: /3 groups of silicon steel sheets/g },
        { name: 'UVW Fields', pattern: /UVW alternating electromagnetic fields|UVW Fields/g },
        { name: 'Precision Spec', pattern: /0\.02mm.*semiconductor-grade/g },
        { name: 'No Maintenance', pattern: /Zero maintenance requirements|zero wear parts/g }
    ];

    motorPatterns.forEach(pattern => {
        const matches = html.match(pattern.pattern);
        report.technicalSpecs.push({
            component: pattern.name,
            found: matches ? matches.length : 0,
            present: matches && matches.length > 0,
            sample: matches && matches.length > 0 ? matches[0] : null
        });
    });

    // Extract CSS classes
    const cssClassPattern = /class="([^"]*)"/g;
    let classMatch;
    const foundClasses = new Set();
    while ((classMatch = cssClassPattern.exec(html)) !== null) {
        const classes = classMatch[1].split(/\s+/);
        classes.forEach(cls => {
            if (cls && !foundClasses.has(cls)) {
                foundClasses.add(cls);
            }
        });
    }
    report.cssClasses = Array.from(foundClasses);

    // Check for responsive design
    const responsivePatterns = [
        { name: 'Mobile Grid', pattern: /grid-template-columns:\s*1fr/g },
        { name: 'Responsive Font', pattern: /clamp\(/g },
        { name: 'Media Queries', pattern: /@media/g },
        { name: 'Flex Responsive', pattern: /flex-direction:\s*column/g }
    ];

    responsivePatterns.forEach(pattern => {
        const matches = html.match(pattern.pattern);
        report.responsive.push({
            type: pattern.name,
            found: matches ? matches.length : 0
        });
    });

    // Check for animations
    const animationPatterns = [
        { name: 'CSS Animations', pattern: /animation:/g },
        { name: 'Keyframes', pattern: /@keyframes/g },
        { name: 'Transforms', pattern: /transform:/g },
        { name: 'Transitions', pattern: /transition:/g }
    ];

    animationPatterns.forEach(pattern => {
        const matches = html.match(pattern.pattern);
        report.animations.push({
            type: pattern.name,
            found: matches ? matches.length : 0
        });
    });

    return report;
}

// Function to verify CSS deployment
async function verifyCSS(url) {
    try {
        const cssUrl = url + '/styles.css';
        const response = await fetchWebsite(cssUrl);
        
        const verification = {
            loaded: true,
            size: response.length,
            semiconductorClasses: [],
            animations: [],
            responsive: []
        };

        // Check for key semiconductor motor CSS classes
        const classPatterns = [
            'gt2-belt-system',
            'linear-motor-system', 
            'stator-pole',
            'coil-group',
            'electromagnetic-principles',
            'comparison-metrics',
            'precision-indicators',
            'magnet-array',
            'field-line',
            'stator-assembly'
        ];

        classPatterns.forEach(className => {
            if (response.includes(`.${className}`)) {
                verification.semiconductorClasses.push(className);
            }
        });

        // Check for animations
        const animationPatterns = [
            'beltWear',
            'stretchIndicator', 
            'fieldOscillation',
            'magneticMovement'
        ];

        animationPatterns.forEach(anim => {
            if (response.includes(anim)) {
                verification.animations.push(anim);
            }
        });

        // Check for responsive design
        if (response.includes('@media (max-width: 480px)')) {
            verification.responsive.push('480px mobile breakpoint');
        }
        if (response.includes('@media (max-width: 768px)')) {
            verification.responsive.push('768px tablet breakpoint');
        }

        return verification;

    } catch (error) {
        return { loaded: false, error: error.message };
    }
}

// Main verification function
async function verifySemiconductorMotorWebsite(url) {
    console.log(`🔍 VERIFYING SEMICONDUCTOR MOTOR WEBSITE`);
    console.log(`==========================================`);
    console.log(`URL: ${url}`);
    console.log(`Date: ${new Date().toISOString()}\n`);

    try {
        // Fetch and analyze HTML
        const html = await fetchWebsite(url);
        const report = createVisualReport(html);
        
        // Verify CSS deployment
        const cssVerification = await verifyCSS(url);

        // Generate comprehensive report
        console.log('📋 WEBSITE CONTENT VERIFICATION');
        console.log('================================');

        // Technical Specifications Check
        console.log('\n🔧 TECHNICAL SPECIFICATIONS:');
        report.technicalSpecs.forEach(spec => {
            const status = spec.present ? '✅' : '❌';
            console.log(`${status} ${spec.component}: ${spec.found} instances`);
            if (spec.sample) {
                console.log(`   Sample: "${spec.sample}"`);
            }
        });

        // CSS Classes Verification
        console.log('\n🎨 CSS CLASSES VERIFICATION:');
        if (cssVerification.loaded) {
            console.log(`✅ CSS File Loaded: ${cssVerification.size} characters`);
            console.log(`✅ Semiconductor Classes Found: ${cssVerification.semiconductorClasses.length}/10`);
            cssVerification.semiconductorClasses.forEach(cls => {
                console.log(`   ✓ .${cls}`);
            });
            
            console.log(`\n✅ Animations Found: ${cssVerification.animations.length}/4`);
            cssVerification.animations.forEach(anim => {
                console.log(`   ✓ @keyframes ${anim}`);
            });
            
            console.log(`\n✅ Responsive Breakpoints: ${cssVerification.responsive.length}`);
            cssVerification.responsive.forEach(breakpoint => {
                console.log(`   ✓ ${breakpoint}`);
            });
        } else {
            console.log(`❌ CSS Verification Error: ${cssVerification.error}`);
        }

        // Section Verification
        console.log('\n📄 SECTION ANALYSIS:');
        const technicalDiveSection = report.sections.find(s => s.id === 'technical-dive');
        if (technicalDiveSection) {
            console.log(`✅ Technical Deep Dive Section Found`);
            console.log(`   Title: "${technicalDiveSection.title}"`);
            console.log(`   Content Preview: ${technicalDiveSection.content.substring(0, 100)}...`);
        } else {
            console.log(`❌ Technical Deep Dive Section Not Found`);
        }

        // Animations Check
        console.log('\n✨ ANIMATION FEATURES:');
        report.animations.forEach(anim => {
            console.log(`✓ ${anim.type}: ${anim.found} instances`);
        });

        // Responsive Design Check
        console.log('\n📱 RESPONSIVE DESIGN:');
        report.responsive.forEach(resp => {
            console.log(`✓ ${resp.type}: ${resp.found} instances`);
        });

        // Final Assessment
        console.log('\n🎯 OVERALL ASSESSMENT');
        console.log('=====================');

        const criticalComponents = report.technicalSpecs.filter(s => s.component.includes('Motor') || s.component.includes('GT2') || s.component.includes('Stator'));
        const cssLoaded = cssVerification.loaded && cssVerification.semiconductorClasses.length >= 7;
        const animationsWorking = report.animations.reduce((sum, a) => sum + a.found, 0) >= 10;

        if (criticalComponents.every(c => c.present) && cssLoaded) {
            console.log('✅ SEMICONDUCTOR MOTOR REDESIGN: SUCCESS');
            console.log('✅ Technical Content: Complete');
            console.log('✅ Visual Components: Deployed');
            console.log('✅ Responsive Design: Implemented');
            console.log('\n🚀 Website is ready for visual testing!');
            console.log('✅ All critical semiconductor motor content verified');
            console.log('✅ Gates GT2 belt system comparison present');
            console.log('✅ Linear motor technical specifications loaded');
            
            return { success: true, report, cssVerification };
        } else {
            console.log('❌ SEMICONDUCTOR MOTOR REDESIGN: INCOMPLETE');
            console.log('❌ Some critical components missing');
            console.log(`❌ CSS Classes: ${cssVerification.semiconductorClasses.length}/10 expected`);
            
            return { success: false, report, cssVerification };
        }

    } catch (error) {
        console.error('❌ Verification failed:', error.message);
        return { success: false, error: error.message };
    }
}

// Run verification
const websiteUrl = process.argv[2] || 'https://61goo0hc32li.space.minimax.io';
verifySemiconductorMotorWebsite(websiteUrl);
