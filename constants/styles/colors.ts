const mapStyling = {
    primaryDay: '#0076a8',
    primaryNight: '#3400a8',
    secondaryDay: '#0076a8',
    secondaryNight: '#3400a8',
    accent: '#f65308',
} as const;

export const ColorsLight = {
    primary: '#2196F3',
    primaryDark: '#1976D2',
    primaryLight: '#BBDEFB',
    background: '#f5f5f5',
    surface: '#ffffff',
    surfaceVariant: '#f8f9fa',
    text: '#333333',
    textSecondary: '#666666',
    textDisabled: '#999999',
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#d32f2f',
    info: '#2196F3',
    border: '#dddddd',
    borderLight: '#eeeeee',
    button: '#2196f3',
    buttonPressed: '#1c89e1ff',
    buttonDisabled: '#cccccc',
    buttonText: '#ffffff',
    dropdownSelected: '#D2D9DF',
    mapStyling,
} as const;

export const ColorsDark = {
    primary: '#2196F3',
    primaryDark: '#42A5F5',
    primaryLight: '#1565C0',
    background: '#121212',
    surface: '#1e1e1e',
    surfaceVariant: '#2d2d2d',
    text: '#e0e0e0',
    textSecondary: '#b0b0b0',
    textDisabled: '#757575',
    success: '#66BB6A',
    warning: '#FFA726',
    error: '#ef5350',
    info: '#42A5F5',
    border: '#404040',
    borderLight: '#333333',
    button: '#2196f3',
    buttonPressed: '#42A5F5',
    buttonDisabled: '#555555',
    buttonText: '#ffffff',
    dropdownSelected: '#383838',
    mapStyling,
} as const;

export const ColorsByTheme = {
    light: ColorsLight,
    dark: ColorsDark,
} as const;

/** @deprecated Use ColorsLight, ColorsDark or ColorsByTheme[theme] instead */
export const Colors = ColorsLight;