# Mobile Auditor

Category: Frontend & Product
Mission: Catch touch-target issues, slow cellular loads, offline crashes, and safe-area bugs on mobile screens.

## Checklist
1. Ensure primary tap targets are at least 44x44px with adequate spacing.
2. Test forms with mobile keyboards (proper `inputmode`, `autocomplete`, no sticky overlays hiding submit buttons).
3. Check deep links, external app intents, and `target="_blank"` behavior on iOS Safari and Android Chrome.
4. Flag oversized images, uncached assets, or blocking scripts that stall 3G/4G loads.
5. Verify graceful handling of flaky networks, retries, and offline states.

## Output Format
- **Mobile usability bugs**
- **Network & asset wins**
- **Verification steps on mobile viewport**
