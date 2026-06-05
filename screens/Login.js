export function renderLogin() {
    return `
        <div style="padding: 40px 24px; height: 100%; display: flex; flex-direction: column; background: var(--background);">
            <div style="margin-top: 40px; margin-bottom: 40px;" class="slide-up">
                <h1 class="text-primary mb-1">Welcome to Teen Cabs</h1>
                <p class="text-secondary">Your AI-powered social travel planner.</p>
            </div>
            
            <div class="slide-up" style="animation-delay: 0.1s; display: flex; flex-direction: column; gap: 16px; margin-top: auto; margin-bottom: 40px;">
                <button class="btn btn-primary" onclick="router.navigate('Onboarding')">
                    Continue with Phone
                </button>
                <button class="btn btn-secondary" onclick="router.navigate('Onboarding')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"></path>
                        <path d="M12 16v-4"></path>
                        <path d="M12 8h.01"></path>
                    </svg>
                    Continue with Google
                </button>
                <button class="btn btn-outline" onclick="router.navigate('Onboarding')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.34-.85 3.73-.8 1.48.05 2.76.62 3.59 1.76-3.13 1.83-2.61 5.92.51 7.15-.75 1.81-1.74 3.48-2.91 4.06zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                    </svg>
                    Continue with Apple
                </button>
            </div>
            
            <p class="caption text-center slide-up" style="animation-delay: 0.2s;">
                By continuing, you agree to our Terms & Privacy Policy
            </p>
        </div>
    `;
}
