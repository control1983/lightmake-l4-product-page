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

// Function to analyze HTML structure
function analyzeHTML(html) {
    const results = {
        semiconductorMotorContent: [],
        gt2BeltContent: [],
        cssClasses: [],
        animations: [],
        errors: []
    };

    try {
        // Check for semiconductor motor content
        const semiconductorPatterns = [
            /Semiconductor-Grade Linear Motor vs Gates GT2 Belt Systems/g,
            /Stator.*Alternating N\/S permanent magnet poles/g,
            /400 turns copper wire per phase group/g,
            /UVW alternating electromagnetic fields/g,
            /silicon steel sheets/g,
            /electromagnetic-principles/g,
            /gt2-belt-system/g,
            /linear-motor-system/g,
            /stator-pole/g,
            /coil-group/g
        ];

        semiconductorPatterns.forEach((pattern, index) => {
            const matches = html.match(pattern);
            if (matches) {
                results.semiconductorMotorContent.push({
                    pattern: pattern.toString(),
                    found: matches.length,
                    examples: matches.slice(0, 3)
                });
            } else {
                results.errors.push(`Pattern not found: ${pattern.toString()}`);
            }
        });

        // Check for GT2 belt content
        const gt2Patterns = [
            /Gates GT2 timing belts/g,
            /pulley system connecting motor/g,
            /mechanical wear/g,
            /0\.1-0\.2mm over time/g,
            /belt stretch/g
        ];

        gt2Patterns.forEach((pattern) => {
            const matches = html.match(pattern);
            if (matches) {
                results.gt2BeltContent.push({
                    pattern: pattern.toString(),
                    found: matches.length
                });
            }
        });

        // Extract CSS classes
        const cssClassPattern = /class="([^"]*)"/g;
        let classMatch;
        while ((classMatch = cssClassPattern.exec(html)) !== null) {
            const classes = classMatch[1].split(/\s+/);
            classes.forEach(cls => {
                if (cls && !results.cssClasses.includes(cls)) {
                    results.cssClasses.push(cls);
                }
            });
        }

        // Check for animation definitions
        const animationPatterns = [
            /@keyframes.*beltWear/g,
            /@keyframes.*stretchIndicator/g,
            /@keyframes.*fieldOscillation/g,
            /@keyframes.*magneticMovement/g,
            /animation:.*beltWear/g,
            /animation:.*fieldOscillation/g
        ];

        animationPatterns.forEach((pattern) => {
            const matches = html.match(pattern);
            if (matches) {
                results.animations.push({
                    pattern: pattern.toString(),
                    found: matches.length
                });
            }
        });

    } catch (error) {
        results.errors.push(`Analysis error: ${error.message}`);
    }

    return results;
}

// Function to fetch and analyze CSS
async function analyzeCSS(url) {
    try {
        const cssUrl = url + '/styles.css';
        const css = await fetchWebsite(cssUrl);
        
        return {
            cssFound: css.length > 0,
            cssSize: css.length,
            cssClasses: css.match(/\.[a-zA-Z][a-zA-Z0-9-_]*{/g)?.length || 0,
            animations: css.match(/@keyframes/g)?.length || 0,
            keyframes: css.match(/animation:/g)?.length || 0
        };
    } catch (error) {
        return { error: error.message };
    }
}

// Main analysis function
async function analyzeWebsite(url) {
    console.log(`Analyzing website: ${url}`);
    console.log('==========================================');
    
    try {
        // Fetch HTML
        const html = await fetchWebsite(url);
        console.log(`HTML Size: ${html.length} characters`);
        
        // Analyze HTML structure
        const htmlAnalysis = analyzeHTML(html);
        
        // Fetch and analyze CSS
        const cssAnalysis = await analyzeCSS(url);
        
        // Generate report
        console.log('\n📊 SEMICONDUCTOR MOTOR CONTENT ANALYSIS');
        console.log('=========================================');
        if (htmlAnalysis.semiconductorMotorContent.length > 0) {
            htmlAnalysis.semiconductorMotorContent.forEach((item, index) => {
                console.log(`${index + 1}. Found ${item.found} instances of: ${item.pattern}`);
                if (item.examples && item.examples.length > 0) {
                    console.log(`   Example: "${item.examples[0]}"`);
                }
            });
        } else {
            console.log('❌ No semiconductor motor content found!');
        }
        
        console.log('\n🔧 GT2 BELT SYSTEM CONTENT');
        console.log('==========================');
        if (htmlAnalysis.gt2BeltContent.length > 0) {
            htmlAnalysis.gt2BeltContent.forEach((item) => {
                console.log(`✓ Found ${item.found} instances of: ${item.pattern}`);
            });
        } else {
            console.log('❌ No GT2 belt content found!');
        }
        
        console.log('\n🎨 CSS ANALYSIS');
        console.log('===============');
        if (cssAnalysis.error) {
            console.log(`❌ CSS Analysis Error: ${cssAnalysis.error}`);
        } else {
            console.log(`✓ CSS File Size: ${cssAnalysis.cssSize} characters`);
            console.log(`✓ CSS Classes Defined: ${cssAnalysis.cssClasses}`);
            console.log(`✓ Animations Defined: ${cssAnalysis.animations}`);
            console.log(`✓ Keyframe Usage: ${cssAnalysis.keyframes}`);
        }
        
        console.log('\n✨ ANIMATION FEATURES');
        console.log('====================');
        if (htmlAnalysis.animations.length > 0) {
            htmlAnalysis.animations.forEach((anim) => {
                console.log(`✓ ${anim.found} instances of: ${anim.pattern}`);
            });
        } else {
            console.log('❌ No animations found!');
        }
        
        console.log('\n🏷️ KEY CSS CLASSES FOUND');
        console.log('========================');
        const keyClasses = ['gt2-belt-system', 'linear-motor-system', 'stator-pole', 'coil-group', 'electromagnetic-principles', 'comparison-metrics'];
        keyClasses.forEach(cls => {
            if (htmlAnalysis.cssClasses.includes(cls)) {
                console.log(`✓ ${cls}`);
            } else {
                console.log(`❌ ${cls} not found`);
            }
        });
        
        console.log('\n⚠️ ERRORS');
        console.log('=========');
        if (htmlAnalysis.errors.length > 0) {
            htmlAnalysis.errors.forEach(error => {
                console.log(`❌ ${error}`);
            });
        } else {
            console.log('✅ No critical errors found');
        }
        
        console.log('\n📋 SUMMARY');
        console.log('=========');
        const success = htmlAnalysis.semiconductorMotorContent.length > 0 && 
                       htmlAnalysis.gt2BeltContent.length > 0 &&
                       !cssAnalysis.error &&
                       htmlAnalysis.animations.length > 0;
        
        if (success) {
            console.log('✅ Website analysis PASSED');
            console.log('✅ Semiconductor motor content detected');
            console.log('✅ GT2 belt system content detected');
            console.log('✅ CSS styling loaded');
            console.log('✅ Animations implemented');
        } else {
            console.log('❌ Website analysis INCOMPLETE');
        }
        
        return { success, htmlAnalysis, cssAnalysis };
        
    } catch (error) {
        console.error('❌ Analysis failed:', error.message);
        return { success: false, error: error.message };
    }
}

// Run analysis
const websiteUrl = process.argv[2] || 'https://61goo0hc32li.space.minimax.io';
analyzeWebsite(websiteUrl);
