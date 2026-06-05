let activeStep = 0;

export function renderActiveTrip(params = {}) {
    window.nextActiveStep = () => {
        activeStep++;
        router.renderScreen('ActiveTrip');
    };
    
    window.prevActiveStep = () => {
        if (activeStep > 0) {
            activeStep--;
            router.renderScreen('ActiveTrip');
        } else {
            router.navigate('Home');
        }
    };
    
    window.openChat = () => {
        const chat = document.getElementById('chat-overlay');
        if (chat) chat.style.transform = 'translateY(0)';
    };
    
    window.closeChat = () => {
        const chat = document.getElementById('chat-overlay');
        if (chat) chat.style.transform = 'translateY(100%)';
    };

    let content = '';

    if (activeStep === 0) {
        // Driver Assignment & Live Map
        content = `
            <div style="padding: 0; height: 100%; display: flex; flex-direction: column; background: var(--background); position: relative; overflow: hidden;">
                <!-- Map Background -->
                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 60%; background: #e0e0e0; z-index: 0; display: flex; align-items: center; justify-content: center; overflow: hidden;">
                    <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.5;" />
                    <!-- Map Pin -->
                    <div style="position: absolute; z-index: 2; color: var(--primary);">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/></svg>
                    </div>
                </div>
                
                <!-- Header -->
                <div style="position: absolute; top: 40px; left: 24px; right: 24px; z-index: 10; display: flex; justify-content: space-between;">
                    <div style="background: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-soft);" onclick="prevActiveStep()">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
                    </div>
                    <div style="background: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-soft); color: var(--primary);" onclick="openChat()">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                        <div style="position: absolute; top: 8px; right: 8px; width: 8px; height: 8px; background: var(--error); border-radius: 50%;"></div>
                    </div>
                </div>
                
                <!-- Bottom Sheet -->
                <div class="slide-up" style="position: absolute; bottom: 0; left: 0; width: 100%; height: 50%; background: white; border-top-left-radius: 32px; border-top-right-radius: 32px; box-shadow: 0 -10px 40px rgba(0,0,0,0.1); z-index: 10; padding: 24px; display: flex; flex-direction: column;">
                    <div style="width: 40px; height: 4px; background: var(--border); border-radius: 2px; margin: 0 auto 24px;"></div>
                    
                    <h3 style="text-align: center; margin-bottom: 4px;">Arriving in 3 mins</h3>
                    <p class="text-secondary caption text-center mb-4">Triple Pickup Ride</p>
                    
                    <div style="display: flex; align-items: center; justify-content: space-between; background: var(--surface-secondary); padding: 16px; border-radius: 16px; margin-bottom: 24px;">
                        <div style="display: flex; align-items: center; gap: 16px;">
                            <img src="https://api.dicebear.com/9.x/notionists/svg?seed=Raj" style="width: 50px; height: 50px; border-radius: 25px; border: 2px solid white;">
                            <div>
                                <h4 style="font-size: 16px;">Raj Kumar</h4>
                                <p class="text-secondary caption">4.9 ★</p>
                            </div>
                        </div>
                        <div style="text-align: right;">
                            <h4 style="font-size: 16px; color: var(--primary);">Toyota Innova</h4>
                            <p class="text-secondary caption" style="background: white; padding: 2px 6px; border-radius: 4px; display: inline-block; margin-top: 4px; font-weight: bold;">MH 12 AB 1234</p>
                        </div>
                    </div>
                    
                    <div style="display: flex; gap: 12px; margin-top: auto;">
                        <button class="btn btn-secondary" style="flex: 1;" onclick="alert('Calling driver...')">Call</button>
                        <button class="btn btn-primary" style="flex: 2;" onclick="nextActiveStep()">Arrive at Destination</button>
                    </div>
                </div>
                
                <!-- Chat Overlay -->
                <div id="chat-overlay" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: var(--background); z-index: 100; transform: translateY(100%); transition: transform 0.3s ease; display: flex; flex-direction: column;">
                    <div style="padding: 24px 24px 16px; background: white; display: flex; align-items: center; gap: 16px; box-shadow: var(--shadow-soft);">
                        <div onclick="closeChat()" style="cursor: pointer;">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
                        </div>
                        <div>
                            <h3 style="font-size: 16px;">Squad Goals 🏖️</h3>
                            <p class="caption text-secondary">Sam, Mia, You</p>
                        </div>
                    </div>
                    
                    <div style="flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 16px;">
                        <div style="align-self: flex-start; max-width: 80%;">
                            <span class="caption" style="margin-left: 8px;">Sam</span>
                            <div style="background: white; padding: 12px 16px; border-radius: 16px; border-bottom-left-radius: 4px; box-shadow: var(--shadow-soft);">
                                I'm ready! Cab is 2 mins away from my place.
                            </div>
                        </div>
                        <div style="align-self: flex-start; max-width: 80%;">
                            <span class="caption" style="margin-left: 8px;">Mia</span>
                            <div style="background: white; padding: 12px 16px; border-radius: 16px; border-bottom-left-radius: 4px; box-shadow: var(--shadow-soft);">
                                Same! Coming down now.
                            </div>
                        </div>
                        <div style="align-self: flex-end; max-width: 80%;">
                            <div style="background: var(--primary); color: white; padding: 12px 16px; border-radius: 16px; border-bottom-right-radius: 4px; box-shadow: var(--shadow-soft);">
                                Awesome, I'm waiting near the gate.
                            </div>
                        </div>
                    </div>
                    
                    <div style="padding: 16px; background: white; border-top: 1px solid var(--border); display: flex; gap: 12px;">
                        <input type="text" placeholder="Type a message..." style="flex: 1; background: var(--surface-secondary); border: none; border-radius: 20px; padding: 12px 16px; outline: none; font-family: 'Inter', sans-serif;">
                        <div style="width: 44px; height: 44px; background: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
        // Trip Completion & Payments
        content = `
            <div style="padding: 24px; height: 100%; display: flex; flex-direction: column; background: var(--background);">
                <div style="text-align: center; margin-top: 40px;" class="slide-up">
                    <div style="width: 80px; height: 80px; background: var(--success); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; box-shadow: 0 10px 30px rgba(34,197,94,0.3);">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    <h2 style="margin-bottom: 8px;">Trip Completed!</h2>
                    <p class="text-secondary mb-4">Hope you had a great time at Sunset Point Café.</p>
                </div>
                
                <div class="slide-up" style="animation-delay: 0.1s; background: white; border-radius: var(--radius-card); padding: 24px; box-shadow: var(--shadow-card); margin-bottom: 24px;">
                    <h3 style="font-size: 18px; margin-bottom: 16px;">Expense Breakdown</h3>
                    
                    <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                        <span class="text-secondary">Cab Fare (Total)</span>
                        <span style="font-weight: 600;">$24.00</span>
                    </div>
                    
                    <div style="height: 1px; background: var(--border); margin: 12px 0;"></div>
                    
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <span style="font-weight: 600; font-size: 16px;">Your Share</span>
                            <p class="caption text-secondary">Divided by 3</p>
                        </div>
                        <span style="font-weight: 700; font-size: 24px; color: var(--primary);">$8.00</span>
                    </div>
                </div>
                
                <div class="slide-up" style="animation-delay: 0.2s; display: flex; gap: 12px;">
                    <button class="btn btn-outline" style="flex: 1;">Split via UPI</button>
                    <button class="btn btn-primary" style="flex: 1;" onclick="router.navigate('Home')">Pay $8.00</button>
                </div>
            </div>
        `;
    }

    return content;
}
