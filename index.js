/**
 * FIRE DRAGON - ALEX J
 * Native Revenge color-theme plugin.
 * Palette: volcanic black, blood red, golden fire.
 */
export default plugin({
    preInit({ themes }) {
        themes.registerGroup('fire-dragon-alexj', {
            name: 'FIRE DRAGON - ALEX J',
            description: 'Dark volcanic theme with blood-red and golden-fire accents.',
        });

        themes.registerTheme('fire-dragon-alexj', 'volcanic-fire', {
            name: 'Volcanic Fire',
            getColors: () => ({
                semantic: {
                    dark: {
                        BACKGROUND_BASE_LOWEST: '#100403',
                        BACKGROUND_PRIMARY: '#100403',
                        BACKGROUND_SECONDARY: '#180705',
                        BACKGROUND_SECONDARY_ALT: '#220907',
                        BACKGROUND_TERTIARY: '#0A0202',
                        BACKGROUND_ACCENT: '#8B0000',
                        BACKGROUND_FLOATING: '#180705',
                        BACKGROUND_MOBILE_PRIMARY: '#100403',
                        BACKGROUND_MOBILE_SECONDARY: '#180705',
                        BACKGROUND_NESTED_FLOATING: '#220907',
                        BACKGROUND_MESSAGE_HOVER: '#35100A',
                        BACKGROUND_MODIFIER_HOVER: '#3A100A',
                        BACKGROUND_MODIFIER_ACTIVE: '#5A160D',
                        BACKGROUND_MODIFIER_SELECTED: '#681B0D',
                        BACKGROUND_MODIFIER_ACCENT: '#8B0000',
                        CHANNELTEXTAREA_BACKGROUND: '#220907',
                        CHAT_BACKGROUND: '#100403',
                        CHANNELS_DEFAULT: '#FFE5D0',
                        HEADER_PRIMARY: '#FFB000',
                        HEADER_SECONDARY: '#FF6500',
                        TEXT_DEFAULT: '#FFE5D0',
                        TEXT_NORMAL: '#FFE5D0',
                        TEXT_MUTED: '#C1A878',
                        TEXT_LINK: '#FFB000',
                        INTERACTIVE_NORMAL: '#FF6500',
                        INTERACTIVE_HOVER: '#FFB000',
                        INTERACTIVE_ACTIVE: '#DC143C',
                        INTERACTIVE_MUTED: '#7A5148',
                        TEXT_DANGER: '#DC143C',
                        BACKGROUND_MENTIONED: '#8B000033',
                        BACKGROUND_MENTIONED_HOVER: '#8B000055',
                        SPOILER_HIDDEN_BACKGROUND: '#5A160D',
                        SPOILER_REVEALED_BACKGROUND: '#35100A',
                    },
                },
                raw: {
                    PRIMARY_100: '#FFE5D0',
                    PRIMARY_200: '#FFB000',
                    PRIMARY_300: '#FF6500',
                    PRIMARY_360: '#FF4500',
                    PRIMARY_400: '#DC143C',
                    PRIMARY_500: '#8B0000',
                    PRIMARY_600: '#180705',
                    PRIMARY_630: '#170705',
                    PRIMARY_660: '#220907',
                    PRIMARY_700: '#100403',
                    PRIMARY_800: '#0A0202',
                    BRAND_260: '#FFB000',
                    BRAND_360: '#FF6500',
                    BRAND_500: '#DC143C',
                    BRAND_560: '#8B0000',
                    RED_400: '#DC143C',
                    YELLOW_300: '#FFB000',
                    WHITE_500: '#FFE5D0',
                },
            }),
        });
    },
});
