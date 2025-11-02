#!/usr/bin/env python3
import urllib.request
import json

url = 'https://6fy6sc47bk24.space.minimax.io'

print(f"Testing deployed website: {url}\n")

try:
    # Test main page
    with urllib.request.urlopen(url) as response:
        html = response.read().decode('utf-8')
        status = response.status
        content_type = response.headers.get('Content-Type')
        
        print(f"✅ Page loads successfully")
        print(f"Status Code: {status}")
        print(f"Content-Type: {content_type}\n")
        
        # Check for critical elements
        checks = {
            'React root div': '<div id="root">' in html,
            'JavaScript bundle loaded': 'index-C6kzO3Vh.js' in html or 'index-' in html and '.js' in html,
            'CSS stylesheet loaded': 'index-DsegZucU.css' in html or 'index-' in html and '.css' in html,
            'HTML structure valid': '<!doctype html>' in html.lower(),
            'Responsive meta tag': 'viewport' in html,
            'Page title present': '<title>' in html
        }
        
        print("=== Critical Elements Check ===")
        all_passed = True
        for check, passed in checks.items():
            status_icon = '✅' if passed else '❌'
            print(f"{status_icon} {check}")
            if not passed:
                all_passed = False
        
        print()
        
    # Test JavaScript bundle
    js_url = f"{url}/assets/index-C6kzO3Vh.js"
    try:
        with urllib.request.urlopen(js_url) as js_response:
            js_content = js_response.read().decode('utf-8')
            js_size = len(js_content)
            
            # Check for new component content
            component_checks = {
                'Trust badges': '500+ Installations' in js_content,
                'Social proof rating': '4.8/5 rating' in js_content,
                'Key highlights': '5x Faster' in js_content and '99.8% Uptime' in js_content,
                'Customer testimonials': 'Sarah Chen' in js_content and 'Marcus Rodriguez' in js_content,
                'Pricing tiers': 'Prototyping Kit' in js_content and 'Production Kit' in js_content,
                'Trust signals': '3-Year Warranty Included' in js_content,
                'Money-back guarantee': '60-Day Money-Back Guarantee' in js_content,
                'Expandable footnotes': 'View Test Methodology' in js_content
            }
            
            print("=== Component Content Check ===")
            print(f"JavaScript bundle size: {js_size:,} bytes")
            for check, passed in component_checks.items():
                status_icon = '✅' if passed else '❌'
                print(f"{status_icon} {check}")
                if not passed:
                    all_passed = False
    except Exception as e:
        print(f"❌ Error loading JavaScript bundle: {e}")
        all_passed = False
    
    print()
    print(f"Overall: {'✅ All checks passed' if all_passed else '❌ Some checks failed'}")
    
    if all_passed:
        print("\n🎉 Website optimization successfully deployed and verified!")
    
except Exception as e:
    print(f"❌ Error loading page: {e}")
    exit(1)
