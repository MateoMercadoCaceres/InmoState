import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { router } from "expo-router";
import {
  Pressable,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

const GoogleIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 18 18" fill="none">
    <Path
      d="M17.64 9.2a10.3 10.3 0 00-.16-1.84H9v3.48h4.84a4.14 4.14 0 01-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"
      fill="#4285F4"
    />
    <Path
      d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.83.86-3.04.86-2.34 0-4.32-1.58-5.03-3.71H.96v2.33A9 9 0 009 18z"
      fill="#34A853"
    />
    <Path
      d="M3.97 10.71A5.41 5.41 0 013.68 9c0-.59.1-1.17.29-1.71V4.96H.96A9 9 0 000 9c0 1.45.35 2.82.96 4.04l3.01-2.33z"
      fill="#FBBC05"
    />
    <Path
      d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 00.96 4.96L3.97 7.3C4.68 5.16 6.66 3.58 9 3.58z"
      fill="#EA4335"
    />
  </Svg>
);

const GitHubIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
    <Path
      d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.6-4.04-1.6-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 016 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"
      fill="#24292e"
    />
  </Svg>
);

const UserIcon = () => (
  <Svg width={28} height={28} viewBox="0 0 28 28" fill="none">
    <Circle cx={14} cy={10} r={5} fill="#A1CEDC" />
    <Path
      d="M4 24c0-5.523 4.477-10 10-10s10 4.477 10 10"
      stroke="#A1CEDC"
      strokeWidth={2}
      strokeLinecap="round"
    />
  </Svg>
);

export default function LoginScreen() {
  const handleLogin = () => {
    router.replace("/(tabs)");
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.card}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <UserIcon />
          </View>
          <ThemedText type="title" style={styles.title}>
            Bienvenido
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Inicia sesión para continuar
          </ThemedText>
        </View>

        {/* Inputs */}
        <View style={styles.inputs}>
          <View>
            <ThemedText style={styles.label}>Correo electrónico</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="tu@correo.com"
              placeholderTextColor="#888"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View>
            <ThemedText style={styles.label}>Contraseña</ThemedText>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#888"
              secureTextEntry
            />
          </View>
        </View>

        {/* Forgot password */}
        <Pressable style={styles.forgotContainer}>
          <ThemedText style={styles.forgotText}>
            ¿Olvidaste tu contraseña?
          </ThemedText>
        </Pressable>

        {/* Login button */}
        <TouchableOpacity
          style={styles.loginButton}
          activeOpacity={0.85}
          onPress={handleLogin} // ← Agrega esto
        >
          <ThemedText style={styles.loginButtonText}>Iniciar sesión</ThemedText>
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <ThemedText style={styles.dividerText}>o continúa con</ThemedText>
          <View style={styles.dividerLine} />
        </View>

        {/* Social buttons */}
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
            <GoogleIcon />
            <ThemedText style={styles.socialText}>Google</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
            <GitHubIcon />
            <ThemedText style={styles.socialText}>GitHub</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Register link */}
        <View style={styles.registerRow}>
          <ThemedText style={styles.registerText}>
            ¿No tienes una cuenta?{" "}
          </ThemedText>
          <Pressable>
            <ThemedText style={styles.registerLink}>Regístrate</ThemedText>
          </Pressable>
        </View>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 380,
    borderRadius: 20,
    padding: 28,
    gap: 0,
    // iOS shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    // Android shadow
    elevation: 4,
  },
  header: {
    alignItems: "center",
    marginBottom: 28,
  },
  avatarContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: "#1D3D47",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.6,
  },
  inputs: {
    gap: 12,
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    opacity: 0.6,
    marginBottom: 6,
  },
  input: {
    height: 44,
    borderWidth: 0.5,
    borderColor: "rgba(0,0,0,0.15)",
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#111",
    backgroundColor: "rgba(0,0,0,0.03)",
  },
  forgotContainer: {
    alignSelf: "flex-end",
    marginBottom: 20,
    marginTop: 4,
  },
  forgotText: {
    fontSize: 13,
    color: "#1D3D47",
  },
  loginButton: {
    backgroundColor: "#1D3D47",
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: "center",
    marginBottom: 20,
  },
  loginButtonText: {
    color: "#A1CEDC",
    fontSize: 15,
    fontWeight: "500",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  dividerLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  dividerText: {
    fontSize: 12,
    opacity: 0.5,
  },
  socialRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
  },
  socialButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 10,
    borderWidth: 0.5,
    borderColor: "rgba(0,0,0,0.15)",
    borderRadius: 8,
  },
  socialText: {
    fontSize: 13,
  },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  registerText: {
    fontSize: 13,
    opacity: 0.6,
  },
  registerLink: {
    fontSize: 13,
    color: "#1D3D47",
    fontWeight: "500",
  },
});
