const bottomNav = `
    <div style="position: absolute; bottom: 0; left: 0; width: 100%; background: white; border-top: 1px solid var(--border); display: flex; justify-content: space-around; padding: 12px 0 34px; box-shadow: 0 -4px 20px rgba(0,0,0,0.05); z-index: 100;">
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--text-secondary); cursor: pointer;" onclick="router.navigate('Home')">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            <span style="font-size: 11px; font-weight: 500;">Home</span>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--text-secondary); cursor: pointer;" onclick="router.navigate('PlanTrip')">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span style="font-size: 11px; font-weight: 500;">Trips</span>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--text-secondary); cursor: pointer;" onclick="router.navigate('ActiveTrip')">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            <span style="font-size: 11px; font-weight: 500;">Chat</span>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--primary); cursor: pointer;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
            <span style="font-size: 11px; font-weight: 600;">Profile</span>
        </div>
    </div>
`;

export function renderProfile() {
    return `
        <div style="height: 100%; display: flex; flex-direction: column; background: var(--background); overflow-y: auto; padding-bottom: 80px;">
            <div style="padding: 40px 24px 32px; background: white; border-bottom-left-radius: 24px; border-bottom-right-radius: 24px; box-shadow: var(--shadow-soft); text-align: center;">
                <div style="width: 100px; height: 100px; border-radius: 50%; background: var(--surface-secondary); border: 4px solid var(--accent); margin: 0 auto 16px; overflow: hidden; position: relative;">
                    <img src="https://api.dicebear.com/9.x/notionists/svg?seed=Alex" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
                <h2>Alex Chen</h2>
                <p class="text-secondary mb-3">alex.chen@example.com</p>
                
                <div style="display: flex; justify-content: center; gap: 16px;">
                    <div style="background: var(--surface-secondary); padding: 12px; border-radius: 16px; min-width: 90px;">
                        <h3 style="color: var(--primary);">12</h3>
                        <p class="caption">Trips</p>
                    </div>
                    <div style="background: var(--surface-secondary); padding: 12px; border-radius: 16px; min-width: 90px;">
                        <h3 style="color: var(--primary);">4.9</h3>
                        <p class="caption">Rating</p>
                    </div>
                </div>
            </div>
            
            <div style="padding: 24px;">
                <h3 style="font-size: 16px; margin-bottom: 16px; color: var(--text-secondary);">Your AI Vibe</h3>
                <div style="background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); border-radius: var(--radius-card); padding: 20px; color: white; display: flex; align-items: center; gap: 16px; margin-bottom: 24px; box-shadow: 0 8px 20px rgba(0,77,64,0.2);">
                    <div style="font-size: 40px;">🏖️</div>
                    <div>
                        <h4 style="margin-bottom: 4px;">Energetic Foodie</h4>
                        <p style="font-size: 13px; opacity: 0.8;">Loves cafes, beaches, and budget adventures.</p>
                    </div>
                </div>
                
                <h3 style="font-size: 16px; margin-bottom: 16px; color: var(--text-secondary);">Settings</h3>
                <div style="background: white; border-radius: var(--radius-card); padding: 8px 16px; box-shadow: var(--shadow-soft);">
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px 0; border-bottom: 1px solid var(--border);">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <span style="font-size: 20px;">💳</span>
                            <span style="font-weight: 500;">Payment Methods</span>
                        </div>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px 0; border-bottom: 1px solid var(--border);">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <span style="font-size: 20px;">🔔</span>
                            <span style="font-weight: 500;">Notifications</span>
                        </div>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px 0;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <span style="font-size: 20px;">🔒</span>
                            <span style="font-weight: 500;">Privacy & Security</span>
                        </div>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
                    </div>
                </div>
                
                <button class="btn btn-outline mt-3" style="color: var(--error); border-color: var(--error);" onclick="router.navigate('Login')">Log Out</button>
            </div>
            
            ${bottomNav}
        </div>
    `;
}
