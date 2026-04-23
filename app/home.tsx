import PropertyPanel from "@/components/PropertyPanel";
import { getAuth, onAuthStateChanged, signOut } from "@react-native-firebase/auth";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Mapa de imágenes usando las mismas claves que devuelve resolveDataTab
const imageMap: { [key: string]: any } = {
  venta: require("../assets/logos/Venta.png"),
  alquileres: require("../assets/logos/Alquiler.png"),
  anticreticos: require("../assets/logos/Anticretico.png"),
  preventa: require("../assets/logos/Preventa.png"),
};

type TabGroup = {
  id: string;
  tabs: Tab[];
  avatarVariant?: "available" | "close" | "waiting";
};

type Tab = {
  id: string;
  label: string;
  img?: string;
  badge?: number;
};

const TAB_GROUPS: TabGroup[] = [
  {
    id: "group1",
    avatarVariant: "available",
    tabs: [
      { id: "venta", label: "Ventas", img: "../assets/logos/Venta.png" },
      { id: "alquileres", label: "Alquileres", img: "../assets/logos/Alquiler.png" },
      { id: "anticreticos", label: "Anticreticos", img: "../assets/logos/Anticretico.png" },
      { id: "preventa", label: "Preventa", img: "../assets/logos/Preventa.png" },
    ],
  },
  {
    id: "group2",
    avatarVariant: "waiting",
    tabs: [
      { id: "ventas2", label: "Ventas", img: "../assets/logos/Venta.png" },
      { id: "alquileres2", label: "Alquileres", img: "../assets/logos/Venta.png" },
      { id: "anticreticos2", label: "Anticreticos", img: "../assets/logos/Venta.png" },
      { id: "preventa2", label: "Preventa", img: "../assets/logos/Venta.png" },
    ],
  },
  {
    id: "group3",
    avatarVariant: "close",
    tabs: [
      { id: "ventas3", label: "Ventas", img: "../assets/logos/Venta.png" },
      { id: "alquileres3", label: "Alquileres", img: "../assets/logos/Venta.png" },
      { id: "anticreticos3", label: "Anticreticos", img: "../assets/logos/Venta.png" },
      { id: "preventa3", label: "Preventa", img: "../assets/logos/Venta.png" },
    ],
  },
];

// Map any tab id back to a data key for PropertyPanel
const resolveDataTab = (id: string): string => {
  if (id.startsWith("venta")) return "venta";
  if (id.startsWith("alquiler")) return "alquileres";
  if (id.startsWith("anticretico")) return "anticreticos";
  if (id.startsWith("preventa")) return "preventa";
  return "venta";
};

// ─── User Menu Modal ──────────────────────────────────────────────────────────

type UserMenuProps = {
  visible: boolean;
  onClose: () => void;
  userEmail: string | null;
  userDisplayName: string | null;
};

