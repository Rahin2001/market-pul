import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';

const COLORS = {
  background: '#080C14',
  card: '#121925',
  text: '#FFFFFF',
  muted: '#7E8A9D',
  green: '#35E89A',
  border: '#202938',
};

const sampleResults = [
  {
    name: 'Reliance Industries',
    symbol: 'RELIANCE',
    type: 'Stock',
  },
  {
    name: 'Tata Consultancy Services',
    symbol: 'TCS',
    type: 'Stock',
  },
  {
    name: 'HDFC Bank',
    symbol: 'HDFCBANK',
    type: 'Stock',
  },
  {
    name: 'SBI Nifty Index Fund',
    symbol: 'SBINIFTY',
    type: 'Mutual Fund',
  },
  {
    name: 'Tata Technologies IPO',
    symbol: 'TATATECH',
    type: 'IPO',
  },
];

export default function SearchScreen() {
  const [query, setQuery] = useState('');

  const results = sampleResults.filter((item) => {
    const search = query.toLowerCase();

    return (
      item.name.toLowerCase().includes(search) ||
      item.symbol.toLowerCase().includes(search) ||
      item.type.toLowerCase().includes(search)
    );
  });

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* HEADER */}

        <Text style={styles.title}>Search</Text>

        <Text style={styles.subtitle}>
          Find stocks, mutual funds, IPOs, FPOs and more
        </Text>

        {/* SEARCH BOX */}

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search company, stock or fund"
            placeholderTextColor={COLORS.muted}
            style={styles.input}
          />
        </View>

        {/* SEARCH RESULTS */}

        {query.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Search Results
            </Text>

            {results.length > 0 ? (
              results.map((item) => (
                <Pressable
                  key={item.symbol}
                  style={styles.resultCard}
                >
                  <View style={styles.iconBox}>
                    <Text style={styles.iconText}>
                      {item.symbol.charAt(0)}
                    </Text>
                  </View>

                  <View style={styles.resultInfo}>
                    <Text style={styles.resultName}>
                      {item.name}
                    </Text>

                    <Text style={styles.resultSymbol}>
                      {item.symbol}
                    </Text>
                  </View>

                  <View style={styles.typeBadge}>
                    <Text style={styles.typeText}>
                      {item.type}
                    </Text>
                  </View>
                </Pressable>
              ))
            ) : (
              <Text style={styles.noResults}>
                No results found
              </Text>
            )}
          </View>
        ) : (
          <>
            {/* POPULAR SEARCHES */}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Popular Searches
              </Text>

              {sampleResults.slice(0, 4).map((item) => (
                <Pressable
                  key={item.symbol}
                  style={styles.resultCard}
                  onPress={() => setQuery(item.symbol)}
                >
                  <View style={styles.iconBox}>
                    <Text style={styles.iconText}>
                      {item.symbol.charAt(0)}
                    </Text>
                  </View>

                  <View style={styles.resultInfo}>
                    <Text style={styles.resultName}>
                      {item.name}
                    </Text>

                    <Text style={styles.resultSymbol}>
                      {item.symbol}
                    </Text>
                  </View>

                  <Text style={styles.arrow}>›</Text>
                </Pressable>
              ))}
            </View>

            {/* CATEGORIES */}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Explore
              </Text>

              <View style={styles.categories}>
                {[
                  'Stocks',
                  'Mutual Funds',
                  'IPO',
                  'FPO',
                  'Dividends',
                  'Results',
                ].map((category) => (
                  <Pressable
                    key={category}
                    style={styles.category}
                    onPress={() => setQuery(category)}
                  >
                    <Text style={styles.categoryText}>
                      {category}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },

  title: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: '800',
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: 14,
    marginTop: 6,
    marginBottom: 24,
  },

  searchBox: {
    height: 54,
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  searchIcon: {
    color: COLORS.muted,
    fontSize: 28,
    marginRight: 10,
  },

  input: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
  },

  section: {
    marginTop: 30,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },

  resultCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#18251F',
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconText: {
    color: COLORS.green,
    fontSize: 17,
    fontWeight: '800',
  },

  resultInfo: {
    flex: 1,
    marginLeft: 12,
  },

  resultName: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
  },

  resultSymbol: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 3,
  },

  typeBadge: {
    backgroundColor: '#18251F',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
  },

  typeText: {
    color: COLORS.green,
    fontSize: 11,
    fontWeight: '600',
  },

  arrow: {
    color: COLORS.muted,
    fontSize: 26,
  },

  noResults: {
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 20,
  },

  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  category: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },

  categoryText: {
    color: COLORS.text,
    fontSize: 13,
  },
});