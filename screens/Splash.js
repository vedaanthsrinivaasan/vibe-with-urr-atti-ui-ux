export function renderSplash() {
    return `
        <div style="height: 100%; width: 100%; background: linear-gradient(180deg, var(--primary) 0%, var(--primary-dark) 100%); display: flex; flex-direction: column; align-items: center; justify-content: center; color: white;">
            <div class="fade-in" style="text-align: center;">
                <div style="width: 80px; height: 80px; background: white; border-radius: 20px; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; box-shadow: var(--shadow-card);">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a2 2 0 00-1.6-.8H7.3a2 2 0 00-1.6.8L3 11l-.16.84A1 1 0 002 12.85V16h3m14 0a2 2 0 11-4 0 2 2 0 014 0zM7 16a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                </div>
                <h1 style="color: white; margin-bottom: 8px;">Teen Cabs</h1>
                <p style="color: var(--accent); font-weight: 600; letter-spacing: 0.5px;">Plan Together. Travel Together.</p>
            </div>
        </div>
    `;
}
