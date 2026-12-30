import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const COLORS = {
  background: "#080C14",
  card: "#121925",
  card2: "#171F2D",
  primary: "#35E89A",
  white: "#FFFFFF",
  text: "#DCE3EC",
  muted: "#7E8A9D",
  border: "#222C3B",
  green: "#35E89A",
  red: "#FF5C6C",
};

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <View style={styles.logoIcon}>
              <Ionicons
                name="trending-up"
                size={22}
                color="#06120C"
              />
            </View>

            <Text style={styles.logoText}>
              Market<Text style={styles.logoGreen}>Pulse</Text>
            </Text>
          </View>

          <Pressable>
            <Ionicons
              name="notifications-outline"
              size={25}
              color={COLORS.white}
            />
          </Pressable>
        </View>

        {/* SEARCH */}
        <Pressable style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={21}
            color={COLORS.muted}
          />

          <Text style={styles.searchText}>
            Search stocks, mutual funds, IPO, FPO...
          </Text>
        </Pressable>

        {/* CATEGORY FILTERS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          <Category title="All" active />
          <Category title="Stocks" />
          <Category title="IPO" />
          <Category title="FPO" />
          <Category title="Mutual Funds" />
          <Category title="NFO" />
        </ScrollView>

        {/* MARKET TODAY */}
        <SectionTitle title="Market Today" />

        <View style={styles.marketRow}>
          <MarketCard
            title="NIFTY 50"
            value="24,971.30"
            change="+212.40 (+0.85%)"
            positive
          />

          <MarketCard
            title="SENSEX"
            value="81,512.32"
            change="+620.11 (+0.77%)"
            positive
          />
        </View>

        {/* QUICK CATEGORIES */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickContainer}
        >
          <QuickCategory
            icon="trending-up-outline"
            title="Stocks"
          />

          <QuickCategory
            icon="document-text-outline"
            title="IPO"
          />

          <QuickCategory
            icon="briefcase-outline"
            title="FPO"
          />

          <QuickCategory
            icon="wallet-outline"
            title="Mutual Funds"
          />

          <QuickCategory
            icon="sparkles-outline"
            title="NFO"
          />

          <QuickCategory
            icon="bar-chart-outline"
            title="Results"
          />
        </ScrollView>

        {/* LATEST NEWS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Latest News</Text>

          <Pressable>
            <Text style={styles.seeAll}>See All</Text>
          </Pressable>
        </View>

        <NewsCard
          category="MARKETS"
          title="Indian markets continue to trade with strong momentum"
          time="12 min ago"
          icon="trending-up-outline"
        />

        <NewsCard
          category="STOCKS"
          title="Major company announces new business investment"
          time="32 min ago"
          icon="business-outline"
        />

        <NewsCard
          category="IPO"
          title="New IPO activity attracts investor attention"
          time="1 hour ago"
          icon="document-text-outline"
        />

        <NewsCard
          category="MUTUAL FUNDS"
          title="Mutual fund industry records fresh developments"
          time="2 hours ago"
          icon="wallet-outline"
        />

        {/* UPCOMING */}
        <SectionTitle title="Upcoming" />

        <View style={styles.upcomingCard}>
          <View style={styles.upcomingItem}>
            <View style={styles.upcomingIcon}>
              <Ionicons
                name="rocket-outline"
                size={20}
                color={COLORS.primary}
              />
            </View>

            <View style={styles.upcomingText}>
              <Text style={styles.upcomingTitle}>
                IPO
              </Text>

              <Text style={styles.upcomingSubtitle}>
                Upcoming public issues
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={COLORS.muted}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.upcomingItem}>
            <View style={styles.upcomingIcon}>
              <Ionicons
                name="business-outline"
                size={20}
                color={COLORS.primary}
              />
            </View>

            <View style={styles.upcomingText}>
              <Text style={styles.upcomingTitle}>
                FPO
              </Text>

              <Text style={styles.upcomingSubtitle}>
                Follow-on public offers
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={COLORS.muted}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

/* CATEGORY */

function Category({
  title,
  active = false,
}: {
  title: string;
  active?: boolean;
}) {
  return (
    <View
      style={[
        styles.category,
        active && styles.categoryActive,
      ]}
    >
      <Text
        style={[
          styles.categoryText,
          active && styles.categoryTextActive,
        ]}
      >
        {title}
      </Text>
    </View>
  );
}

