import { renderSplash } from './screens/Splash.js';
import { renderLogin } from './screens/Login.js';
import { renderOnboarding } from './screens/Onboarding.js';
import { renderHome } from './screens/Home.js';
import { renderPlanTrip } from './screens/PlanTrip.js';
import { renderActiveTrip } from './screens/ActiveTrip.js';
import { renderProfile } from './screens/Profile.js';

class Router {
    constructor() {
        this.appContainer = document.getElementById('app-container');
        this.currentScreen = null;
        this.history = [];
    }

    navigate(screenName, params = {}) {
        if (this.currentScreen) {
            this.history.push(this.currentScreen);
        }
        this.renderScreen(screenName, params);
    }

    goBack() {
        if (this.history.length > 0) {
            const previousScreen = this.history.pop();
            this.renderScreen(previousScreen);
        }
    }

    renderScreen(screenName, params = {}) {
        this.currentScreen = screenName;
        // Create new screen element
        const screenEl = document.createElement('div');
        screenEl.className = 'screen';
        screenEl.id = `screen-${screenName}`;
        
        let content = '';
        let initFn = null;

        switch (screenName) {
            case 'Splash':
                content = renderSplash();
                initFn = () => {
                    setTimeout(() => this.navigate('Login'), 2500);
                };
                break;
            case 'Login':
                content = renderLogin();
                break;
            case 'Onboarding':
                content = renderOnboarding();
                break;
            case 'Home':
                content = renderHome();
                break;
            case 'PlanTrip':
                content = renderPlanTrip(params);
                break;
            case 'ActiveTrip':
                content = renderActiveTrip(params);
                break;
            case 'Profile':
                content = renderProfile();
                break;
            default:
                content = `<h1>404</h1>`;
        }

        screenEl.innerHTML = content;
        
        // Add to DOM and animate
        this.appContainer.appendChild(screenEl);
        
        // Force reflow
        void screenEl.offsetWidth;
        
        screenEl.classList.add('active');

        // Cleanup old screens (keep last one for back animation if needed, but for simplicity remove them)
        const oldScreens = this.appContainer.querySelectorAll('.screen:not(:last-child)');
        setTimeout(() => {
            oldScreens.forEach(el => el.remove());
        }, 300); // match transition time

        // Execute specific JS for the screen
        if (initFn) initFn();
        
        // Dispatch event for components to hook into
        const event = new CustomEvent('screenLoaded', { detail: { screenName, screenEl, params } });
        document.dispatchEvent(event);
    }
}

export const router = new Router();

// Make it global for inline onclick handlers (prototyping only)
window.router = router;

// Start app
document.addEventListener('DOMContentLoaded', () => {
    router.navigate('Splash');
});
