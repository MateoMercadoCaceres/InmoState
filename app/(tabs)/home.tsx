import PropertyPanel from "@/components/PropertyPanel";
import React, { useState } from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type TabGroup = {
  id: string;
  tabs: Tab[];
};

type Tab = {
  id: string;
  label: string;
  icon: string;
  badge?: number;
};

const TAB_GROUPS: TabGroup[] = [
  {
    id: "group1",
    tabs: [
      { id: "venta", label: "Ventas", icon: "🏷", badge: 1 },
      { id: "alquileres", label: "Alquileres", icon: "🔑" },
      { id: "anticreticos", label: "Anticreticos", icon: "📋" },
      { id: "preventa", label: "Preventa", icon: "⭐" },
    ],
  },
  {
    id: "group2",
    tabs: [
      { id: "ventas2", label: "Ventas", icon: "🏷", badge: 1 },
      { id: "alquileres2", label: "Alquileres", icon: "🔑" },
      { id: "anticreticos2", label: "Anticreticos", icon: "📋" },
      { id: "preventa2", label: "Preventa", icon: "⭐" },
    ],
  },
  {
    id: "group3",
    tabs: [
      { id: "ventas3", label: "Ventas", icon: "🏷", badge: 1 },
      { id: "alquileres3", label: "Alquileres", icon: "🔑" },
      { id: "anticreticos3", label: "Anticreticos", icon: "📋" },
      { id: "preventa3", label: "Preventa", icon: "⭐" },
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

export default function SidebarScreen() {
  const [activeTab, setActiveTab] = useState<string>("venta");

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.root}>
        {/* ── LEFT SIDEBAR ── */}
        <View style={styles.sidebar}>
          {TAB_GROUPS.map((group, gIdx) => (
            <View key={group.id}>
              {/* Group separator */}
              {gIdx > 0 && <View style={styles.groupDivider} />}

              {/* Avatar circle (group icon placeholder) */}
              <View style={styles.avatarCircle} />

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
                      <Text style={styles.iconEmoji}>{tab.icon}</Text>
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
        </View>

        {/* ── RIGHT PANEL ── */}
        <View style={styles.panel}>
          <PropertyPanel activeTab={resolveDataTab(activeTab)} />
        </View>
      </View>
    </SafeAreaView>
  );
}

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
  sidebar: {
    width: 90,
    backgroundColor: "#1a1c22",
    paddingTop: 8,
  },
  groupDivider: {
    height: 1,
    backgroundColor: "#2e3140",
    marginHorizontal: 12,
    marginVertical: 6,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#d1d5db",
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