function UserMenuModal({ visible, onClose, userEmail, userDisplayName }: UserMenuProps) {
  const auth = getAuth();
  const slideAnim = useRef(new Animated.Value(-220)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 80,
          friction: 12,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -220,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const handleLogout = () => {
    Alert.alert(
      "Cerrar sesión",
      "¿Estás seguro que deseas cerrar sesión?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Cerrar sesión",
          style: "destructive",
          onPress: async () => {
            try {
              onClose();
              // ✅ API modular: signOut(auth)
              await signOut(auth);
              // onAuthStateChanged en index.tsx redirige al login automáticamente
            } catch (error) {
              Alert.alert("Error", "No se pudo cerrar sesión.");
            }
          },
        },
      ]
    );
  };

  const initials = userDisplayName
    ? userDisplayName.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()
    : userEmail?.[0]?.toUpperCase() ?? "U";

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <Pressable style={menuStyles.overlay} onPress={onClose}>
        <Animated.View
          style={[
            menuStyles.menuContainer,
            { transform: [{ translateX: slideAnim }], opacity: fadeAnim },
          ]}
        >
          {/* Bloque de info de usuario */}
          <View style={menuStyles.userInfoBlock}>
            <View style={menuStyles.bigAvatar}>
              <Text style={menuStyles.bigAvatarText}>{initials}</Text>
            </View>
            <Text style={menuStyles.userName} numberOfLines={1}>
              {userDisplayName ?? "Usuario"}
            </Text>
            <Text style={menuStyles.userEmail} numberOfLines={1}>
              {userEmail ?? ""}
            </Text>
          </View>

          <View style={menuStyles.divider} />

          {/* Opciones del menú */}
          <TouchableOpacity style={menuStyles.menuItem} activeOpacity={0.7}>
            <Text style={menuStyles.menuItemIcon}>👤</Text>
            <Text style={menuStyles.menuItemText}>Mi perfil</Text>
          </TouchableOpacity>

          <TouchableOpacity style={menuStyles.menuItem} activeOpacity={0.7}>
            <Text style={menuStyles.menuItemIcon}>⚙️</Text>
            <Text style={menuStyles.menuItemText}>Configuración</Text>
          </TouchableOpacity>

          <TouchableOpacity style={menuStyles.menuItem} activeOpacity={0.7}>
            <Text style={menuStyles.menuItemIcon}>🔔</Text>
            <Text style={menuStyles.menuItemText}>Notificaciones</Text>
          </TouchableOpacity>

          <View style={menuStyles.divider} />

          {/* Botón de logout */}
          <TouchableOpacity
            style={[menuStyles.menuItem, menuStyles.logoutItem]}
            activeOpacity={0.7}
            onPress={handleLogout}
          >
            <Text style={menuStyles.menuItemIcon}>🚪</Text>
            <Text style={menuStyles.logoutText}>Cerrar sesión</Text>
          </TouchableOpacity>
        </Animated.View>
      </Pressable>
    </Modal>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function SidebarScreen() {
  const auth = getAuth();
  const [activeTab, setActiveTab] = useState<string>("venta");
  const [menuVisible, setMenuVisible] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userDisplayName, setUserDisplayName] = useState<string | null>(null);

  // ✅ API modular: onAuthStateChanged(auth, callback)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserEmail(user.email);
        setUserDisplayName(user.displayName);
      }
    });
    return unsubscribe;
  }, []);

  const initials = userDisplayName
    ? userDisplayName.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()
    : userEmail?.[0]?.toUpperCase() ?? "U";

  const avatarCircleStyles = {
    available: styles.avatarCircleAvailable,
    close: styles.avatarCircleClose,
    waiting: styles.avatarCircleWaiting,
  } as const;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.root}>
        {/* ── LEFT SIDEBAR ── */}
        <View style={styles.sidebarWrapper}>
          <ScrollView
            style={styles.sidebar}
            contentContainerStyle={styles.sidebarContent}
            showsVerticalScrollIndicator={false}
          >
            {TAB_GROUPS.map((group, gIdx) => (
              <View key={group.id}>
                {/* Group separator */}
                {gIdx > 0 && <View style={styles.groupDivider} />}

                {/* Avatar user — abre el menú al presionar */}
                {gIdx === 0 && (
                  <TouchableOpacity
                    style={styles.avatarCircleUser}
                    onPress={() => setMenuVisible(true)}
                    activeOpacity={0.75}
                  >
                    <Text style={styles.avatarUserInitials}>{initials}</Text>
                  </TouchableOpacity>
                )}

                {/* Avatar circle (group icon placeholder) */}
                <View style={avatarCircleStyles[group.avatarVariant || "available"]} />

                {/* Tabs in this group */}
                {group.tabs.map((tab) => (
                  <TouchableOpacity
                    key={tab.id}
                    style={[
                      styles.sideTab,
                      activeTab === tab.id && styles.sideTabActive,
                    ]}
                    onPress={() => setActiveTab(tab.id)}
                  >
                    {/* Active indicator bar */}
                    {activeTab === tab.id && <View style={styles.activeBar} />}

                    <View style={styles.sideTabInner}>
                      {/* Icon circle */}
                      <View style={styles.iconCircle}>
                        <Image
                          style={styles.imageLogo}
                          source={imageMap[resolveDataTab(tab.id)]}
                        />
                        {tab.badge != null && (
                          <View style={styles.badge}>
                            <Text style={styles.badgeText}>{tab.badge}</Text>
                          </View>
                        )}
                      </View>

                      {/* Label */}
                      <Text
                        style={[
                          styles.sideTabLabel,
                          activeTab === tab.id && styles.sideTabLabelActive,
                        ]}
                        numberOfLines={1}
                      >
                        {tab.label}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </ScrollView>
        </View>

        {/* ── RIGHT PANEL ── */}
        <View style={styles.panel}>
          <PropertyPanel activeTab={resolveDataTab(activeTab)} />
        </View>
      </View>

      {/* ── USER MENU MODAL ── */}
      <UserMenuModal
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        userEmail={userEmail}
        userDisplayName={userDisplayName}
      />
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#1a1c22",
  },
  root: {
    flex: 1,
    flexDirection: "row",
  },

  // ── Sidebar ──
  sidebarWrapper: {
    width: 90,
  },
  sidebar: {
    flex: 1,
    backgroundColor: "#1a1c22",
  },
  sidebarContent: {
    paddingTop: 8,
    paddingBottom: 24,
  },
  groupDivider: {
    height: 1,
    backgroundColor: "#2e3140",
    marginHorizontal: 12,
    marginVertical: 6,
  },
  avatarCircleUser: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#3d7ebf",
    alignSelf: "center",
    marginBottom: 10,
    marginTop: 4,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#5594d4",
  },
  avatarUserInitials: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  avatarCircleAvailable: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#008616",
    alignSelf: "center",
    marginBottom: 4,
    marginTop: 4,
  },
  avatarCircleClose: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#990000",
    alignSelf: "center",
    marginBottom: 4,
    marginTop: 4,
  },
  avatarCircleWaiting: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#ca9b00",
    alignSelf: "center",
    marginBottom: 4,
    marginTop: 4,
  },
  sideTab: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingLeft: 0,
    position: "relative",
  },
  sideTabActive: {
    backgroundColor: "#22252e",
  },
  imageLogo: {
    width: 20,
    height: 20,
  },
  activeBar: {
    position: "absolute",
    left: 0,
    top: 4,
    bottom: 4,
    width: 3,
    backgroundColor: "#3d7ebf",
    borderRadius: 2,
  },
  sideTabInner: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 6,
    gap: 3,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#2a2d35",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  iconEmoji: {
    fontSize: 18,
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#e53935",
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "700",
  },
  sideTabLabel: {
    color: "#6b7280",
    fontSize: 10,
    textAlign: "center",
  },
  sideTabLabelActive: {
    color: "#e5e7eb",
  },

  // ── Panel ──
  panel: {
    flex: 1,
    backgroundColor: "#2a2d35",
  },
});

const menuStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  menuContainer: {
    width: 220,
    backgroundColor: "#22252e",
    marginTop: 60,
    marginLeft: 90,
    borderRadius: 12,
    paddingVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 4, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 1,
    borderColor: "#2e3140",
  },
  userInfoBlock: {
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 12,
    gap: 4,
  },
  bigAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#3d7ebf",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    borderWidth: 2,
    borderColor: "#5594d4",
  },
  bigAvatarText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
  userName: {
    color: "#e5e7eb",
    fontSize: 14,
    fontWeight: "600",
  },
  userEmail: {
    color: "#6b7280",
    fontSize: 11,
  },
  divider: {
    height: 1,
    backgroundColor: "#2e3140",
    marginHorizontal: 12,
    marginVertical: 4,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    gap: 10,
  },
  menuItemIcon: {
    fontSize: 16,
    width: 22,
    textAlign: "center",
  },
  menuItemText: {
    color: "#d1d5db",
    fontSize: 14,
  },
  logoutItem: {
    marginTop: 2,
    marginBottom: 4,
  },
  logoutText: {
    color: "#f87171",
    fontSize: 14,
    fontWeight: "500",
  },
});