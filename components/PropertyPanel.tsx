import CheckBadge from "@/assets/svg/CheckBadge";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type SubItem = {
  id: string;
  name: string;
  hasAdd?: boolean;
};

type Category = {
  id: string;
  label: string;
  count: number;
  items: SubItem[];
};

type Tab = {
  id: string;
  label: string;
  categories: Category[];
};

const DATA: Tab[] = [
  {
    id: "venta",
    label: "Venta",
    categories: [
      {
        id: "casas",
        label: "CASAS",
        count: 90,
        items: [
          { id: "c1", name: "America" },
          { id: "c2", name: "Quillacollo" },
          { id: "c3", name: "Molle Molle", hasAdd: true },
        ],
      },
      {
        id: "terrenos",
        label: "TERRENOS",
        count: 90,
        items: [
          { id: "t1", name: "Quillacollo" },
          { id: "t2", name: "Molle Molle" },
          { id: "t3", name: "Tikipaya", hasAdd: true },
        ],
      },
      {
        id: "garsonier",
        label: "GARSONIER",
        count: 90,
        items: [
          { id: "g1", name: "Quillacollo" },
          { id: "g2", name: "Sacaba", hasAdd: true },
        ],
      },
      {
        id: "monoambiente",
        label: "MONOAMBIENTE",
        count: 90,
        items: [
          { id: "m1", name: "Garden" },
          { id: "m2", name: "Robles", hasAdd: true },
        ],
      },
      {
        id: "departamento",
        label: "DEPARTAMENTO",
        count: 90,
        items: [
          { id: "d1", name: "Garden" },
          { id: "d2", name: "Robles", hasAdd: true },
          { id: "d3", name: "Ubuntu" },
        ],
      },
      {
        id: "locales",
        label: "LOCALES COMERCIONES",
        count: 90,
        items: [
          { id: "l1", name: "America" },
          { id: "l2", name: "Juan de la rosa", hasAdd: true },
        ],
      },
      {
        id: "oficinas",
        label: "OFICINAS",
        count: 90,
        items: [],
      },
    ],
  },
  {
    id: "alquileres",
    label: "Alquileres",
    categories: [
      {
        id: "casas",
        label: "CASAS",
        count: 45,
        items: [
          { id: "ca1", name: "America" },
          { id: "ca2", name: "Quillacollo", hasAdd: true },
        ],
      },
    ],
  },
  {
    id: "anticreticos",
    label: "Anticreticos",
    categories: [],
  },
  {
    id: "preventa",
    label: "Preventa",
    categories: [],
  },
];

// Local image assets — rutas relativas desde components/ hacia assets/logos/
const FALLBACK_ICON = require("../assets/images/icon.png");

const ICONS: Record<string, ReturnType<typeof require>> = {
  casas: require("../assets/logos/Casa.png"),
  terrenos: require("../assets/logos/Terrenos.png"),
  garsonier: require("../assets/logos/Garsonier.png"),
  monoambiente: require("../assets/logos/Monoambiente.png"),
  departamento: require("../assets/logos/Departamento.png"),
  locales: require("../assets/logos/Local.png"),
  oficinas: require("../assets/logos/Oficinas.png"),
};

type Props = {
  activeTab: string;
};

export default function PropertyPanel({ activeTab }: Props) {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const tab = DATA.find((t) => t.id === activeTab) ?? DATA[0];

  // Build initial collapsed state: all categories collapsed by default
  const initialCollapsed = React.useMemo(() => {
    const state: Record<string, boolean> = {};
    DATA.forEach((t) =>
      t.categories.forEach((c) => {
        state[c.id + "_" + t.id] = true;
      })
    );
    return state;
  }, []);

  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(initialCollapsed);

  const toggleCollapse = (key: string) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <CheckBadge size={20} />
          <Text style={styles.headerTitle}>{tab.label}</Text>
        </View>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>90</Text>
        </View>
      </View>

      {/* Nueva Captacion */}
      <TouchableOpacity style={styles.newCaptacion}>
        <Text style={styles.newCaptacionText}>Nueva Captacion</Text>
        <Image
          source={ICONS.casas ?? FALLBACK_ICON}
          style={styles.newCaptacionIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>

      {/* Categories list */}
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {tab.categories.map((cat) => (
          <View key={cat.id}>
            {/* Category header */}
            <TouchableOpacity
              style={styles.categoryHeader}
              onPress={() => toggleCollapse(cat.id + "_" + tab.id)}
            >
              <Text style={styles.collapseArrow}>
                {collapsed[cat.id + "_" + tab.id] ? "›" : "˅"}
              </Text>
              <Text style={styles.categoryLabel}>{cat.label}</Text>
              <View style={styles.catCountBadge}>
                <Text style={styles.catCountText}>{cat.items.length}</Text>
              </View>
            </TouchableOpacity>

            {/* Items */}
            {!collapsed[cat.id + "_" + tab.id] &&
              cat.items.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.item,
                    selectedItem === item.id && styles.itemSelected,
                  ]}
                  onPress={() => setSelectedItem(item.id)}
                >
                  <Image
                    source={ICONS[cat.id] ?? FALLBACK_ICON}
                    style={styles.itemIcon}
                    resizeMode="contain"
                  />
                  <Text
                    style={[
                      styles.itemText,
                      selectedItem === item.id && styles.itemTextSelected,
                    ]}
                  >
                    {item.name}
                  </Text>
                  {item.hasAdd && (
                    <View style={styles.addBtn}>
                      <Text style={styles.addBtnText}>+</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2a2d35",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#3d7ebf",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#4caf50",
    alignItems: "center",
    justifyContent: "center",
  },
  checkIcon: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  countBadge: {
    backgroundColor: "#1a1c22",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  countText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
  newCaptacion: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderBottomWidth: 0.5,
    borderBottomColor: "#3a3d47",
  },
  newCaptacionText: {
    color: "#c8ccd8",
    fontSize: 14,
    fontWeight: "500",
  },
  newCaptacionIcon: {
    width: 20,
    height: 20,
    opacity: 0.8,
  },
  scroll: {
    flex: 1,
  },
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 9,
    backgroundColor: "#22252e",
    gap: 6,
  },
  collapseArrow: {
    color: "#6b7280",
    fontSize: 14,
    width: 14,
  },
  categoryLabel: {
    flex: 1,
    color: "#6b7280",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  catCountBadge: {
    backgroundColor: "#1a1c22",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  catCountText: {
    color: "#9ca3af",
    fontSize: 11,
    fontWeight: "600",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: "#32363f",
  },
  itemSelected: {
    backgroundColor: "#3a3d47",
  },
  itemIcon: {
    width: 25,
    height: 25,
    opacity: 0.7,
  },
  itemText: {
    flex: 1,
    color: "#c8ccd8",
    fontSize: 14,
  },
  itemTextSelected: {
    color: "#fff",
    fontWeight: "500",
  },
  addBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#3d7ebf",
    alignItems: "center",
    justifyContent: "center",
  },
  addBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 20,
  },
});