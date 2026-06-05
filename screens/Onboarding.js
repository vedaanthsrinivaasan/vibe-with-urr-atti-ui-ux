export function renderOnboarding() {
    return `
        <div style="padding: 24px; height: 100%; display: flex; flex-direction: column; background: var(--background);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px;">
                <button class="btn-outline" style="width: 40px; height: 40px; border-radius: 50%; padding: 0; display: flex; align-items: center; justify-content: center; border: none; background: white; box-shadow: var(--shadow-soft);" onclick="router.goBack()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <div style="font-weight: 600; color: var(--primary);">Step 1 of 5</div>
                <div style="width: 40px;"></div>
            </div>
            
            <div class="slide-up" style="margin-top: 40px;">
                <h1 style="font-size: 28px; line-height: 1.2; margin-bottom: 8px;">Vibe With Ur Atti</h1>
                <p class="text-secondary">Let's find out your group personality so AI can plan the perfect trip.</p>
            </div>
            
            <div class="slide-up" style="animation-delay: 0.1s; display: flex; flex-direction: column; gap: 16px; margin-top: 40px;">
                <div style="background: white; border-radius: var(--radius-card); padding: 24px; text-align: center; box-shadow: var(--shadow-soft); border: 2px solid var(--primary); cursor: pointer;" onclick="router.navigate('Home')">
                    <div style="font-size: 40px; margin-bottom: 12px;">🏖️</div>
                    <h3 style="margin-bottom: 4px;">Chill at the Beach</h3>
                    <p class="caption">Sun, sand, and relaxing vibes</p>
                </div>
                <div style="background: white; border-radius: var(--radius-card); padding: 24px; text-align: center; box-shadow: var(--shadow-soft); border: 2px solid transparent; cursor: pointer;" onclick="router.navigate('Home')">
                    <div style="font-size: 40px; margin-bottom: 12px;">🎮</div>
                    <h3 style="margin-bottom: 4px;">Gaming Lounge</h3>
                    <p class="caption">High energy and competition</p>
                </div>
            </div>
            
            <div style="margin-top: auto; padding-bottom: 48px; display: flex; gap: 8px;">
                <div style="height: 6px; flex: 1; background: var(--primary); border-radius: 3px;"></div>
                <div style="height: 6px; flex: 1; background: var(--border); border-radius: 3px;"></div>
                <div style="height: 6px; flex: 1; background: var(--border); border-radius: 3px;"></div>
                <div style="height: 6px; flex: 1; background: var(--border); border-radius: 3px;"></div>
                <div style="height: 6px; flex: 1; background: var(--border); border-radius: 3px;"></div>
            </div>
        </div>
    `;
}
