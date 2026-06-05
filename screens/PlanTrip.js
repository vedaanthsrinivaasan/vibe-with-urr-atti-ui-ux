let planStep = 0;

export function renderPlanTrip(params = {}) {
    // Add global function to handle plan step progression for the prototype
    window.nextPlanStep = () => {
        planStep++;
        router.renderScreen('PlanTrip');
    };
    
    // Add global function to handle plan step back for the prototype
    window.prevPlanStep = () => {
        if (planStep > 0) {
            planStep--;
            router.renderScreen('PlanTrip');
        } else {
            router.goBack();
        }
    };

    let content = '';

    if (planStep === 0) {
        // Create Group
        content = `
            <div style="padding: 24px; height: 100%; display: flex; flex-direction: column; background: var(--background);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px; margin-bottom: 32px;">
                    <button class="btn-outline" style="width: 40px; height: 40px; border-radius: 50%; padding: 0; display: flex; align-items: center; justify-content: center; border: none; background: white; box-shadow: var(--shadow-soft);" onclick="prevPlanStep()">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
                    </button>
                    <div style="font-weight: 600;">Create Group</div>
                    <div style="width: 40px;"></div>
                </div>
                
                <h2 style="margin-bottom: 8px;">Who's coming?</h2>
                <p class="text-secondary mb-3">Invite your friends to plan the outing together.</p>
                
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    <div style="display: flex; align-items: center; justify-content: space-between; background: white; padding: 16px; border-radius: var(--radius-card); box-shadow: var(--shadow-soft);">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <img src="https://api.dicebear.com/9.x/notionists/svg?seed=Sam" style="width: 48px; height: 48px; border-radius: 50%; background: var(--surface-secondary);">
                            <div>
                                <h4 style="font-size: 16px;">Sam Wilson</h4>
                                <p class="text-secondary caption">On Teen Cabs</p>
                            </div>
                        </div>
                        <input type="checkbox" checked style="width: 24px; height: 24px; accent-color: var(--primary);">
                    </div>
                    
                    <div style="display: flex; align-items: center; justify-content: space-between; background: white; padding: 16px; border-radius: var(--radius-card); box-shadow: var(--shadow-soft);">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <img src="https://api.dicebear.com/9.x/notionists/svg?seed=Mia" style="width: 48px; height: 48px; border-radius: 50%; background: var(--surface-secondary);">
                            <div>
                                <h4 style="font-size: 16px;">Mia Davis</h4>
                                <p class="text-secondary caption">On Teen Cabs</p>
                            </div>
                        </div>
                        <input type="checkbox" checked style="width: 24px; height: 24px; accent-color: var(--primary);">
                    </div>
                </div>
                
                <div style="margin-top: 24px; text-align: center;">
                    <button class="btn-outline" style="border-radius: 20px; padding: 10px 20px; display: inline-flex; width: auto; font-size: 14px;">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 8px;"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                        Share Invite Link
                    </button>
                </div>
                
                <div style="margin-top: auto; padding-bottom: 24px;">
                    <button class="btn btn-primary" onclick="nextPlanStep()">Continue with 2 friends</button>
                </div>
            </div>
        `;
    } else if (planStep === 1) {
        // Group Analysis
        content = `
            <div style="padding: 24px; height: 100%; display: flex; flex-direction: column; background: var(--background);">
                <div style="text-align: center; margin-top: 60px;" class="slide-up">
                    <div style="width: 80px; height: 80px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; box-shadow: 0 0 30px rgba(212,175,55,0.4); border: 4px solid var(--accent);">
                        <span style="font-size: 32px;">✨</span>
                    </div>
                    <h2 class="text-primary mb-1">Vibe Match: 92%</h2>
                    <p class="text-secondary mb-4">AI analyzed your group's preferences</p>
                    
                    <div style="background: white; border-radius: var(--radius-card); padding: 24px; text-align: left; box-shadow: var(--shadow-soft);">
                        <h3 style="font-size: 16px; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
                            <span style="color: var(--primary);">🤖</span> AI Insight
                        </h3>
                        <p style="font-size: 14px; line-height: 1.6;">
                            Your group has a strong mix of <strong>Foodies</strong> and <strong>Explorers</strong>. You all prefer <strong>budget-friendly</strong> places and love <strong>evening outings</strong>.
                        </p>
                    </div>
                    
                    <div style="margin-top: 24px; display: flex; gap: 8px; flex-wrap: wrap; justify-content: center;">
                        <span style="background: #e8f5e9; color: #2e7d32; padding: 6px 12px; border-radius: 16px; font-size: 13px; font-weight: 600;">Cafés</span>
                        <span style="background: #fff3e0; color: #e65100; padding: 6px 12px; border-radius: 16px; font-size: 13px; font-weight: 600;">Sunsets</span>
                        <span style="background: #e3f2fd; color: #1565c0; padding: 6px 12px; border-radius: 16px; font-size: 13px; font-weight: 600;">Music</span>
                    </div>
                </div>
                
                <div style="margin-top: auto; padding-bottom: 24px;">
                    <button class="btn btn-primary" onclick="nextPlanStep()">Set Budgets</button>
                </div>
            </div>
        `;
    } else if (planStep === 2) {
        // Budget
        content = `
            <div style="padding: 24px; height: 100%; display: flex; flex-direction: column; background: var(--background);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px; margin-bottom: 32px;">
                    <button class="btn-outline" style="width: 40px; height: 40px; border-radius: 50%; padding: 0; display: flex; align-items: center; justify-content: center; border: none; background: white; box-shadow: var(--shadow-soft);" onclick="prevPlanStep()">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
                    </button>
                    <div style="font-weight: 600;">Budget</div>
                    <div style="width: 40px;"></div>
                </div>
                
                <h2 style="margin-bottom: 8px; text-align: center;">What's your budget?</h2>
                <p class="text-secondary mb-4 text-center">Per person for today's outing</p>
                
                <div style="text-align: center; margin: 40px 0;">
                    <span style="font-size: 48px; font-weight: 700; color: var(--primary); font-family: 'Poppins', sans-serif;">$25</span>
                </div>
                
                <input type="range" min="5" max="100" value="25" style="width: 100%; accent-color: var(--primary); margin-bottom: 24px;">
                
                <div style="background: var(--surface-secondary); padding: 16px; border-radius: 16px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <div>
                        <p class="caption">Group Average</p>
                        <p style="font-weight: 600; font-size: 18px;">$30</p>
                    </div>
                    <div style="text-align: right;">
                        <p class="caption">Min: $20</p>
                        <p class="caption">Max: $45</p>
                    </div>
                </div>
                
                <div style="margin-top: auto; padding-bottom: 24px;">
                    <button class="btn btn-primary" onclick="nextPlanStep()">Get AI Recommendations</button>
                </div>
            </div>
        `;
    } else if (planStep === 3) {
        // Recommendations & Voting
        content = `
            <div style="padding: 24px; height: 100%; display: flex; flex-direction: column; background: var(--background);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px; margin-bottom: 24px;">
                    <div style="font-weight: 600; font-size: 20px;">Top Picks for You</div>
                    <div style="background: var(--primary); color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600;">3 Votes Left</div>
                </div>
                
                <div style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; padding-bottom: 100px; margin: 0 -24px; padding-left: 24px; padding-right: 24px;">
                    
                    <div style="background: white; border-radius: var(--radius-card); overflow: hidden; box-shadow: var(--shadow-card); position: relative;">
                        <div style="position: absolute; top: 12px; right: 12px; background: rgba(255,255,255,0.9); padding: 4px 8px; border-radius: 8px; font-size: 12px; font-weight: 600; color: var(--primary);">98% Match</div>
                        <div style="height: 180px; background: url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80') center/cover;"></div>
                        <div style="padding: 16px;">
                            <h3 style="margin-bottom: 4px;">Sunset Point Café</h3>
                            <div style="display: flex; gap: 12px; margin-bottom: 12px;">
                                <span class="caption text-secondary">🚗 15 min</span>
                                <span class="caption text-secondary">💰 $18 / person</span>
                            </div>
                            <div style="background: var(--surface-secondary); padding: 8px 12px; border-radius: 8px; font-size: 12px; margin-bottom: 16px;">
                                <strong style="color: var(--primary);">AI Reason:</strong> Perfect budget fit & great sunset view for the group.
                            </div>
                            <button class="btn btn-outline" style="border-color: var(--primary); color: var(--primary);" onclick="this.innerHTML='Voted! ✅'; this.style.background='var(--primary)'; this.style.color='white';">Vote for this</button>
                        </div>
                    </div>
                    
                    <div style="background: white; border-radius: var(--radius-card); overflow: hidden; box-shadow: var(--shadow-card); position: relative;">
                        <div style="position: absolute; top: 12px; right: 12px; background: rgba(255,255,255,0.9); padding: 4px 8px; border-radius: 8px; font-size: 12px; font-weight: 600; color: var(--primary);">85% Match</div>
                        <div style="height: 180px; background: url('https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80') center/cover;"></div>
                        <div style="padding: 16px;">
                            <h3 style="margin-bottom: 4px;">Neon Gaming Lounge</h3>
                            <div style="display: flex; gap: 12px; margin-bottom: 12px;">
                                <span class="caption text-secondary">🚗 20 min</span>
                                <span class="caption text-secondary">💰 $25 / person</span>
                            </div>
                            <div style="background: var(--surface-secondary); padding: 8px 12px; border-radius: 8px; font-size: 12px; margin-bottom: 16px;">
                                <strong style="color: var(--primary);">AI Reason:</strong> Matches Sam's gaming interest and fits max budget.
                            </div>
                            <button class="btn btn-outline" style="border-color: var(--primary); color: var(--primary);" onclick="this.innerHTML='Voted! ✅'; this.style.background='var(--primary)'; this.style.color='white';">Vote for this</button>
                        </div>
                    </div>
                </div>
                
                <div style="position: absolute; bottom: 0; left: 0; width: 100%; padding: 24px; background: linear-gradient(0deg, white 70%, transparent 100%);">
                    <button class="btn btn-primary" onclick="nextPlanStep()">Finalize Trip</button>
                </div>
            </div>
        `;
    } else {
        // Final Trip Plan
        content = `
            <div style="padding: 0; height: 100%; display: flex; flex-direction: column; background: var(--background);">
                <div style="height: 300px; background: url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80') center/cover; position: relative;">
                    <div style="position: absolute; top: 40px; left: 24px; background: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-soft);" onclick="prevPlanStep()">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
                    </div>
                </div>
                
                <div style="flex: 1; background: white; border-top-left-radius: 32px; border-top-right-radius: 32px; margin-top: -32px; position: relative; padding: 32px 24px; display: flex; flex-direction: column;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px;">
                        <div>
                            <h2 style="margin-bottom: 4px;">Sunset Point Café</h2>
                            <p class="text-secondary">Group's Top Choice 🏆</p>
                        </div>
                        <div style="background: #e8f5e9; color: #2e7d32; padding: 8px 12px; border-radius: 12px; font-weight: 600;">$18/pp</div>
                    </div>
                    
                    <div style="background: var(--surface-secondary); border-radius: 16px; padding: 16px; margin-bottom: 24px;">
                        <h4 style="margin-bottom: 12px; font-size: 14px;">Trip Timeline</h4>
                        
                        <div style="display: flex; gap: 16px; margin-bottom: 16px; position: relative;">
                            <div style="width: 2px; height: 100%; background: var(--border); position: absolute; left: 5px; top: 10px; z-index: 0;"></div>
                            <div style="width: 12px; height: 12px; border-radius: 50%; background: var(--primary); z-index: 1; margin-top: 4px;"></div>
                            <div>
                                <p style="font-weight: 600; font-size: 14px;">4:30 PM - Pickups</p>
                                <p class="text-secondary caption">Cab arrives for you, then Sam, then Mia.</p>
                            </div>
                        </div>
                        
                        <div style="display: flex; gap: 16px; position: relative;">
                            <div style="width: 12px; height: 12px; border-radius: 50%; background: var(--accent); z-index: 1; margin-top: 4px;"></div>
                            <div>
                                <p style="font-weight: 600; font-size: 14px;">5:15 PM - Arrival</p>
                                <p class="text-secondary caption">Arrive just in time for sunset.</p>
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-top: auto; padding-bottom: 24px;">
                        <button class="btn btn-primary" onclick="router.navigate('ActiveTrip')">Book Cab & Start Trip</button>
                    </div>
                </div>
            </div>
        `;
    }

    return content;
}
