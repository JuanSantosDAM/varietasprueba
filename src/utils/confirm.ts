import { Alert, Platform } from 'react-native';

// Muestra un diálogo de confirmación nativo en móvil o window.confirm en web
export function confirmAction(
  title: string,
  message: string,
  confirmText: string,
  onConfirm: () => void
): void {
  if (Platform.OS === 'web') {
    const accepted = window.confirm(`${title}\n\n${message}`);
    if (accepted) {
      onConfirm();
    }
    return;
  }

  Alert.alert(title, message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: confirmText, style: 'destructive', onPress: onConfirm },
  ]);
}