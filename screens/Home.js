const bottomNav = `
    <div style="position: absolute; bottom: 0; left: 0; width: 100%; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); border-top: 1px solid var(--border); display: flex; justify-content: space-between; padding: 12px 16px 34px; box-shadow: 0 -4px 20px rgba(0,0,0,0.05); z-index: 100;">
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--primary); cursor: pointer; flex: 1;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
            <span style="font-size: 10px; font-weight: 600;">Home</span>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--text-secondary); cursor: pointer; flex: 1;" onclick="router.navigate('PlanTrip')">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
            <span style="font-size: 10px; font-weight: 500;">Plan</span>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--text-secondary); cursor: pointer; flex: 1;" onclick="router.navigate('ActiveTrip')">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            <span style="font-size: 10px; font-weight: 500;">Chat</span>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--text-secondary); cursor: pointer; flex: 1;" onclick="router.navigate('PlanTrip')">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span style="font-size: 10px; font-weight: 500;">Trips</span>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--text-secondary); cursor: pointer; flex: 1;" onclick="router.navigate('Profile')">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            <span style="font-size: 10px; font-weight: 500;">Profile</span>
        </div>
    </div>
`;

export function renderHome() {
    return `
        <div style="height: 100%; display: flex; flex-direction: column; background: var(--background); overflow-y: auto; padding-bottom: 90px;">
            <div style="padding: 24px 24px 16px;">
                <!-- Header -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <div>
                        <p class="text-secondary" style="font-size: 14px; margin-bottom: 4px; font-weight: 500;">Your Vibe</p>
                        <h2 style="color: var(--primary); display: flex; align-items: center; gap: 8px; font-size: 22px;">
                            Energetic Explorer <span style="font-size: 22px;">✨</span>
                        </h2>
                    </div>
                    <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--surface-secondary); overflow: hidden; border: 2px solid var(--accent); cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.05);" onclick="router.navigate('Profile')">
                        <img src="https://api.dicebear.com/9.x/notionists/svg?seed=Alex" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                </div>
                
                <!-- Search Bar -->
                <div style="background: white; border-radius: 16px; padding: 14px 16px; display: flex; align-items: center; gap: 12px; margin-bottom: 24px; box-shadow: 0 2px 10px rgba(0,0,0,0.03); border: 1px solid var(--border);">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <input type="text" placeholder="Where to next?" style="border: none; background: transparent; width: 100%; font-size: 16px; outline: none; font-family: inherit; color: var(--text-primary); font-weight: 500;">
                </div>
                
                <!-- Hero Banner -->
                <div style="background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); border-radius: 20px; padding: 24px; color: white; position: relative; overflow: hidden; box-shadow: 0 12px 30px rgba(0,77,64,0.25); margin-bottom: 28px;">
                    <div style="position: absolute; right: -20px; top: -20px; width: 120px; height: 120px; background: rgba(255,255,255,0.08); border-radius: 50%;"></div>
                    <div style="position: absolute; right: 40px; bottom: -30px; width: 80px; height: 80px; background: rgba(212,175,55,0.15); border-radius: 50%;"></div>
                    <h3 style="margin-bottom: 8px; position: relative; z-index: 1; font-size: 20px; font-weight: 700;">Ready for your next outing?</h3>
                    <p style="font-size: 14px; color: rgba(255,255,255,0.85); position: relative; z-index: 1; max-width: 80%; line-height: 1.4;">AI found destinations matching your squad.</p>
                </div>
                
                <!-- Quick Action Grid -->
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 32px;">
                    <div style="background: white; padding: 18px; border-radius: 20px; display: flex; flex-direction: column; gap: 14px; box-shadow: var(--shadow-soft); cursor: pointer; border: 1px solid rgba(0,0,0,0.02);" onclick="router.navigate('PlanTrip')">
                        <div style="width: 44px; height: 44px; background: #e0f2f1; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 22px;">🗺️</div>
                        <span style="font-size: 15px; font-weight: 600; color: var(--text-primary);">Plan a Day Out</span>
                    </div>
                    <div style="background: white; padding: 18px; border-radius: 20px; display: flex; flex-direction: column; gap: 14px; box-shadow: var(--shadow-soft); cursor: pointer; border: 1px solid rgba(0,0,0,0.02);" onclick="router.navigate('Onboarding')">
                        <div style="width: 44px; height: 44px; background: #fff8e1; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 22px;">✨</div>
                        <span style="font-size: 15px; font-weight: 600; color: var(--text-primary);">Vibe Analysis</span>
                    </div>
                    <div style="background: white; padding: 18px; border-radius: 20px; display: flex; flex-direction: column; gap: 14px; box-shadow: var(--shadow-soft); cursor: pointer; border: 1px solid rgba(0,0,0,0.02);">
                        <div style="width: 44px; height: 44px; background: #fce4ec; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 22px;">❤️</div>
                        <span style="font-size: 15px; font-weight: 600; color: var(--text-primary);">Saved Places</span>
                    </div>
                    <div style="background: white; padding: 18px; border-radius: 20px; display: flex; flex-direction: column; gap: 14px; box-shadow: var(--shadow-soft); cursor: pointer; border: 1px solid rgba(0,0,0,0.02);">
                        <div style="width: 44px; height: 44px; background: #e8eaf6; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 22px;">💳</div>
                        <span style="font-size: 15px; font-weight: 600; color: var(--text-primary);">Trip Wallet</span>
                    </div>
                </div>
                
                <!-- Recommended For Your Squad -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                    <h3 style="font-size: 19px; font-weight: 700;">Recommended For Your Squad</h3>
                </div>
                
                <div style="display: flex; gap: 16px; overflow-x: auto; padding-bottom: 20px; margin-left: -24px; padding-left: 24px; margin-right: -24px; padding-right: 24px; scrollbar-width: none;">
                    
                    <!-- Destination Card 1 -->
                    <div style="min-width: 280px; background: white; border-radius: 20px; overflow: hidden; box-shadow: var(--shadow-soft); border: 1px solid rgba(0,0,0,0.03);">
                        <div style="height: 160px; background: url('https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80') center/cover; position: relative;">
                            <div style="position: absolute; top: 12px; right: 12px; background: rgba(255,255,255,0.95); padding: 6px 12px; border-radius: 12px; font-size: 12px; font-weight: 700; color: var(--primary); display: flex; align-items: center; gap: 6px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                                ✨ 98% Match
                            </div>
                        </div>
                        <div style="padding: 16px;">
                            <h3 style="font-size: 17px; margin-bottom: 4px; font-weight: 700;">Neon Retro Arcade</h3>
                            <p class="text-secondary caption" style="margin-bottom: 16px;">Gaming & Entertainment</p>
                            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 14px;">
                                <div style="display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--text-secondary); font-weight: 500;">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                    3.2 km
                                </div>
                                <div style="font-size: 16px; font-weight: 700; color: var(--primary);">
                                    $15 <span style="font-size: 12px; color: var(--text-secondary); font-weight: 500;">/person</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Destination Card 2 -->
                    <div style="min-width: 280px; background: white; border-radius: 20px; overflow: hidden; box-shadow: var(--shadow-soft); border: 1px solid rgba(0,0,0,0.03);">
                        <div style="height: 160px; background: url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80') center/cover; position: relative;">
                            <div style="position: absolute; top: 12px; right: 12px; background: rgba(255,255,255,0.95); padding: 6px 12px; border-radius: 12px; font-size: 12px; font-weight: 700; color: var(--primary); display: flex; align-items: center; gap: 6px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                                ✨ 92% Match
                            </div>
                        </div>
                        <div style="padding: 16px;">
                            <h3 style="font-size: 17px; margin-bottom: 4px; font-weight: 700;">The Roastery Coffee</h3>
                            <p class="text-secondary caption" style="margin-bottom: 16px;">Café & Chill</p>
                            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 14px;">
                                <div style="display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--text-secondary); font-weight: 500;">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                    4.5 km
                                </div>
                                <div style="font-size: 16px; font-weight: 700; color: var(--primary);">
                                    $22 <span style="font-size: 12px; color: var(--text-secondary); font-weight: 500;">/person</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
            
            ${bottomNav}
        </div>
    `;
}