/* MARKET CARD */

function MarketCard({
  title,
  value,
  change,
  positive,
}: {
  title: string;
  value: string;
  change: string;
  positive?: boolean;
}) {
  return (
    <View style={styles.marketCard}>
      <Text style={styles.marketName}>{title}</Text>

      <Text style={styles.marketValue}>{value}</Text>

      <View style={styles.changeRow}>
        <Ionicons
          name={
            positive
              ? "arrow-up-outline"
              : "arrow-down-outline"
          }
          size={13}
          color={positive ? COLORS.green : COLORS.red}
        />

        <Text
          style={[
            styles.changeText,
            {
              color: positive
                ? COLORS.green
                : COLORS.red,
            },
          ]}
        >
          {change}
        </Text>
      </View>
    </View>
  );
}

/* QUICK CATEGORY */

function QuickCategory({
  icon,
  title,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
}) {
  return (
    <Pressable style={styles.quickItem}>
      <View style={styles.quickIcon}>
        <Ionicons
          name={icon}
          size={21}
          color={COLORS.primary}
        />
      </View>

      <Text style={styles.quickTitle}>{title}</Text>
    </Pressable>
  );
}

/* NEWS */

function NewsCard({
  category,
  title,
  time,
  icon,
}: {
  category: string;
  title: string;
  time: string;
  icon: keyof typeof Ionicons.glyphMap;
}) {
  return (
    <Pressable style={styles.newsCard}>
      <View style={styles.newsIcon}>
        <Ionicons
          name={icon}
          size={23}
          color={COLORS.primary}
        />
      </View>

      <View style={styles.newsContent}>
        <Text style={styles.newsCategory}>
          {category}
        </Text>

        <Text style={styles.newsTitle}>
          {title}
        </Text>

        <Text style={styles.newsTime}>
          {time}
        </Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={19}
        color={COLORS.muted}
      />
    </Pressable>
  );
}

/* SECTION */

function SectionTitle({
  title,
}: {
  title: string;
}) {
  return (
    <Text style={styles.sectionTitle}>
      {title}
    </Text>
  );
}

/* STYLES */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingTop: 55,
    paddingBottom: 40,
  },

  header: {
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  logoText: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: "800",
  },

  logoGreen: {
    color: COLORS.primary,
  },

  searchBox: {
    height: 52,
    marginHorizontal: 20,
    borderRadius: 15,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },

  searchText: {
    color: COLORS.muted,
    fontSize: 14,
    marginLeft: 10,
  },

  categoryContainer: {
    paddingLeft: 20,
    paddingRight: 10,
    paddingTop: 16,
  },

  category: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    marginRight: 8,
  },

  categoryActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  categoryText: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: "500",
  },

  categoryTextActive: {
    color: "#06120C",
    fontWeight: "700",
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: "700",
    marginTop: 25,
    marginBottom: 13,
    paddingHorizontal: 20,
  },

  marketRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
  },

  marketCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },

  marketName: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: "600",
  },

  marketValue: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: "800",
    marginTop: 7,
  },

  changeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  changeText: {
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 2,
  },

  quickContainer: {
    paddingLeft: 20,
    paddingRight: 10,
    paddingTop: 20,
  },

  quickItem: {
    width: 76,
    alignItems: "center",
    marginRight: 10,
  },

  quickIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },

  quickTitle: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 7,
    textAlign: "center",
  },

  sectionHeader: {
    marginTop: 5,
    paddingRight: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  seeAll: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: "600",
  },

  newsCard: {
    marginHorizontal: 20,
    marginBottom: 10,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
  },

  newsIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: COLORS.card2,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  newsContent: {
    flex: 1,
  },

  newsCategory: {
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: "800",
    marginBottom: 4,
  },

  newsTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 19,
  },

  newsTime: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 5,
  },

  upcomingCard: {
    marginHorizontal: 20,
    backgroundColor: COLORS.card,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
  },

  upcomingItem: {
    minHeight: 68,
    flexDirection: "row",
    alignItems: "center",
  },

  upcomingIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.card2,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  upcomingText: {
    flex: 1,
  },

  upcomingTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "700",
  },

  upcomingSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 3,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
});