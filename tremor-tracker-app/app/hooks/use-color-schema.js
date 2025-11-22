import { useColorScheme as _useColorScheme } from 'react-native';
export function useColorScheme() { const scheme = _useColorScheme(); return scheme === 'dark' ? 'dark' : 'light'; }