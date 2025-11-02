/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				// P2S-Inspired Dark Mode Color System
				border: 'var(--color-border-subtle)',
				input: 'var(--color-dark-surface)',
				ring: 'var(--color-accent-primary)',
				background: 'var(--color-near-black)',
				foreground: 'var(--color-text-primary)',
				
				// Primary Brand Colors
				primary: {
					DEFAULT: '#3b82f6',
					50: '#eff6ff',
					100: '#dbeafe',
					500: '#3b82f6',
					700: '#1d4ed8',
					900: '#1e3a8a',
					foreground: '#ffffff',
				},
				
				// Trust & Social Proof Colors (NEW)
				trust: {
					blue: '#60a5fa',
					'success-light': '#34d399',
					'success-dark': '#047857',
					warning: '#fbbf24',
					'social-gold': '#f59e0b',
				},
				
				// Phase 2 Competitive Advantage Colors (NEW)
				phase2: {
					advantage: '#10b981',
					competitive: '#f59e0b',
					'industry-aerospace': '#8b5cf6',
					'industry-medical': '#ec4899',
					'industry-automotive': '#f97316',
					'video-accent': '#06b6d4',
					'calculator-primary': '#3b82f6',
					'database-filter': '#6366f1',
					'comparison-winner': '#22c55e',
					'comparison-neutral': '#64748b',
					'scheduler-available': '#10b981',
					'scheduler-busy': '#ef4444',
				},
				
				// Text Colors
				text: {
					primary: '#e4e4e7',
					secondary: '#a1a1aa',
					tertiary: '#71717a',
				},
				
				// Neutral System (Enhanced)
				neutral: {
					50: '#f9fafb',
					100: '#f3f4f6',
					400: '#9ca3af',
					600: '#4b5563',
					800: '#1f2937',
					900: '#111827',
					950: '#030712',
				},
				
				// Background Surfaces
				'pure-black': '#000000',
				'near-black': '#0a0a0a',
				'dark-surface': '#141414',
				'hover-surface': '#1e1e1e',
				'tooltip-surface': '#282828',
				'bg-elevated': '#1a1a1a',
				'video-overlay': 'rgba(0, 0, 0, 0.8)',
				'calculator-panel': '#111827',
				'database-card': '#1f2937',
				'comparison-cell': '#374151',
				'scheduler-slot': '#1e293b',
				
				// Accent System
				accent: {
					DEFAULT: '#3b82f6',
					primary: '#3b82f6',
					hover: '#60a5fa',
					glow: 'rgba(59, 130, 246, 0.5)',
					subtle: 'rgba(59, 130, 246, 0.1)',
					foreground: '#ffffff',
				},
				
				// Semantic Colors
				success: {
					DEFAULT: '#34d399',
					400: '#34d399',
					700: '#047857',
				},
				warning: {
					DEFAULT: '#f59e0b',
					400: '#fbbf24',
				},
				error: '#ef4444',
				
				// Border System
				'border-subtle': 'rgba(255, 255, 255, 0.1)',
				'border-moderate': 'rgba(255, 255, 255, 0.15)',
				'border-strong': 'rgba(255, 255, 255, 0.2)',
				'border-trust': 'rgba(96, 165, 250, 0.3)',
				
				// Existing ShadCN Colors (Maintained for compatibility)
				secondary: {
					DEFAULT: 'var(--color-dark-surface)',
					foreground: 'var(--color-text-secondary)',
				},
				destructive: {
					DEFAULT: 'var(--color-error)',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				muted: {
					DEFAULT: 'var(--color-hover-surface)',
					foreground: 'var(--color-text-tertiary)',
				},
				popover: {
					DEFAULT: 'var(--color-dark-surface)',
					foreground: 'var(--color-text-primary)',
				},
				card: {
					DEFAULT: 'var(--color-dark-surface)',
					foreground: 'var(--color-text-primary)',
				},
			},
			
			borderRadius: {
				lg: 'var(--radius-large)',
				md: 'var(--radius-medium)',
				sm: 'var(--radius-small)',
			},
			
			spacing: {
				'4xl': '96px',
				'5xl': '128px',
			},
			
			fontFamily: {
				sans: ['Inter', 'system-ui', 'sans-serif'],
			},
			
			fontSize: {
				'hero': ['56px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
				'headline': ['36px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
				'subhead': ['24px', { lineHeight: '1.3' }],
				'metric': ['32px', { lineHeight: '1.2', fontWeight: '700' }],
				'badge': ['11px', { lineHeight: '1.4', fontWeight: '500' }],
			},
			
			boxShadow: {
				'button-glow': '0 0 20px rgba(59, 130, 246, 0.5), 0 0 40px rgba(59, 130, 246, 0.3)',
				'card-elevation': '0 0 0 1px rgba(255, 255, 255, 0.1), 0 4px 12px rgba(0, 0, 0, 0.5)',
				'glow-trust': '0 0 20px rgba(59, 130, 246, 0.3)',
				'glow-success': '0 0 16px rgba(52, 211, 153, 0.25)',
				'glow-social': '0 0 12px rgba(245, 158, 11, 0.3)',
				'card-hover': '0 8px 32px rgba(0, 0, 0, 0.4)',
				'glow-advantage': '0 0 20px rgba(16, 185, 129, 0.4)',
				'glow-video': '0 0 24px rgba(6, 182, 212, 0.3)',
				'glow-calculator': '0 0 20px rgba(59, 130, 246, 0.35)',
				'glow-database': '0 0 16px rgba(99, 102, 241, 0.3)',
				'showcase-featured': '0 12px 40px rgba(0, 0, 0, 0.5)',
				'video-controls': '0 4px 12px rgba(0, 0, 0, 0.6)',
				'calculator-panel': '0 8px 24px rgba(59, 130, 246, 0.2)',
				'comparison-row': '0 2px 8px rgba(34, 197, 94, 0.2)',
				'scheduler-available': '0 2px 8px rgba(16, 185, 129, 0.3)',
			},
			
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
				'bounce': {
					'0%, 100%': {
						transform: 'translateY(-25%)',
						animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)',
					},
					'50%': {
						transform: 'none',
						animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
					},
				},
				'pulse': {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0.5' },
				},
			},
			
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'bounce': 'bounce 2s infinite',
				'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}
